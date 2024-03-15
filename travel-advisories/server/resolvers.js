import * as dbRtns from "./db_routines.js";
import * as cfg from "./config.js";
import * as setup from "./project1_setup.js";
import { loadAlerts } from "./setupalerts.js";
import { argsToArgsConfig } from "graphql/type/definition.js";
const resolvers = {
  project1_setup: async () => {
    let x = await setup.outfunc();
    console.log(x);
    return x;
  },

  alerts: async () => {
    let db = await dbRtns.getDBInstance();
    return await dbRtns.findAll(db, cfg.collection, {}, {});
  },

  alertsforregion: async (args) => {
    let db = await dbRtns.getDBInstance();
    return await dbRtns.findAll(db, cfg.collection, { region: args.region });
  },

  alertsforsubregion: async (args) => {
    let db = await dbRtns.getDBInstance();
    return await dbRtns.findAll(db, cfg.collection, {
      subregion: args.subregion,
    });
  },

  regions: async () => {
    let db = await dbRtns.getDBInstance();
    return await dbRtns.findUniqueValues(db, cfg.collection, "region")
  },

  subregions: async () => {
    let db = await dbRtns.getDBInstance();
    return await dbRtns.findUniqueValues(db, cfg.collection, "subregion");
  },
  addadvisory: async (args) => {
    let db = await dbRtns.getDBInstance();
    let advisory = {
      name: args.name,
      country: args.country,
      text: args.text,
      date: args.date,
    };
    let results = await dbRtns.addOne(db, cfg.advisories, advisory);
    return results.acknowledged ? advisory : null;
  },
  advisories: async () => {
    let db = await dbRtns.getDBInstance();
    return await dbRtns.findAll(db, cfg.advisories, {}, {});
  },
  setupalerts: async () => {
    return await loadAlerts();
  },
};
export { resolvers };
