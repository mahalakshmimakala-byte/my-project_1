const express=require('express')
const app=express();
app.get('/',(req,res)=> {
 res.send("Hello students") ;
});
app.listen(3000,()=> {
 console.log
 ("Express: http://localhost:3000");
});
