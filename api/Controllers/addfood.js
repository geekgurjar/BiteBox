import { Addfood } from "../Models/Addfood.js";

export const addfood =async (req,res)=>{
    let {food1,
        food2,
        food3, 
        food4, 
        hotelName, 
        price,
        suggestion, }=req.body;

    let userId=req.user;
    let userAddfood = await Addfood.create(
       {  food1,
        food2,
        food3, 
        food4, 
        hotelName, 
        price,
        suggestion, }
    );
    res.json({message:"Thanks For Your Response❤️",userAddfood,success:true});
};