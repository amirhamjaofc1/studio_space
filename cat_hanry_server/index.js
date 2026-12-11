import "dotenv/config";
import express from "express";
import cors from 'cors';
import dotenv from 'dotenv';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.PORT || 5000;

import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.MONGODB_URL);

let groupCollection;

// ডাটাবেস কানেকশন ফাংশন
async function connectToMongoDB() {
  try {
    if (!groupCollection) {
      await client.connect();
      console.log("You successfully connected to MongoDB!");
      const db = client.db("studio_space");
      groupCollection = db.collection("groups");
    }
    return groupCollection;
  } catch (err) {
    console.error("MongoDB Connection Error:", err);
    throw err;
  }
}

connectToMongoDB();

// app.get('/', (req,res)=>{
//     res.send('server running')
// })


app.listen(PORT, () => {
    console.log(`amar server chole ${PORT}`);
  });