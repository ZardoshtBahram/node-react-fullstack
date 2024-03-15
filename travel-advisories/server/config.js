import dotenv from "dotenv";

dotenv.config();


import { config } from "dotenv";
config();
export const gocalerts = process.env.GOCALERTS;
export const isoCountries = process.env.ISOCOUNTRIES;
export const alertCollection = process.env.ALERTCOLLECTION;
export const atlas = process.env.DBURL;
export const db = process.env.DB;
export const collection = process.env.COLLECTION;
export const port = process.env.PORT;
export const graphql = process.env.GRAPHQLURL;
export const advisories = process.env.ADVISORIES;