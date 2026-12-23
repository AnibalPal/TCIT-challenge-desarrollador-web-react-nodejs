import { closePool, createPostQuery, deletePostQuery, getPostsQuery } from "./queries.ts";

afterAll(async () => {
    await closePool();
});

test("Get posts query returns a list of post rows", async () => {
    const res = await getPostsQuery();
    expect(res).toEqual(
        expect.arrayOf(
            expect.objectContaining({
                id: expect.any(Number),
                nombre: expect.any(String),
                descripcion: expect.any(String)
            })
        )
    );
});

test("Create a new post", async () => {
    const res = await createPostQuery("Test name", "Test description");
    expect(res).toEqual(
        expect.objectContaining({
            id: expect.any(Number),
            nombre: expect.any(String),
            descripcion: expect.any(String)
        })
    );
});


test("Delete a post", async () => {
    const res = await deletePostQuery(27);
    expect(res).toEqual("Delete successful");
});
