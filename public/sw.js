// eslint-disable-next-line no-unused-vars
let accessToken = null;
// eslint-disable-next-line no-unused-vars
let refreshToken = null;

// eslint-disable-next-line no-restricted-globals
self.addEventListener("install", () => {
  // eslint-disable-next-line no-restricted-globals
  self.skipWaiting();
});

console.log("OUI");

// eslint-disable-next-line no-restricted-globals
self.addEventListener("fetch", (event) => {
  const { request } = event;

  console.log("test");

  if (request.url.includes("/auth") && request.method === "POST") {
    console.log(request.url);
    event.respondWith(async () => {
      const response = await fetch(request);

      if (response.ok) {
        const responseData = await response.json();

        accessToken = responseData.accessToken;
        refreshToken = responseData.refreshToken;
      }

      if (!accessToken) {
        return new Response(JSON.stringify({ message: "Unauthorized" }), {
          status: 401,
          headers: { "Content-Type": "application/json" },
        });
      }

      // eslint-disable-next-line no-restricted-globals
      const client = await self.clients.get(event.clientId);
      if (client) {
        client.postMessage({
          type: "notification",
          level: response.ok ? "success" : "error",
          message: response.ok
            ? "Authentification réussie !"
            : "Échec de l'authentification.",
        });
      }

      return new Response();
    });
    return;
  }

  console.log("bypass", request.url);

  const result = new Request("/", {
    method: "POST",
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  event.respondWith(fetch(result));
});
