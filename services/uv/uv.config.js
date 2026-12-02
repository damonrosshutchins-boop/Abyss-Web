/*global Ultraviolet*/
(function () {
  var base = self.__ABYSS_BASE__ || "/";

  self.__uv$config = {
    prefix: base + "classes/math/",
    bare: self.__ABYSS_BARE__ || base + "bare/",
    encodeUrl: Ultraviolet.codec.xor.encode,
    decodeUrl: Ultraviolet.codec.xor.decode,
    handler: base + "class/uv.handler.js",
    client: base + "class/uv.client.js",
    bundle: base + "class/uv.bundle.js",
    config: base + "class/uv.config.js",
    sw: base + "class/uv.sw.js",
  };
})();
