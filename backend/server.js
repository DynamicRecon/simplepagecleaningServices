const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { MongoClient } = require('mongodb');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const uri = process.env.MONGO_URI;
const client = new MongoClient(uri);
let db;

async function startServer() {
    try {
        await client.connect();
        db  = client.db("cleaningdb");
        console.log("...connected to cleaning database...");

         app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch(err) {
        console.error("Error with connection to database: ", err);
    }
    
}

async function setup() {
   try {
        await client.connect();
        db  = client.db("cleaningdb");
        if((await db.collection("services").find().toArray()).length == 0)
        {
             db.createCollection("services");
        }
        
        //add cleaning services
        const coll = db.collection("services")
       

        const services = [
            {img_url:"content/images/mopping.jpg", title:"Mopping", description:"I will mop up to so many square feet and so many rooms..."},
            {img_url:"content/images/springcleaning.jpg", title:"General Cleanup", description:"I will cleanup your house..."},
            {img_url:"content/images/vacuuming.jpg", title:"Vacuuming", description:"Vacumming. Contact me for more info."}
        ];

        services.forEach(doc => {
            coll.updateOne(
                { uniqueField: doc.img_url },    // Query to check for existence
                { $setOnInsert: doc },           // Data to set if document is inserted
                { upsert: true }                 // Create if not exists
            );
        });
        console.log("...Slideshow of Cleaning Services updated/added...");
   } catch (error) {
    console.log("Error inserting cleaning services: ", error);
   }
}

startServer();
setup();



//routes
app.get("/cleaning/services", async (req, res) => {
    const services = await db.collection("services").find().toArray();
    res.json(services);
});

app.post("/cleaning/order", async (req, res) => {
    const customer = req.body;
    const result = await db.collection("customerorder").insertOne(customer);
    res.json(result);
});