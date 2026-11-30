import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const platform = process.argv[2];
if (!['android', 'ios'].includes(platform)) throw Error('Specify android or ios.');
const cwd = dirname(fileURLToPath(import.meta.url));
process.chdir(cwd);
const web = 'public';
rmSync(web, { recursive: true, force: true });
cpSync('../app', web, { recursive: true, filter: path => !/\.(md|cjs)$/.test(path) });
const script = join(web, 'app.js');
const source = readFileSync(script, 'utf8');
if (!source.includes('const installed = () => navigator.standalone') ||
    !source.includes("if ('serviceWorker' in navigator)")) {
  throw Error('Update the native integration for the current App Edition.');
}
writeFileSync(script, source
  .replace('const installed = () => navigator.standalone', 'const installed = () => window.Capacitor?.isNativePlatform() || navigator.standalone')
  .replace("if ('serviceWorker' in navigator)", "if (!window.Capacitor?.isNativePlatform() && 'serviceWorker' in navigator)"));

const cap = (...args) => execFileSync('node', ['node_modules/@capacitor/cli/bin/capacitor', ...args], { stdio: 'inherit' });
if (!existsSync(platform)) {
  const options = platform === 'ios' ? ['--packagemanager', 'SPM'] : [];
  cap('add', platform, ...options);
}
cap('sync', platform);

const icon = join(web, 'assets', 'app-512.png');
if (platform === 'android') {
  const rootGradle = 'android/build.gradle';
  const repositories = readFileSync(rootGradle, 'utf8');
  const centralMirror = 'https://maven-central.storage-download.googleapis.com/maven2';
  if (!repositories.includes(centralMirror)) {
    writeFileSync(rootGradle, repositories.replaceAll('mavenCentral()', 
      "maven { url '" + centralMirror + "' }\n        mavenCentral()"));
  }
  const gradle = 'android/app/build.gradle';
  const buildSetup = readFileSync(gradle, 'utf8');
  if (!buildSetup.includes('buildToolsVersion')) {
    writeFileSync(gradle, buildSetup.replace('android {', 'android {\n    buildToolsVersion "36.0.0"'));
  }
  const res = 'android/app/src/main/res';
  const sizes = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
  for (const [density, width] of Object.entries(sizes)) {
    const folder = join(res, 'mipmap-' + density);
    for (const filename of readdirSync(folder).filter(name => name.endsWith('.png'))) {
      execFileSync('convert', [icon, '-filter', 'point', '-resize', width + 'x' + width, join(folder, filename)]);
    }
  }
  // Use the game's icon at all API levels.
  for (const file of ['ic_launcher.xml', 'ic_launcher_round.xml']) {
    rmSync(join(res, 'mipmap-anydpi-v26', file), { force: true });
  }
  const manifest = 'android/app/src/main/AndroidManifest.xml';
  const xml = readFileSync(manifest, 'utf8');
  if (!xml.includes('android.permission.CAMERA')) {
    writeFileSync(manifest, xml.replace('</manifest>',
      '    <uses-permission android:name="android.permission.CAMERA" />\n' +
      '    <uses-feature android:name="android.hardware.camera" android:required="false" />\n</manifest>'));
  }
} else {
  const target = 'ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png';
  if (process.platform === 'darwin') {
    execFileSync('sips', ['-z', '1024', '1024', icon, '--out', target], { stdio: 'ignore' });
  } else {
    execFileSync('convert', [icon, '-filter', 'point', '-resize', '1024x1024', '-background', '#371d1a', '-alpha', 'remove', target]);
  }
  const plist = 'ios/App/App/Info.plist';
  const xml = readFileSync(plist, 'utf8');
  if (!xml.includes('NSCameraUsageDescription')) {
    writeFileSync(plist, xml.replace('</dict>', '  <key>NSCameraUsageDescription</key>\n' +
      '  <string>Use your camera to take an optional pixel avatar photo.</string>\n</dict>'));
  }
}
