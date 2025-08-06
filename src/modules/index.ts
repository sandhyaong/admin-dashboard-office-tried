import { NextFunction, Request, Response, Router } from "express";
import { adminRouter } from "./admin/admin.routes";
import { categoryRouter } from "./category/category.route";
import { galleryRouter } from "./gallery/gallery.route";
import { contactRoutes } from "./contact-us/contact.routes";

export const mainRouter = Router()

mainRouter.use("/admin",adminRouter)
mainRouter.use("/gallery",categoryRouter)
mainRouter.use("/gallery",galleryRouter)
mainRouter.use("/contact", contactRoutes);

mainRouter.use((err: any, req: Request, res: Response, next: NextFunction) => {
  switch (err.name) {
    case "ValidationError":
      return res.status(400).json({
        message: Object.values(err.errors).map((obj: any) => obj.message),
      });
    case "CastError":
      return res.status(400).json({
        message: `data with ${err.path}: ${err.value} did not match`,
      });
    default:
      return res.status(500).json({ message: "server error", err });
  }
});
