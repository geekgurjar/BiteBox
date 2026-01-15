import {Meal} from "../Models/Addmeal.js"
import moment from "moment"

export const addMeal =async (req,res)=>{
    let {monday,tuesday,wed,thu,fri,sat,sun}=req.body;

    let userId=req.user;
   
    let userMeal = await Meal.create(
        {    
              
            userId,
            monday,
            tuesday,
            wed,
            thu,
            fri,
            sat,
            sun,
        }
    );
    res.json({message:"Customization Success",userMeal,success:true});
};


//get meal

export const getUserMeal =async (req,res)=>{
    let getmeal=await Meal.find({userId:req.user}).sort({createsAt:1})
    res.json({message:'User Meal',userMeal:getmeal[0]})
}

//delete meal by id

export const deleteMealById = async (req, res) => {
    const id = req.params.id;
    let user = await Meal.findByIdAndDelete(id);
    if (!user) return res.json({ message: "Invalid id" });
    res.json({ message: "product has been Deleted...", user });
  };