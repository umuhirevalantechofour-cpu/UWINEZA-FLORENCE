const exress = require('express');
const app = exress();   
const port = 3000;

app.get("/get",(req,res)=>{
    res.send("Welcome to L4SWD");
});


app.post("/data",(req,res)=>{
    res.send("Data received successfully");
});

app.put("/update",(req,res)=>{
    res.send("Update successful");
});
app.delete("/delete",(req,res)=>{
    res.send("Delete successful");
}   );

app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
});
 