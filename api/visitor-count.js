import { Redis } from "@upstash/redis";

const key = "icfr-2027:total-page-visits";

export default {
  async fetch(request) {
    if (request.method !== "POST") {
      return new Response("Method not allowed", {
        status: 405,
        headers: { Allow: "POST" }
      });
    }

    const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
    const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
    if (!url || !token) {
      return Response.json({ error: "COUNTER_STORAGE_NOT_CONFIGURED" }, {
        status: 503,
        headers: { "Cache-Control": "no-store" }
      });
    }

    try {
      const redis = new Redis({ url, token });
      const count = await redis.incr(key);
      return Response.json({ count }, {
        headers: { "Cache-Control": "no-store" }
      });
    } catch (error) {
      console.error("Visitor count update failed", error);
      return Response.json({ error: "COUNTER_UNAVAILABLE" }, {
        status: 503,
        headers: { "Cache-Control": "no-store" }
      });
    }
  }
};
