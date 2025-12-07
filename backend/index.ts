
import express from "express";
import mongoose from "mongoose";
import { SignupSchema } from "../packages/types";
import { UserModel} from "../packages/db"
// We'll import models after mongoose connects to avoid buffering/insertion
// attempts before a connection is established.

// let UserModel: any = null;

mongoose.connect(process.env.MONGO_URL!);

const app=express();
app.use(express.json());
 

// async function startServer() {
//   try {
//     await mongoose.connect(process.env.MONGO_URL!);
//     console.log("MongoDB connected");

//     app.listen(3000, () => {
//       console.log("Server running on port 3000");
//     });
//   } catch (err) {
//     console.error("MongoDB connection failed:", err);
//     process.exit(1);
//   }
// }
// startServer();

app.post("/signup",async(req,res)=>{
    const {success,data}=SignupSchema.safeParse(req.body);
    if(!success){
        console.log("my errorr1 ::"+success);
                console.log("my errorr2 ::"+data);

        res.status(403).json({
            message:"incorrect inputs"
            
        })
        return
    }
    try {
        const user = await UserModel.create({
            username: data.username,
            password: data.password,
        });
        
        res.json({ id: user._id });
        return 
    } catch (e: any) {
        console.error("/signup error:", e);
        // Mongo duplicate key error code
        if (e && (e.code === 11000 || e.code === "11000")) {
            res.status(409).json({ message: "username already exists" });
            return;
        }
        res.status(500).json({ message: "internal server error" });
    }
})

app.post("/signin", (req,res)=>{

})

app.put("/workflow",(req,res)=>{

})


app.get("/workflow/:workflowId",(req,res)=>{

})


app.get("/workflow/executions/:workflowId",(req,res)=>{

})

 
app.post("/credentials",(req,res)=>{

})


app.get("/credentials",(req,res)=>{

})

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => console.log(`Backend listening on http://localhost:${port}`));