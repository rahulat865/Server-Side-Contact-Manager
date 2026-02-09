const express = require("express");
const dotenv = require("dotenv").config();

const app = express();

const port = process.env.PORT || 5000;

app.use(express.json()); // to accept json data from the body of the request
app.use("/api/contacts" , require("./routes/contactroutes"));


app.listen(port , () => {
    console.log(`server os running on port ${port}`)
});

