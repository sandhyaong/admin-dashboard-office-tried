import { Schema, model } from "mongoose";
import { GalleryModel } from "../models";

const GallerySchema = new Schema<GalleryModel>({
    title: { 
      type: String, 
      required: [true, "Title Is Required"],
    },
    status: {
        type: Boolean,
        default: false
    },
    image: {
        type:{ name: String,url: String},
        required: [true, 'Image is required']
    },
    category:{
        type:Schema.Types.ObjectId,
        ref:"Category",
        required: [true, "Category Is Required"],
},
    createdAt: {
        type: Date,
        default: new Date
    },
    updatedAt: {
        type: Date,
        default: new Date
    }
  });

  model<GalleryModel>("Gallery", GallerySchema);
