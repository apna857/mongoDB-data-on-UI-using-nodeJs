import express from "express";
const app=express();
app.use(express.urlencoded({extended:true}))
import {MongoClient} from "mongodb";
const dbName="test"
const url ="mongodb://localhost:27017"
const client =new MongoClient(url)
 app.set("view engine", 'ejs')
    client.connect().then((connection)=>{
    const db = connection.db(dbName);

     const collection = db.collection("notes");
   
     app.get("/api",async (req, resp)=>{
        const collection = db.collection("notes")
        const  students = await collection.find().toArray();
        resp.send(students)
    })
    app.get("/",async (req, resp)=>{
        const  students = await collection.find().toArray();
        resp.render("students", {students})
    })
    app.get("/add", (req, resp)=>{
        resp.render('addStudent');
    })
         app.post("/add-student",async (req, resp)=>{
        // console.log(req.body);    
        const collection = db.collection("notes")
        const result = await collection.insertOne(req.body);

        console.log(result);
       // const  students = await collection.find().toArray();
       // resp.send(students)
       resp.send("DATA SAVED");
    })
})

//app.get("/",async (req, resp)=>{
  //  await client.connect();
//const db = client.db(dbName);
//const collection = db.collection('notes')
//const students = await db.collection('notes').find({}).toArray();
//console.log(students);
//resp.render('students', { students: students });


app.listen(4300, () => {
    console.log("Server is running on http://localhost:4300");
});
