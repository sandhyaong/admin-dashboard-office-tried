import { NextFunction } from "express";
import { model } from "mongoose";
import { contactUsModel } from "../../models";

const contactModel = model<contactUsModel>('contact')

const ContactForm = async(form: contactUsModel, next: NextFunction) => {
    try {
        const formData = await new contactModel(form).save()
        return {data :formData}
    } catch (error: any) {
        next(error)
    }
}

const getAllContacts =  async ( next: NextFunction )=> {
    try {
        const contactObj = await contactModel.find()
        return { data: contactObj }
        } catch (error) {
        next(error)
    }
}

const deleteContact = async ( id: any, next: NextFunction )=> {
    try {
        const deleteContact = await contactModel.findByIdAndDelete(id)
        // console.log(deleteContact)
        if(deleteContact) 
        return { data: deleteContact} 
        else return { message: `no data found for id ${id}` }
    } catch (error) {
        next(error)
    }
}

export { ContactForm, getAllContacts, deleteContact }