import express from "express";
import cors from "cors";

const app=express();
const PORT=3000;

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors());

app.get('/', (req,res)=>{
    res.status(200).json({
        success:true,
        message:"Health checkup.!"
    })
})

app.post('/api/farmers/register', (req,res)=>{
    const {name, village, mobile}=req.body;
    if(!name || !village || !mobile){
        return res.status(400).json({
            success:false,
            message:"Missing required fields"
        })
    }

    return res.status(200).json({
        success:true,
        message:"QR Code Generated Successfully.",
        data:{
            name, village, mobile
        }
    })
})
app.listen(PORT, ()=>{
    console.log(`Server listening at http://localhost:${PORT}`);
})