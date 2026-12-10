import express from "express"

const serveur = express();
const PORT = 3000;


serveur.get("/",(req,res)=>{
    res.end("CI/CD application")
})

serveur.listen(PORT,()=>{
    console.log("server listening http://127.0.0.1:3000");
})