import { NextFunction, Request, Response } from "express";
import { CategoryModel } from "../../models";
import * as categoryService from "./category.service";
import { getActiveCategory } from "./category.service";

const getCategories = async (req: Request, res: Response, next: NextFunction)=> {
  const category: any = await getActiveCategory(next)
  if(category?.message) return res.status(category.status ?? 400).json({message: category.message})
  else if(category) {
      return res.status(200).json(category.map((cat: CategoryModel)=> mapCatObj(cat)))
  }
}

const createCategory = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    const userReq = mapCatObj(req.body);
    const category: CategoryModel | any = await categoryService.addCategory(userReq, next);
    if (category?.message) res.status(400).json({ message: category.message });
    else if (category) res.status(201).send(mapCatObj(category));
  };

  const getAllCategory = async(req: Request, res: Response, next: NextFunction)=> {
    const allcategory:CategoryModel|any  = await categoryService.getAllCategory(next)
    if(allcategory?.message) res.status(allcategory.status ?? 400).json({ message: allcategory.message });
    else if(allcategory) res.status(200).send({category:allcategory.map((cat: CategoryModel)=> mapCatObj(cat))});
};

const updateCategory = async(req: Request, res: Response, next: NextFunction)=> {
  const {id} =req.params;
  const updatcat:CategoryModel|any  = await categoryService.updateCategory(id,req.body, next)
  if (updatcat?.message) res.status(400).json({ message: updatcat.message });
  else if (updatcat) res.status(201).send({message:'Update sucessfully'});
};

const deleteCategory = async(req: Request, res: Response, next: NextFunction)=> {
  const { id } = req.params;
  const deletecat:CategoryModel|any  = await categoryService.deleteCategory(id, next)
  if(deletecat?.message) res.status(deletecat.status ?? 400).json({ message: deletecat.message });
  else if(deletecat) res.status(200).send({message:'Deleted sucessfully'});
};

  export { createCategory, getAllCategory, updateCategory, deleteCategory, getCategories };


  function mapCatObj(userObject: CategoryModel): CategoryModel{
    const { category, status, _id } = userObject
    return {category, status, _id }
  }