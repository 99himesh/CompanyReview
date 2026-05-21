const express=require("express");
const app=express();
const cors=require("cors");
const companyModel=require("./models/companyModel.js");
const companyRoute=require("./routes/companyRoute.js")
const db=require("./utils/database.js")
const bodyParser = require('body-parser');

app.use(
  cors()
);
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: false }));


app.use("/company",companyRoute)


 db.sync().then(()=>{
    app.listen(3000,(err)=>{
        console.log("Server is running"); 
    })
    }).catch((err)=>{
            console.log(err);        
})