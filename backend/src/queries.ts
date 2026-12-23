import pg from "pg";

export interface IQueryResult {
    code: number
    data?: any
    msg: String | null
};

const { Pool } = pg;
const pool = new Pool(
    {
        host: process.env.DB_HOST || "localhost",
        database: process.env.DB_NAME?.toLowerCase(),
        port: Number(process.env.DB_PORT) || 5432,
        user: process.env.DB_USER || "postgres",
        password: process.env.DB_PASSWORD
    }
);

// Startup check
pool.query("SELECT NOW()")
    .then(() => {
        console.log("Connected to the Database!");
    })
    .catch((err) => {
        console.error("Could not connect to database", err);
    });


export const getPostsQuery = async (): Promise<IQueryResult> => {
    try {
        var queryRes = await pool.query('SELECT * FROM posts')
        return {
            code: 200,
            data: queryRes.rows,
            msg: "OK"
        }
    } catch (err) {
        console.error(err);
        return {
            code: 500,
            msg: "Internal server error"
        }
    }
};

export const createPostQuery = async (nombre: string, descripcion: string): Promise<IQueryResult> => {
    try {
        var queryRes = await pool.query(`
        INSERT INTO posts (nombre, descripcion) VALUES 
        ($1, $2)
        RETURNING *
        `, [nombre, descripcion])
        return {
            code: 200,
            data: queryRes.rows[0],
            msg: "OK"
        }
    } catch (err) {
        console.error(err);
        return {
            code: 500,
            msg: "Internal server error"
        }
    }
};

export const deletePostQuery = async (id: number): Promise<IQueryResult> => {
    try {
        var queryRes = await pool.query(`
            DELETE FROM posts
            WHERE id=$1
        `, [id]);
        if (queryRes.rowCount && queryRes.rowCount > 0) {
            return {
                code: 200,
                msg: "Delete successful"
            }
        } else {
            return {
                code: 404,
                msg: "Record not found"
            }
        }
    } catch (err) {
        console.error(err);
        return {
            code: 500,
            msg: "Internal server error"
        }
    }
};

export const closePool = () => {
    return pool.end();
};
