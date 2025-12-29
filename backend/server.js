const express=require("express");
const mongoose=require("mongoose");
const cros=require('cors');

const app=express();
app.use(cros());
app.use(express.json());

const UserModel=require('./Models/User')

mongoose
  .connect("mongodb://127.0.0.1:27017/mern_curd_redux")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

const port=3001;

app.listen(port,()=>{
    console.log("Server is Running")
})

app.get("/", async (req, res) => {
  try {
    const users = await UserModel.find();
    res.status(200).json({
      users: users || []
    });
  } catch (error) {
    res.status(500).json({
      users: [],
      error: error.message
    });
  }
});


app.post('/create',(req,res)=>{
UserModel.create(req.body)
.then(user=>res.json(user))
.catch(err=>res.json(err))

})


app.put('/update/:id',(req,res)=>{
const {id}=req.params.id;

UserModel.findByIdAndUpdate({_id:id},{
  name:req.body.name,
  email:req.body.email,
  age:req.body.age,
})
.then(res=>res.json(user))
.catch(err=>res.json(err))
})


app.delete('/deleteuser/:id',(req,res)=>{

  const id=req.params.id;

  UserModel.findByIdAndDelete({_id:id})
  .then(res=>res.json(res))
  .catch(err=>res.json(err))

})