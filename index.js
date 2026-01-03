const express = require("express");
const app = express();


app.use(express.json());

const posts=[
    {id:1, name:"hello", completed:"true"},
    {id:2, name:"world",completed:"false"}
]
app.get("/posts",(req,res)=>{
    res.json(posts);
});
app.post("/posts",(req,res)=>{
    //console.log("REQ HEADERS:", req.headers); 
    //console.log("REQ BODY:", req.body);
    const input = {
        id:posts.length+1, name:req.body.name, completed:req.body.completed
    }
    posts.push(input);
    res.status(201).json(input);
});

app.put("/posts/:id",(req,res)=>{
    const updated = posts.find(post=> post.id === parseInt(req.params.id))
    if(!updated) return res.status(404).json({message:"not found"});
    updated.name = req.body.name;
    res.json(updated);
});

app.delete("/posts/:id",(req,res)=>{
    const deleted = posts.findIndex(data => data.id === parseInt(req.params.id));
if(deleted=== -1) return res.status(404).json({message:"not found"});
//posts.splice(deleted,1);
posts.slice(deleted,1);
res.json({message:"deleted successfully"});

})
app.listen(3000, ()=>{
    console.log("server is running");
})
