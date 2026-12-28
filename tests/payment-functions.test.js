const paymentConfig = require("../netlify/functions/payment-config");
const verifyPaystack = require("../netlify/functions/verify-paystack");

describe("Netlify Payment Serverless Functions", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...originalEnv };
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  describe("payment-config handler", () => {
    test("returns 500 when PAYSTACK_PUBLIC_KEY is missing", async () => {
      delete process.env.PAYSTACK_PUBLIC_KEY;
      const res = await paymentConfig.handler({ httpMethod: "GET" });
      expect(res.statusCode).toBe(500);
      const data = JSON.parse(res.body);
      expect(data.requiresConfiguration).toBe(true);
      expect(res.headers["Access-Control-Allow-Origin"]).toBe("*");
    });

    test("returns 200 with public key when configured", async () => {
      process.env.PAYSTACK_PUBLIC_KEY = "pk_test_123456789";
      const res = await paymentConfig.handler({ httpMethod: "GET" });
      expect(res.statusCode).toBe(200);
      const data = JSON.parse(res.body);
      expect(data.publicKey).toBe("pk_test_123456789");
    });

    test("handles OPTIONS preflight request with 204", async () => {
      const res = await paymentConfig.handler({ httpMethod: "OPTIONS" });
      expect(res.statusCode).toBe(204);
      expect(res.headers["Access-Control-Allow-Origin"]).toBe("*");
    });

    test("rejects invalid HTTP methods with 405", async () => {
      const res = await paymentConfig.handler({ httpMethod: "POST" });
      expect(res.statusCode).toBe(405);
    });
  });

  describe("verify-paystack handler", () => {
    test("rejects non-POST requests with 405", async () => {
      const res = await verifyPaystack.handler({ httpMethod: "GET" });
      expect(res.statusCode).toBe(405);
      const data = JSON.parse(res.body);
      expect(data.error).toBe("Method not allowed.");
    });

    test("handles OPTIONS preflight request with 204", async () => {
      const res = await verifyPaystack.handler({ httpMethod: "OPTIONS" });
      expect(res.statusCode).toBe(204);
      expect(res.headers["Access-Control-Allow-Origin"]).toBe("*");
    });

    test("returns 500 when secret key is not configured", async () => {
      delete process.env.PAYSTACK_SECRET_KEY;
      const res = await verifyPaystack.handler({
        httpMethod: "POST",
        body: JSON.stringify({ reference: "REF123", amount: 500 }),
      });
      expect(res.statusCode).toBe(500);
      const data = JSON.parse(res.body);
      expect(data.requiresConfiguration).toBe(true);
    });

    test("validates missing reference or amount with 400", async () => {
      process.env.PAYSTACK_SECRET_KEY = "sk_test_123456";
      const res = await verifyPaystack.handler({
        httpMethod: "POST",
        body: JSON.stringify({ reference: "", amount: 0 }),
      });
      expect(res.statusCode).toBe(400);
    });

    test("handles invalid JSON body with 400", async () => {
      process.env.PAYSTACK_SECRET_KEY = "sk_test_123456";
      const res = await verifyPaystack.handler({
        httpMethod: "POST",
        body: "invalid-json",
      });
      expect(res.statusCode).toBe(400);
    });
  });
});
