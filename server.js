import express from "express";
import path from "path";
import fs from "fs";
import usersRoute from "./routes/users.js"

const app = express()
const port = 3000

const root = process.cwd()

app.use(express.static(path.join(root, "public")))
app.use(express.urlencoded({extended : true}))
app.use(express.json())


app.set("view engine", "ejs")
app.set("views", path.join(root, "views"))

app.use("/",usersRoute)

app.use((req, res)=>{
  res.status(404).send("Page non trouvée")
})

app.use((err, req, res, next)=>{
 console.error(err.stack);
  res.status(500).send("Erreur serveur");
})

app.listen(port, ()=>{
   console.log(`Serveur lancé sur http://localhost:${port}`);
})