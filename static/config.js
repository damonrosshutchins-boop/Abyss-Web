/*
 * Runtime paths for the static Abyss build.
 *
 * The GitHub Pages deployment is served from /Abyss-Web/, so every proxy path
 * is derived from the current document instead of assuming a domain root.
 * The Bare transport lives outside Pages because Pages cannot run a server.
 */
(function () {
  var path = self.location.pathname || "/";
  var base = path.slice(0, path.lastIndexOf("/") + 1);
  var localHost = /^(localhost|127\.0\.0\.1|\[::1\])$/i.test(
    self.location.hostname
  );
  var nodeHost = self.__ABYSS_NODE__ === true;
  var REMOTE_BARE = "https://abyss-bare.damonrosshutchins.workers.dev/";

  self.__ABYSS_BASE__ = base;
  self.__ABYSS_BARE__ = nodeHost || localHost ? base + "bare/" : REMOTE_BARE;
})();
