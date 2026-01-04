import express from "express";
import {
  supabaseAnon,
  supabaseAdmin
} from "./supabaseClient.js";

import { requireAuth } from "./middleware/authMiddleware.js";

const router = express.Router();

/**
 * GET /products
 * Public – list products
 */
router.get("/", async (req, res) => {
  const { data, error } = await supabaseAnon
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return res.status(400).json({ error });

  res.json(data);
});

/**
 * POST /products
 * Auth required – create product
 */
router.post("/", requireAuth, async (req, res) => {
  const { title, description, price, category_id, image_url } = req.body;

  const { data, error } = await supabaseAnon
    .from("products")
    .insert([
      {
        seller_id: req.user.id,
        title,
        description,
        price,
        category_id,
        image_url,
      },
    ])
    .select()
    .single();

  if (error) return res.status(400).json({ error });

  res.json(data);
});

export default router;
