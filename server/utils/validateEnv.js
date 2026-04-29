// Validate required environment variables
export const validateEnv = () => {
  const required = [
    "PORT",
    "MONGODB_URL",
    "JWT_SECRET",
    "OPEN_ROUTER_API_KEY",
    "RAZORPAY_KEY_ID",
    "RAZORPAY_KEY_SECRET",
  ];

  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    console.error("❌ Missing environment variables:", missing);
    process.exit(1);
  }

  console.log("✅ All required environment variables are present");
};
