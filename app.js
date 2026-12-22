import { body, validationResult } from "express-validator";
import express from "express"
import path from "path"


const app = express()
app.set("views", path.join(import.meta.dirname, "/views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended : true}));

app.get("/", (req, res) => res.render("index", { description: `<script>alert("Hacked!");</script>` }))

app.listen(3000, (err) => {
    if (err) throw err;
    console.log(`App is running on port 3000`);
})