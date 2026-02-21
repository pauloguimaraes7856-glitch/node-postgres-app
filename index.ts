import express, { Request, Response } from "express";
//permet de créer le serveur web
import { Pool } from "pg";
//connexion a Postgrsql
import dotenv from "dotenv";
//permet de charger les fichiers dotenv

//charger l'environnement (dev par défaut)
const env = process.env.NODE_ENV || "dev";
dotenv.config({ path: `.env.${env}` });

//creéer le serveur express
const app = express(); //crée le serveur
app.use(express.json()); // permer de lire le json retourné par postman

//connexion a postgresql
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT),
});

app.get("/", (req: Request, res: Response) => {
  res.send(`App running in ${env} mode`);
});
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
