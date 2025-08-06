import { connect } from "mongoose";
import * as Schemas from "../schemas"

try {
    connect(process.env.DBURL ?? '')
    Schemas;
    console.log("MongoDB connection succeded")
} catch (error) {
    console.error(error)
}