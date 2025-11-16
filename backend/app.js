const express = require("express");
const dotenv = require("dotenv");
const app = express();
const mongoose = require("mongoose");

dotenv.config();

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("DB Connection Successfull!"))
  .catch(() => console.log(err));

app.get("/api/test", () => {
  console.log("Test is Successfull");
});
app.listen(process.env.PORT || 5000, () => {
  console.log("Server is running on 5000 port");
});
