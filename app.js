import express from "express"
import cors from "cors" 
import {v4 as uuid} from "uuid"

// uuid() "qwdjyqwgeiuydgqweiufgqwielufgo"

const app = express()

app.use(express.json())

app.use(cors())


let notesArray = [
    // {id:  , title, text, color}
]

// get api - all notes: 

app.get("/notes", (req, res)=>{

     res.json({sucess: true, message:"Notes Succeffully Fetched", err:"", data: notesArray})

})



//post api - save notes data: 
app.post("/add-notes",(req, res)=>{

    // let title = req.body.title
    // let text = req.body.text
    // let color = req.body.color

    let {title, text, color} = req.body

    if(!title || !text){
        return res.json({sucess: false, message:"", err:"Somethig missing", data: ""})
    }

    let obj = {
        id: uuid(),
        title, text, color
    }

    notesArray.push(obj)


     return res.json({sucess: true, message:"Notes Data Updated", err:"", data: notesArray})


})





app.listen(5048 , ()=>{
    console.log("Server is running ...")
})