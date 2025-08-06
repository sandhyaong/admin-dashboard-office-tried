import { NextFunction, Request, Response } from "express";
import { GalleryModel } from "../../models";
import * as galleryService from "./gallery.service";

const createGallery = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    // const userReq = mapCatObj(req.body);
    const gallery: GalleryModel | any = await galleryService.createGallery(req.body, next);
    if (gallery?.message) res.status(400).json({ message: gallery.message });
    else if (gallery) res.status(201).json(gallery);
  };

  const getAllGallery = async(req: Request, res: Response, next: NextFunction)=> {
    const gallery:GalleryModel|any  = await galleryService.getAllGallery(next)
    if(gallery?.message) res.status(gallery.status ?? 400).json({ message: gallery.message });
    else if(gallery) res.status(200).send(gallery);
};

const editGallery = async(req: Request, res: Response, next: NextFunction)=> {
    const gallery:GalleryModel|any  = await galleryService.editGallery(req.body, next)
    if(gallery?.message) res.status(gallery.status ?? 400).json({ message: gallery.message });
    else if(gallery) res.status(200).send({ gallery ,message: "Category updated successfully" });
};

const removeGallery = async(req: Request, res: Response, next: NextFunction)=> {
    const { id } = req.params;
    const gallery:GalleryModel|any  = await galleryService.removeGallery(id, next)
    if(gallery?.message) res.status(gallery.status ?? 400).json({ message: gallery.message });
    else if(gallery) res.status(200).send({message:'Deleted sucessfully'});
  };

  export{ createGallery, getAllGallery, editGallery, removeGallery }

