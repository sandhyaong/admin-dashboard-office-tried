process.env = require("./env.json")[process.env.env ?? "development"];

export * from "./db.config";
