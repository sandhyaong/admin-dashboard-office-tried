import { Schema, model } from "mongoose";
import { CategoryModel } from "../models";

const CategorySchema = new Schema<CategoryModel>({
    category: { 
      type: String, 
      required: [true, "Category Is Required"],
      unique: true
    },
    status: { 
      type: Boolean,
    default: false
  }
  });

  model<CategoryModel>("Category", CategorySchema);