import { Router } from "express";
import { verifyJWT } from "../../helpers";
import { contactData, getAllContactData, removeContact } from "./contact.controller";

export const contactRoutes = Router();

contactRoutes.post('/inquiry', contactData)
contactRoutes.get('/inquiry', verifyJWT, getAllContactData)
contactRoutes.delete('/inquiry/:id', verifyJWT, removeContact)