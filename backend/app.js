const express = require("express");
const mongoose = require("mongoose");
const app = express();
const port = 3000;
const cors = require("cors");
const categoryRoutes = require("./routes/category");

app.use(express.json());
app.use(cors());
app.get("/",(req,res)=>{
    res.send("Server running");
});
app.use("/category", categoryRoutes);

async function connectDb() {
    await mongoose.connect("mongodb://localhost:27017", {
        dbName: "e-commerce-app-db"
    });
    console.log("MongoDB connected");
}

connectDb().catch((err)=>{
    console.log(err);
})

app.listen(port, () => {
    console.log("Server running on port", port);
});