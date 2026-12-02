importScripts("./config.js");
importScripts("./work/dynamic.config.js");
importScripts("./work/dynamic.worker.js");
importScripts("./class/uv.bundle.js");
importScripts("./class/uv.config.js");
importScripts("./class/uv.sw.js");

const uv = new UVServiceWorker();
const dynamic = new Dynamic();

self.dynamic = dynamic;

async function redirectDynamicAsset(event) {
  const config = self.__dynamic$config;
  const rewriter = self.__dynamic;
  if (!config || !rewriter || !rewriter.encoding) return null;

  const prefix = config.prefix;
  const url = new URL(event.request.url);
  if (!url.pathname.startsWith(prefix)) return null;

  const relative = url.pathname.slice(prefix.length);
  if (
    !relative ||
    relative === "route" ||
    relative.startsWith("caches/") ||
    relative.includes("%")
  ) {
    return null;
  }

  let referrer = event.request.referrer;
  if (!referrer && event.clientId) {
    const client = await self.clients.get(event.clientId);
    if (client) referrer = client.url;
  }
  if (!referrer) return null;

  let target;
  try {
    target = rewriter.url.decode(referrer);
  } catch {
    return null;
  }
  if (!/^https?:\/\//i.test(target)) return null;

  const remote = new URL(relative + url.search, target).href;
  const encoded = rewriter.encoding.encode(remote);
  return Response.redirect(url.origin + prefix + encoded, 302);
}

self.addEventListener("fetch", (event) => {
  event.respondWith(
    (async function () {
      const assetRedirect = await redirectDynamicAsset(event);
      if (assetRedirect) return assetRedirect;

      if (await dynamic.route(event)) {
        return await dynamic.fetch(event);
      }

      if (
        event.request.url.startsWith(
          location.origin + self.__uv$config.prefix
        )
      ) {
        return await uv.fetch(event);
      }

      return await fetch(event.request);
    })()
  );
});
