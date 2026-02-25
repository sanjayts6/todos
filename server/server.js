import express from 'express'
import mongoose from 'mongoose'
import cors from "cors"


 
const app=express()
app.use(express.json())
app.use(cors())

mongoose.connect('mongodb://localhost:27017/todo')

const todos =mongoose.model('todo', mongoose.Schema({
    title:{
        type:String,
    required:true 
    },
    status:{
        type:String,
        enum:['pending',"in progress","completed"],default:"pending"
    }
   
}))

// todosroute

app.get('/todos',async(req,res)=>{
    const todo=await todos.find()
    res.json(todo)

})

app.post("/todos",async(req,res)=>{
    try{
        const todo=await todos.create(req.body)
        res.status(201).json(todo)
    }
    catch(err){
        res.status(400).json({error:err.message})

    }
})


app.put('/todos/:id',async(req,res)=>{
    try{
     const todo =await todos.findByIdAndUpdate(req.params.id,req.body)
     res.json(todo)

    }
    catch(err){
    res.status(400).json({error:err.message})
    }
})


app.delete('/todos/:id',async(req,res)=>{
    await todos.findByIdAndDelete(req.params.id)
    res.json({msg:"todo deleted sucessfully"})
})


app.listen(4001,()=> console.log("server running port 4001")
)