const { MongoClient, ServerApiVersion } = require('mongodb');
// ES Module


const express = require ('express');
const cors = require('cors');
require('dotenv').config();
const port = 3000;

const app = express();
app.use(cors());
app.use(express.json())



// password and userName : 
// password : BnOBlgdCgdJMtCcA

// const uri = "mongodb+srv://smartDBUser:BnOBlgdCgdJMtCcA@cluster0.6ab92hc.mongodb.net/?appName=Cluster0";


const uri = "mongodb+srv://smartDBUser:BnOBlgdCgdJMtCcA@cluster0.6ab92hc.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    
    await client.connect();

    const database = client.db('greenService');
    const greenServices = database.collection('services');


    // post or save service to Database
    app.post('/services', async(req, res) =>{

      const data = req.body;
      const date = new Date();
      data.createAt = date;

      console.log(data);

      const result = await greenServices.insertOne(data);
      res.send(result)
      

    })

    // get services from DB

    app.get('/services', async(req,res)=>{
      const result = await greenServices.find().toArray();
      res.send(result)
    })

    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // await client.close();
  }
}
run().catch(console.dir);



app.get('/',(req, res)=>{
    res.send('hello, developers')
})

app.listen(port, ()=>{
    console.log(`server is running on ${port}`)
})

