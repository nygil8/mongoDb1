// BsmornyMwqbDVkvi


const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = "mongodb+srv://nygilbinoy83:BsmornyMwqbDVkvi@onepiece.zjkaiih.mongodb.net/?retryWrites=true&w=majority&appName=Onepiece";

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
    
    const db = client.db("infinity");
    const collection = db.collection("users");
    console.log("Pinged your deployment. You successfully connected to MongoDB!");

    // insert one
    // const insert = await collection.insertOne({
    //     Name : "Nygil",
    //     age : 21
    // });
    // console.log(insert);

    // insert many
//     const insertAll = await collection.insertMany([{
//         name : "Saviyo George",
//         age : 22
//     },{
//         name : "Basil",
//         age : 26
//     }
// ]);
//     console.log("inserted successfully", insertAll);

    // find one
    // const show = await collection.findOne({_id : new ObjectId('68903401df0950948b527010')});
    // console.log("Document found", show);

    // find all
    // const showAll = await collection.find({}).toArray();
    // console.log("show all :",showAll);/

    // update one
    // const updateOne = await collection.updateOne({_id: new ObjectId('68903401df0950948b527010')},
    // { $set : { Name : "Nygil Binoy" } });
    // console.log("updated ", updateOne);

    // update many
    // const updatemany = await collection.updateMany( {age : 22},
    //     { $set : {age: 21} } 
    // );
    // console.log("updated :", updatemany);

    // delete one
    // const deleteone = await collection.deleteOne({_id: new ObjectId('68903401df0950948b527010')});
    // console.log("deleted :", deleteone);

    // delete Many
    // const deletemany = await collection.deleteMany({age : 21});
    // console.log("deleted succesfully:", deletemany)

    // const deletemany = await collection.deleteMany({name: "Basil"});
    // console.log("deleted succesfully:", deletemany);


} finally {
    await client.close(); 
  }
}
run().catch(console.dir);
