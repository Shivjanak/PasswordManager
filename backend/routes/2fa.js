const router = require("express").Router();
const speakeasy = require("speakeasy");
const QRCode = require("qrcode");

router.get("/generate", async (req, res) => {
  const secret = speakeasy.generateSecret();

  const qr = await QRCode.toDataURL(secret.otpauth_url);

  res.json({ secret: secret.base32, qr });
});

module.exports = router;