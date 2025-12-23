import 'dotenv/config'
import express from 'express'
const app=express()

const port = process.env.PORT || 3000 ;

app.get('/',(req,res)=>{
    res.send("root page");
})

app.get('/api/jokes',(req,res)=>{
    const jokes = [
        {
            id:1,
            title:"joke1",
            content:"content of joke 1"
        },
        {
            id:2,
            title:"joke2",
            content:"content of joke 2"
        },
        {
            id:3,
            title:"joke3",
            content:"content of joke 3"
        },
        {
            id:4,
            title:"joke4",
            content:"content of joke 4"
        },{
            id:5,
            title:"joke5",
            content:"content of joke 5"
        }
    ]

    res.send(jokes)

})

app.listen(port,()=>{
    console.log(`server running at port : ${port}`);
})