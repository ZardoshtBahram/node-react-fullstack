import * as cfg from "./config.js";
import * as util from "./utilities.js";
import * as dbRoutines from "./db_routines.js";

const outfunc = async () => {
  let gocalerts = await util.getJSONFromWWWPromise(cfg.gocalerts);
  if (gocalerts !== null) {
    console.log("Retrieved Alert Json from remote web site.");
  }

  let countriesJson = await util.getJSONFromWWWPromise(cfg.isoCountries);
  if (countriesJson !== null) {
    console.log(
      "Retrieved Country Json from remote web site."
    );
  }

  console.log(
    `There are ${Object.keys(gocalerts.data).length} alerts and ${
      countriesJson.length
    } countries.`
  );

  let info , results = "";
  const getAlertForCountry = (countryCode) => gocalerts.data[countryCode];
  try {
    const db = await dbRoutines.getDBInstance();
    // clean out collection before adding new countries
    let results = await dbRoutines.deleteAll(db, cfg.alertCollection);
    info = `deleted ${results.deletedCount} documents from countries collection`; 
    console.log(
      `deleted ${results.deletedCount} documents from countries collection`
    );

    // Map through the countries array and integrate alert data
    let countriesWithAlerts = countriesJson.map((country) => {
      let alert = getAlertForCountry(country["alpha-2"]);

      if (alert) {
        const datePublished = alert["date-published"].date;
        const advisoryText = alert.eng["advisory-text"];

        return {
          country: country["alpha-2"],
          name: country.name,
          text: advisoryText,
          date: datePublished,
          region: country.region,
          subregion: country["sub-region"]
         
        };
      } else {
        return {
          country: country["alpha-2"],
          name: country.name,
          text: "No travel Alerts",
          date: "",
          region: country.region,
          subregion:  country["sub-region"]
        };
      }
    });
    info += `Retrieved Alert JSON from remote web site. Retrived Country JSON from Github`;

    //Add the resulting alert array contents to the alerts collection on Atlas
    results = await dbRoutines.addMany(db, cfg.alertCollection, countriesWithAlerts);
    info += `added ${results.insertedCount} documents to the countries collection` ; 
    console.log(
      `added ${results.insertedCount} documents to the countries collection`
    );

  } catch (error) {
    //console.log(`Some error in reading db : ${error}`);
  } finally {
    return {results : info};
    
  }
};
export { outfunc };
