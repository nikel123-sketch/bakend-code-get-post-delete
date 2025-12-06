const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const express = require("express");
const app = express();
const cors = require("cors");
const port = 3000;

// midelware-----
app.use(cors());
app.use(express.json());

// --------------------mongodb setup-------------------------------------------------------
// sXhcMRq89aOkeIMY
// client-to-server-to-bakend

const uri =
  "mongodb+srv://client-to-server-to-bakend:sXhcMRq89aOkeIMY@cluster0.jquttsn.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

app.get("/", (req, res) => {
  res.send("md nikel ali");
});

// mongodb function------------
async function run() {
  const userMyDB = client.db("MyDB");
  const userMycoll = userMyDB.collection("users");
  try {
    await client.connect();

    // -----post data---
    app.post("/users", async (req, res) => {
      const users = req.body;
      const result = await userMycoll.insertOne(users);
      console.log(result)
      res.send(result);
    });

    //---get data---
    app.get('/users', async(req,res)=>{
      const cursor=userMycoll.find();
      const result=await cursor.toArray();
      res.send(result)

    })

    // Delete data---------
    app.delete('/users/:id', async(req,res)=>{
        const id=req.params.id;
        // console.log(id)
        const query={_id:new ObjectId(id)};
        const result=await userMycoll.deleteOne(query);
        res.send(result)
    })

    // ------------------------------------
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log(`this port is ${port}`);
});
