import { Schema, model, InferSchemaType } from "mongoose";
import { AdminModel } from "../models";
import { genSalt, hash } from  "../helpers";
import { appendFile } from "fs";

const AdminSchema = new Schema<AdminModel>({
  fullName: { type: String, required: [true, "Full Name Is Required"] },
  email: { type: String, required: [true, "Email Is Required"], unique: true },
  password: {
    type: String,
    required: [true, "Password Is Required"],
    minLength: [6, "Password must be of atleast 6 characters"],
    maxLength: [14, "Password can be of 14 characters only"],
  },
});

const emailPattern = new RegExp(
  /^\w+[+.\w-]*@([\w-]+\.)*\w+[\w-]*\.([+.\w-]{2,}|\d+)$/i
);

// custom validation
AdminSchema.path("email").validate(
  (val) => emailPattern.test(val),
  "Invailid Email Address"
);

// mongoose event handler
AdminSchema.pre("save", function (next) {
  genSalt(10, (err, salt) => {
    if (err)
      appendFile("/errorLog.txt", `on generate salt -> ${err.message}`, (err) =>
        console.log(err)
      );
    else
      hash(this.password as string, salt, (err, hashedVal) => {
        if (err)
          appendFile(
            "/errorLog.txt",
            `on hash with ${salt} for ${this.password} -> ${err.message}`,
            (err) => console.log(err)
          );
        else this.password = hashedVal;
        next();
      });
  });
});

AdminSchema.method("verifyPassword", (pass:string)=> {return true})

model<AdminModel>("Admin", AdminSchema);
