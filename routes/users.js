import express from "express";
import path from "path";
import fs from "fs";
import QRCode from "qrcode";

const router = express.Router()
const root = process.cwd()
const cheminUsers = path.join(root, "users.json")
const qrDir = path.join(root, "public", "qr-code");

router.get("/", (req, res)=>{
    res.sendFile(path.join(root, "public", "index.html"))
})

router.get("/users", (req, res)=>{
    const users = JSON.parse(fs.readFileSync(cheminUsers))
    res.render("users", {users})
})

router.post("/add-user", async (req, res) => {
    const {name, age, github} = req.body
    const users = JSON.parse(fs.readFileSync(cheminUsers))
    const id = users.length > 0 ? users.at(-1).id +1 : 1
    const newUser = {id, name, age : parseInt(age), github}

    users.push(newUser)
    fs.writeFileSync(cheminUsers, JSON.stringify(users))


    const qrPath = path.join(qrDir, `${name}.png`)

     try {
         QRCode.toFile(qrPath, github);
        console.log(`QR Code généré pour ${name} dans ${qrPath}`);
        res.redirect("/users"); 
    } catch (err) {
        console.error("Erreur lors de la génération du QR code :", err);
        res.status(500).send("Erreur lors de la génération du QR code");
    }
})







export default router