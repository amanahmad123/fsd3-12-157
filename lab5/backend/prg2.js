import express from "express";
import path from "path";
import { fileURLToPath } from "node:url";

const app = express();

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

app.get("/contact", (req, res) => {
    res.sendFile(path.join(dirname, "pages", "contact.html"));
});

app.use((req, res) => {
    res.status(404).send("page not found....")
}

)

app.listen(3005, () => {
    console.log("Server is running on port 3005");
});