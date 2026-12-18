const express = require("express");
const path = require("path");
require("dotenv").config({
    path: path.join(__dirname, ".env"),
    override: true,
});
const connectDB = require("./config/db");
const errorHandler = require("./middleware/errorHandler");

const app = express();

const port = process.env.PORT || 5000;

connectDB();

app.use(express.json()); // to accept json data from the body of the request
app.use("/api/contacts" , require("./routes/contactroutes"));
app.use(errorHandler);


app.listen(port , () => {
    console.log(`server os running on port ${port}`)
});

