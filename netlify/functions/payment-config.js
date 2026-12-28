const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
};

exports.handler = async function handler(event) {
  const httpMethod = event?.httpMethod || "GET";

  if (httpMethod === "OPTIONS") {
    return {
      statusCode: 204,
      headers: CORS_HEADERS,
      body: "",
    };
  }

  if (httpMethod !== "GET" && httpMethod !== "HEAD") {
    return {
      statusCode: 405,
      headers: {
        ...CORS_HEADERS,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ error: "Method not allowed." }),
    };
  }

  const publicKey = process.env.PAYSTACK_PUBLIC_KEY || "";

  if (!publicKey) {
    return {
      statusCode: 500,
      headers: {
        ...CORS_HEADERS,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        error: "PAYSTACK_PUBLIC_KEY is not configured.",
        requiresConfiguration: true,
      }),
    };
  }

  return {
    statusCode: 200,
    headers: {
      ...CORS_HEADERS,
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
    body: JSON.stringify({ publicKey }),
  };
};
