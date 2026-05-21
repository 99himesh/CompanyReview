const { Op, Error } = require("sequelize");
const company = require("../models/companyModel");

const addCompanyReview=async(req,res)=>{
   try {
     const {companyName,pros,cons,rating}=req.body;
     const companyname=await company.findAll({where:{companyName:companyName}});
     console.log(companyname,"vjfhdcc");
     
     if(companyname.length){
        companyname[0].rating=(companyname[0].rating+rating)/2;
        await companyname[0].save();
        return res.status(200).send("Company is same ");
     }
     
     const companies=await company.create({companyName,pros,cons,rating});
     res.status(201).json(companies);
   } catch (error) {
    console.log(error);
    
    res.status(500).send("Cannot send company review ")
   }
}
const getCompanyReview=async(req,res)=>{
    try {
        const {companyName}=req.query;        
        const companies=await company.findAll(
            {
                where:
                 companyName && {companyName:{[Op.like]:`%${companyName}%`}},
                 [Op.lt]: new Date(),
            });        
          res.status(200).send({data:companies,message:"jhghgfghfghfgh"})
        } catch (error) {
            console.log(error);
            res.status(500).send({message:error.messsage})   
        }
}



module.exports={
    addCompanyReview,
    getCompanyReview
}