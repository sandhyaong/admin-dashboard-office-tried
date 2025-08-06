import { Schema, model } from "mongoose";
import { contactUsModel } from "../models";

const contactUsSchema = new Schema<contactUsModel>({
    name: { type: String, required: [true, "Name Is Required"]},
    email: { type: String, required: [true, "Email Is Required"]},
    phone: { type: String, required: [true, "Phone Number Is Required"]},
    subject: { type: String },
    message: { type: String, required: [true, "Message Is Required"]},
    createdAt: { type: Date, default: new Date }
});

const emailPattern = new RegExp(
    /^\w+[+.\w-]*@([\w-]+\.)*\w+[\w-]*\.([+.\w-]{2,}|\d+)$/i
);

contactUsSchema.path("email").validate(
    (val) => emailPattern.test(val),
    "Invalid Email Address"
);

model<contactUsModel>("contact", contactUsSchema);