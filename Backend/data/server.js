const express = require("express");
const cors = require("cors");
const connectDB = require("../config/db");

const app = express();

connectDB();

app.use(express.json());
app.use(cors());

app.use(require("../middleware/store"));

app.use("/api/auth", require("../routes/auth"));
app.use("/api/todos", require("../routes/todos"));

app.listen(5000, () => console.log("Server running"));