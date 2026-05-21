const {Sequelize,DataTypes}=require("sequelize");
const sequelize=require("../utils/database.js")


const company=sequelize.define(
    'company',{
        id:{
            type:DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement:true,
            allowNull:false
        },
        companyName:{
          type:DataTypes.STRING,
          allowNull:false  
        },
        pros:{
          type:DataTypes.STRING,
          allowNull:false  
        },
        cons:{
          type:DataTypes.STRING,
          allowNull:false  
        },
        rating:{
          type:DataTypes.INTEGER,
          allowNull:false  
        }
        
    }

)


module.exports=company;