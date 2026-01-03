import express from "express";
import { supabaseAnon } from "./supabaseClient.js";

const router = express.Router();

console.log("✅ authRoutes.js loaded");

// TEST
router.get("/test", (req, res) => {
  res.json({ message: "Auth routes are working ✅" });
});

// SIGNUP
router.post("/signup", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password required" });
  }

  const { data, error } = await supabaseAnon.auth.signUp({
    email,
    password,
  });

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  res.json({
    message: "Signup successful ✅",
    user: data.user,
  });
});

// SIGNIN
router.post("/signin", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password required" });
  }

  const { data, error } = await supabaseAnon.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  res.json({
    message: "Signin successful ✅",
    access_token: data.session.access_token,
    user: data.user,
  });
});

export default router;
