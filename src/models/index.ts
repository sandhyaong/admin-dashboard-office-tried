export interface AdminModel {
    fullName?: string;
    _id?: string;
    email?: string;
    password?: string;
}

export interface CategoryModel {
    _id?: string;
    category: string;
    status: boolean
}

export interface GalleryModel {
    _id?: string;
    title: string;
    captions?:string;
    description?: string;
    status: boolean;
    createdAt: Date;
    updatedAt: Date;
    hashTags?: string[];
    image?: {
        url: string;
        name: string;
        byteCode: string;
    };
    category: {
        _id: string;
        name: string;
        status: boolean;
    }| string;
}
export interface contactUsModel {
    _id?: string;
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    createdAt: Date;
}
export interface ErrorObject {
    message?: string;
    status?: number
}