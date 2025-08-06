import { Router } from "express";
import { uploadImage } from "../../helpers/upload-image.helper";
import { createGallery, getAllGallery, editGallery, removeGallery } from "./gallery.controller";

export const galleryRouter = Router()

galleryRouter.post('/addGallery',uploadImage.single('image'), createGallery)
galleryRouter.get('/allGallery', getAllGallery )
galleryRouter.put('/editGallery', editGallery )
galleryRouter.delete('/removeGallery/:id', removeGallery )