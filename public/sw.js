console.log("Service Worker !");

// eslint-disable-next-line no-unused-vars
let accessToken = null;
// eslint-disable-next-line no-unused-vars
let refreshToken = null;

// eslint-disable-next-line no-restricted-globals
self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.url.includes("/auth") && request.method === "POST") {
    event.respondWith(
      (async () => {
        const response = await fetch(request);

        if (response.ok) {
          const responseData = await response.json();

          accessToken = responseData.accessToken;
          refreshToken = responseData.refreshToken;

          // eslint-disable-next-line no-restricted-globals
          const client = await self.clients.get(event.clientId);
          if (client) {
            client.postMessage({
              type: "notification",
              level: "success",
              message: "Authentification réussie !",
            });
          }
        } else {
          // eslint-disable-next-line no-restricted-globals
          const client = await self.clients.get(event.clientId);
          if (client) {
            client.postMessage({
              type: "notification",
              level: "error",
              message: "Échec de l'authentification.",
            });
          }
        }

        return new Response();
      })(),
    );
  }
});

self.skipWaiting();
