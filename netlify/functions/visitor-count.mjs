import { getStore } from "@netlify/blobs";

const store = getStore("icfr-2027-site-stats");
const key = "total-page-visits";

async function incrementCount() {
  for (let attempt = 0; attempt < 12; attempt += 1) {
    const current = await store.getWithMetadata(key, { type: "json", consistency: "strong" });

    if (current === null) {
      const created = await store.setJSON(key, { count: 1 }, { onlyIfNew: true });
      if (created.modified) return 1;
    } else {
      if (!Number.isSafeInteger(current.data.count) || current.data.count < 0) {
        throw new Error("Stored visitor count is invalid");
      }

      const nextCount = current.data.count + 1;
      if (!Number.isSafeInteger(nextCount)) {
        throw new Error("Visitor count has reached the maximum safe integer");
      }

      const updated = await store.setJSON(key, { count: nextCount }, { onlyIfMatch: current.etag });
      if (updated.modified) return nextCount;
    }

    await new Promise(function (resolve) {
      setTimeout(resolve, Math.min(10 * (attempt + 1), 100));
    });
  }

  throw new Error("Visitor count could not be updated after repeated concurrent writes");
}

export default async function handler(request) {
  if (request.method !== "POST") {
    return new Response("Method not allowed", {
      status: 405,
      headers: { Allow: "POST" }
    });
  }

  try {
    const count = await incrementCount();
    return Response.json({ count }, {
      headers: { "Cache-Control": "no-store" }
    });
  } catch (error) {
    console.error("Visitor count update failed", error);
    return Response.json({ error: "Visitor count is temporarily unavailable" }, {
      status: 503,
      headers: { "Cache-Control": "no-store" }
    });
  }
}
