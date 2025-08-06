import multer, { diskStorage } from "multer";
import { extname } from "path"; //last values of any path or file extension

const storage = diskStorage({
  destination: (req, file, callback) => {
    callback(null, "public/gallery"); //error sent as null and gallery is the folder to look up
  },
  filename: (req, file, callback) => {
    console.log(file);
    if (file.mimetype.startsWith("image")){
    let image:any = Date.now() + extname(file.originalname)
      req.body.image = {
        name: image
      }
      callback(
        null,
        image,
      );
    } //error sent as null and original name is the name of the file to be uploaded
    else {
      callback(
        {
          message: "Type not match",
          name: "typecasting",
        },
        ""
      );
    } //error sent with message and name
  },
});

export const uploadImage = multer({ storage }); //will work as middleware in router file
