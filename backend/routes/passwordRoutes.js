const router = require("express").Router();
const Password = require("../models/Password");
const auth = require("../middleware/authMiddleware");
const { encrypt, decrypt } = require("../utils/encryption");

// CREATE
router.post("/", auth, async (req, res) => {
  const encrypted = encrypt(req.body.password);

  const data = await Password.create({
    ...req.body,
    password: encrypted,
    userId: req.user.id,
  });

  res.json(data);
});

// GET
router.get("/", auth, async (req, res) => {
  const data = await Password.find({ userId: req.user.id });

  const decrypted = data.map((p) => ({
    ...p._doc,
    password: decrypt(p.password),
  }));

  res.json(decrypted);
});

// DELETE
router.delete("/:id", auth, async (req, res) => {
  await Password.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

module.exports = router;