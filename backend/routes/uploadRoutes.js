import express from "express";
import TinyURL from "tinyurl";
import upload from "../utils/upload.js";



const router = express.Router();

router.post('/upload', upload.single('file'), (req,res)=>{
    if(!req.file){
        return res.status(400).json({error: "File upload failed in routes file!!!"});
    }
    TinyURL.shorten(req.file.location)
        .then((response) => res.json({url:response}))
        .catch((err) => console.error(err));
    // res.json({url: req.file.location});
})

export default router;