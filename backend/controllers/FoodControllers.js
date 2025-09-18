import FoodModel from "../models/FoodModel.js";
import fs from 'fs'

// add Food Item....

const addFood = async(req,res)=>{
      
    let image_filename = `${req.file.filename}`;

    const Food  = new FoodModel({
         name:req.body.name,
         description:req.body.description,
         price:req.body.price,
         category:req.body.category,
         image:image_filename
    })
    try {
        await Food.save();
        res.json({
            success:true,
            message:"Food Added"
        })
    } catch (error) {
        console/log(error)
        res.json({
            success:false,
            message:"Error"
        })
    }
}

// All foodList

const listFood = async(req,res)=>{
     
     try {
          const Foods = await FoodModel.find({});
          res.json({
             success:true,
             data:Foods
          })
     } catch (error) {
        console.log(error);
        res.json({
            success:false,
            message:"Error"
        })
     }

}

// Remove Food item....
const removeFood = async(req,res)=>{
      
        try {
             const Food = await FoodModel.findById(req.body.id);
             fs.unlink(`uploads/${Food.image}`,()=>{})

             await FoodModel.findByIdAndDelete(req.body.id);
             res.json({
                success:true,
                message:"Food Removed"
             })
        } catch (error) {
            console.log(error);
            res.json({
                success:false,
                message:"Error"
            })
        }

}

export {addFood,listFood,removeFood}