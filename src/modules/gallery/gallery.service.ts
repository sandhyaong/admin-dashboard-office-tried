import { NextFunction } from "express";
import { model } from "mongoose";
import { GalleryModel } from "../../models";

const Gallery = model<GalleryModel>('Gallery')

const createGallery = async(galleryObj: GalleryModel,next: NextFunction)=> {
    try {
        if(galleryObj.image)
        galleryObj.image.url = 'http://localhost:3000'+ '/img/gallery/'+ galleryObj.image.name
       const gallery =await new Gallery(galleryObj).save()
       return gallery
    } catch (error: any) {
        if(error.code === 11000) {
            return { message: "duplicate key error" }
        }
        next(error)
    }
}

const getAllGallery = async (next:NextFunction)=> {
    try {
        const gallery =  await Gallery.find().populate('category')
        if(gallery){
                return gallery
            }else {
                return { message: "unauthorized category", status: 401 }
            }
    } catch (err) {
            next(err)
    }
}

const editGallery = async (galleryObj: any , next: NextFunction )=> {
    try {
        const gallery = await Gallery.findByIdAndUpdate(galleryObj._id, galleryObj, {"new":true})
        if(gallery)
        return gallery
        else return { message: `no data found for id` }
    } catch (error) {
        next(error)
    }
}

const removeGallery = async ( id: any, next: NextFunction )=> {
    try {
        const gallery = await Gallery.findByIdAndDelete(id)
        if(gallery) 
        return gallery
        else return { message: `no data found for id ${id}` }
    } catch (error) {
        next(error)
    }
}

export{ createGallery, getAllGallery, editGallery, removeGallery }