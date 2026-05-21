const express=require("express");
const router=express.Router();
const companyController=require("../controllers/companyControllers.js")
router.post("/addReview",companyController.addCompanyReview)
router.get("/getCompany",companyController.getCompanyReview)




module.exports=router;