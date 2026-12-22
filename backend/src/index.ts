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

pool.connect((err, client) => {
    if (err) {
        return console.error("Could not connect to database");
    };

    client?.query('SELECT NOW()', (err) => {
        if (err) {
            return console.error("Could not query the database");
        }
        console.log("Connected to the Database!");
    });
});

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

const port = process.env.API_PORT;

app.get("/posts", (req, res) => {
    pool.query('SELECT * FROM posts')
        .then((queryRes) => {
            res.send(queryRes.rows);
        })
        .catch((err) => {
            res.send("ERROR");
        })
});

app.post("/posts", (req, res) => {
    const { nombre, descripcion } = req.body;
    pool.query(`
        INSERT INTO posts (nombre, descripcion) VALUES 
        ('${nombre}', '${descripcion}')
        RETURNING *
    `)
        .then((queryRes) => {
            res.send(queryRes.rows[0]);
        })
        .catch((err) => {
            console.error(err);
            res.send("There was an error");
        })
});

app.delete("/posts/:id", (req, res) => {
    pool.query(`
        DELETE FROM posts
        WHERE id=${req.params.id}
    `)
        .then((queryRes) => {
            if (queryRes.rowCount != null && queryRes.rowCount <= 0) {
                res.send("Query was successful but no rows where deleted")
            } else {
                res.send("Delete was successful!");
            }
        })
        .catch((err) => {
            console.error(err);
            res.send("There was an error");
        })
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}!`);
});

