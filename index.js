const express = require('express')
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

const app = express()
const cors = require('cors')
require('dotenv').config()
const port = process.env.PROT || 4000;

//middleware
app.use(express.json())
app.use(cors())




const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.xe3zx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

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
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();


    //CONNECT TO MONGODB
    const userCollection = client.db('UserList').collection('users')
    const courseCollection = client.db("UserList").collection('courses')



    //CREATE A USER
    app.post('/users',async(req,res)=>{
        const user = req.body;
        const result = await userCollection.insertOne(user)
        res.send(result)
    })

    //create a course
    app.post('/courses',async(req,res)=>{
        const course = req.body
        const result = await courseCollection.insertOne(course)
        res.send(result)
    })


    //GET ALL USERS
    app.get('/users',async(req,res)=>{
        const result = await userCollection.find().toArray()
        res.send(result)
    })
    //GET ALL Course
    app.get('/courses',async(req,res)=>{
        const result = await courseCollection.find().toArray()
        res.send(result)
    })

    //get one person data 
    app.get('/users/:id',async(req,res)=>{
        const id = req.params.id
        const filter = {_id :new ObjectId(id)}
        const result = await userCollection.findOne(filter)
        res.send(result)
    })

    //update a user data
    app.patch('/users/:id',async(req,res)=>{
      const id = req.params.id
      const query = {_id: new ObjectId(id)}
      const { _id, ...users } = req.body;
      const updatedDoc = {
        $set:{
          name:users.name
        }
    }
    const result = await userCollection.updateOne(query,updatedDoc)
    res.send(result)
    })

    //DELETE A USER
    app.delete('/users/:id',async(req,res)=>{
        const id = req.params.id
        const filter = {_id :new ObjectId(id)}
        const result = await userCollection.deleteOne(filter)
        res.send(result)
    })


    //delete a course
    app.delete('/courses/:id',async(req,res)=>{
        const id = req.params.id
        const query = {_id: new ObjectId(id)}
        const result = await courseCollection.deleteOne(query)
        res.send(result)
    })
    //delete a course
    app.get('/courses/:id',async(req,res)=>{
        const id = req.params.id
        const query = {_id: new ObjectId(id)}
        const result = await courseCollection.findOne(query)
        res.send(result)
    })

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);



app.get('/',(req,res)=>{
    res.send('user project is run')
})

app.listen(port,()=>{
    console.log(`user project is running on port : ${port}`)
})

// DB_USER=user-list
// DB_PASSWORD=BjVp4N3y0Qcj7j6r