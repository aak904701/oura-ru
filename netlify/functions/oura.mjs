// Relay: forwards /oura-api/... to api.ouraring.com with the user's Authorization header.
// Stores nothing; only GET requests to the Oura API are allowed.
export default async (req) => {
  if (req.method !== "GET") return new Response("Method not allowed", { status: 405 });
  const url = new URL(req.url);
  const path = url.pathname.replace(/^\/oura-api/, "");
  if (!path.startsWith("/v2/")) return new Response("Not found", { status: 404 });
  const headers = {};
  const auth = req.headers.get("authorization");
  if (auth) headers.Authorization = auth;
  const r = await fetch("https://api.ouraring.com" + path + url.search, { headers });
  return new Response(await r.text(), {
    status: r.status,
    headers: { "content-type": r.headers.get("content-type") || "application/json", "cache-control": "no-store" }
  });
};

export const config = { path: "/oura-api/*" };
