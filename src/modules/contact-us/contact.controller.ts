import { NextFunction, Request, Response } from "express";
import { contactUsModel, ErrorObject } from "../../models";
import * as contactService from "./contact.service";

// interface err extends ErrorObject, contactUsModel {}

const contactData = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const queryReq = mapQueryObj(req.body);
    const query: contactUsModel | any = await contactService.ContactForm(queryReq, next);
    if (query?.message) res.status(400).json({ message: query.message });
    else if (query) res.status(201).send({ data: mapQueryObj(query.data), status: true });
}

const getAllContactData = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const query: contactUsModel | any = await contactService.getAllContacts(next);
    if (query?.message) return res.status(query.status ?? 400).json({message: query.message})
    else if(query) {
        const data = query.data.map((res:contactUsModel)=> mapQueryObj(res))
        res.status(200).json({ data, status: true })
    }
}

const removeContact = async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params
    const deleteContact: any = await contactService.deleteContact(id, next)
    if(deleteContact?.message) return res.status(deleteContact.status ?? 400).json({message: deleteContact.message})
    else if(deleteContact) {
        console.log(deleteContact)
        return res.status(200).send({data: mapQueryObj(deleteContact.data), message: "Deleted successfully" } )
    }
}

export { contactData, getAllContactData, removeContact };

function mapQueryObj(Query: contactUsModel): contactUsModel{
    const {_id, name, email, phone, subject, message, createdAt } = Query
    return {_id, name, email, phone, subject, message, createdAt }
  }