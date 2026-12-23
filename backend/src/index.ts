import "./config/env.ts";

import express from "express";
import cors from "cors";

import { createPostQuery, deletePostQuery, getPostsQuery, type IQueryResult } from "./queries.ts";

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

const port = process.env.API_PORT || 3000;

app.get("/posts", (req, res) => {
    getPostsQuery()
        .then((queryRes: IQueryResult) => {
            if (queryRes.data) {
                res.status(queryRes.code).send(queryRes.data);
            }
        })
});

app.post("/posts", (req, res) => {
    const { nombre, descripcion } = req.body;
    createPostQuery(nombre, descripcion)
        .then((queryRes: IQueryResult) => {
            if (queryRes.data) {
                res.status(queryRes.code).send(queryRes.data);
            }
            else {
                res.status(queryRes.code).send(queryRes.msg);
            }
        })
});

app.delete("/posts/:id", (req, res) => {
    deletePostQuery(Number(req.params.id))
        .then((queryRes: IQueryResult) => {
            if (queryRes.data) {
                res.status(queryRes.code).send(queryRes.data);
            }
            else {
                res.status(queryRes.code).send(queryRes.msg);
            }
        })
});

app.listen(port, () => {
    console.log(`App listening on port ${port}!`);
});

