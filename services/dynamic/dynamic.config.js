// See documentation for more information
(function () {
  var base = self.__ABYSS_BASE__ || "/";

  self.__dynamic$config = {
    prefix: base + "classes/english/",
    encoding: "xor",
    mode: "production",
    logLevel: 0,
    bare: {
      version: 3,
      path: self.__ABYSS_BARE__ || base + "bare/",
    },
    tab: {
      title: null,
      icon: null,
      ua: null,
    },
    assets: {
      prefix: base + "work/",
      files: {
        handler: "dynamic.handler.js",
        client: "dynamic.client.js",
        worker: "dynamic.worker.js",
        config: "dynamic.config.js",
        inject: null,
      },
    },
    block: [],
  };
})();
