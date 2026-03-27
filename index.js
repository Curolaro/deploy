import express from "express";
const app = express();

app.get('/', (req, res)=>{
    res.send("servidor rodando na nuvem eba que legau 😜")
});

const PORT = process.env.PORT || 3000

app.listen(PORT, ()=>{
    console.log("servidor redondo")
});