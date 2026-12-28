const PAYSTACK_VERIFY_URL = "https://api.paystack.co/transaction/verify";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(statusCode, payload) {
  return {
    statusCode,
    headers: {
      ...CORS_HEADERS,
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
    body: JSON.stringify(payload),
  };
}

exports.handler = async function handler(event) {
  if (event?.httpMethod === "OPTIONS") {
    return {
      statusCode: 204,
      headers: CORS_HEADERS,
      body: "",
    };
  }

  if (event?.httpMethod !== "POST") {
    return json(405, { error: "Method not allowed." });
  }

  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    return json(500, {
      error: "PAYSTACK_SECRET_KEY is not configured.",
      requiresConfiguration: true,
    });
  }

  let payload;
  try {
    payload = JSON.parse(event.body || "{}");
  } catch (error) {
    return json(400, { error: "Invalid JSON body." });
  }

  const reference = String(payload.reference || "").trim();
  const expectedAmount = Number(payload.amount);
  const expectedCurrency = String(payload.currency || "NGN").toUpperCase();

  if (!reference || !Number.isFinite(expectedAmount) || expectedAmount <= 0) {
    return json(400, { error: "A valid reference and amount are required." });
  }

  try {
    const response = await fetch(`${PAYSTACK_VERIFY_URL}/${encodeURIComponent(reference)}`, {
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/json",
      },
    });

    const result = await response.json();
    if (!response.ok || !result.status || !result.data) {
      return json(400, {
        verified: false,
        error: result.message || "Paystack verification failed.",
      });
    }

    const transaction = result.data;
    const paidAmount = Number(transaction.amount);
    const expectedKobo = Math.round(expectedAmount * 100);
    const paidCurrency = String(transaction.currency || "").toUpperCase();
    const paidStatus = String(transaction.status || "").toLowerCase();

    if (
      paidStatus !== "success" ||
      paidAmount !== expectedKobo ||
      paidCurrency !== expectedCurrency
    ) {
      return json(400, {
        verified: false,
        error: "Payment details do not match the order.",
      });
    }

    return json(200, {
      verified: true,
      reference: transaction.reference,
      amount: paidAmount / 100,
      currency: paidCurrency,
      paidAt: transaction.paid_at,
      channel: transaction.channel,
    });
  } catch (error) {
    return json(502, {
      verified: false,
      error: "Unable to reach Paystack verification service.",
    });
  }
};
