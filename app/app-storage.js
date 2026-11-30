(() => {
  const prefix = 'hash-brown-standalone:';
  const key = id => prefix + id;
  window.CrunchAppStorage = {
    key,
    getItem: id => localStorage.getItem(key(id)),
    setItem: (id, value) => localStorage.setItem(key(id), value)
  };
})();
