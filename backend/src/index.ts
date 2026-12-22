import "dotenv/config";

import express from "express";
import cors from "cors";

import pg from "pg";

// Database connection
const { Pool } = pg;
const pool = new Pool(
    {
        host: process.env.DB_HOST || "localhost",
        database: process.env.DB_NAME,
        port: Number(process.env.DB_PORT) || 5432,
        user: process.env.DB_USER || "postgres",
        password: process.env.DB_PASSWORD
    }
)

// Startup check
pool.query("SELECT NOW()")
    .then(() => {
        console.log("Connected to the Database!");
    })
    .catch((err) => {
        return console.error("Could not connect to database", err);
    })

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

const port = process.env.API_PORT || 3000;

app.get("/posts", (req, res) => {
    pool.query('SELECT * FROM posts')
        .then((queryRes) => {
            res.status(200).send(queryRes.rows);
        })
        .catch((err) => {
            console.error(err);
            res.status(500).send("Internal server error");
        })
});

app.post("/posts", (req, res) => {
    const { nombre, descripcion } = req.body;
    pool.query(`
        INSERT INTO posts (nombre, descripcion) VALUES 
        ($1, $2)
        RETURNING *
    `, [nombre, descripcion])
        .then((queryRes) => {
            res.status(200).send(queryRes.rows[0]);
        })
        .catch((err) => {
            console.error(err);
            res.status(500).send("Internal server error");
        })
});

app.delete("/posts/:id", (req, res) => {
    pool.query(`
        DELETE FROM posts
        WHERE id=$1
    `, [req.params.id])
        .then((queryRes) => {
            if (queryRes.rowCount != null && queryRes.rowCount <= 0) {
                // Usually happens when the id does not exist in the database
                console.log("The request worked but no row was removed from the database")
                res.status(204).send("Internal server error")
            } else {
                res.status(200).send("Delete successful");
            }
        })
        .catch((err) => {
            console.error(err);
            res.status(500).send("Internal server error");
        })
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}!`);
});

