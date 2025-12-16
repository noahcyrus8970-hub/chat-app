import express from "express";
import fs from "fs";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


const router = express.Router();


function isAdmin(req, res, next) {
const token = req.headers.authorization;
if (!token) return res.sendStatus(403);


const data = jwt.verify(token, process.env.JWT_SECRET);
if (!data.admin) return res.sendStatus(403);


next();
}


router.post("/create", isAdmin, async (req, res) => {
const { user, pass, admin } = req.body;
const users = JSON.parse(fs.readFileSync("database/users.json"));


const hash = await bcrypt.hash(pass, 10);
users.push({ user, pass: hash, admin });


fs.writeFileSync("database/users.json", JSON.stringify(users, null, 2));
res.json({ ok: true });
});


export default router;