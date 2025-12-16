js
import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import fs from "fs";


const router = express.Router();


router.post("/login", async (req, res) => {
const { user, pass } = req.body;
const users = JSON.parse(fs.readFileSync("database/users.json"));


const found = users.find(u => u.user === user);
if (!found) return res.status(401).json({ error: "Inválido" });


const ok = await bcrypt.compare(pass, found.pass);
if (!ok) return res.status(401).json({ error: "Inválido" });


const token = jwt.sign(
{ user: found.user, admin: found.admin },
process.env.JWT_SECRET
);


res.json({ token, admin: found.admin });
});


export default router;