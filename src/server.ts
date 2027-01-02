import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import app from "./app";

mongoose
  .connect(process.env.MONGO_URL as string, {})
  .then((data) => {
    console.log("mongoDB connection success");
    const PORT = process.env.PORT ?? 3003;
    app.listen(PORT, function () {
      console.log("Server jas successfully run on port: ", PORT);
      console.log(`Admin project ran on http://localhost:${PORT}/admin\n`)
    });
  })
  .catch((err) => console.log("ERROR on connection to MongoDb", err));
