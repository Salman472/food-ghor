"use server"

import { collections, dbCollection } from "@/lib/dbCollection"
import { ObjectId } from "mongodb"

// get all data
export const getFoods=async()=>{
    const foods=await dbCollection(collections.FOODS).find().toArray()
    if(foods){
        return foods.map(food=>{
            return {...food,_id:food._id.toString()}
        })
    
    }
    return foods || []
}

export const getPopularFood=async()=>{
   
    const query={isPopular:true}
    const food= await dbCollection(collections.FOODS).find(query).limit(4).toArray()
     if(food){
        return food.map(f=>{
            return {...f,_id:f._id.toString()}
        })
    
    }
    return food || []
}
export const getSingleFood=async(id)=>{
    // if(id.length != 24){
    //     return {}
    // }
    const query={_id:new ObjectId(id)}
    const food=await dbCollection(collections.FOODS).findOne(query)
    return food || {}
}