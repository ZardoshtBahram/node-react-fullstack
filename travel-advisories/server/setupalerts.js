
import * as rtns from "./db_routines.js";
import got from "got";
import { gocalerts , isoCountries , alertCollection } from "./config.js";


const loadAlerts = async () => {
    let results = ``;
    try {
        let db = await rtns.getDBInstance();
        let resultsDelete = await rtns.deleteAll(db, alertCollection);
        results += `deleted ${resultsDelete.deletedCount} documents from the ${alertCollection} collection. `;

        let countriesJson = await got(isoCountries).json();
        results += `Retrieved country JSON from remote web site. `;

        let alertJson = await got(gocalerts).json();
        results += `Retrieved Alret JSON from remote web site. `;

        let resultArray = await Promise.allSettled(
            countriesJson.map((country) => {
                let alertForCountry = alertJson.data[country[`alpha-2`]];
                let advisoryTextFromAlerts;
                let dateFromAlerts;
                if (alertForCountry === undefined) {
                    advisoryTextFromAlerts = "No travel alerts";
                    dateFromAlerts = "";
                } else {
                    advisoryTextFromAlerts =
                        alertForCountry.eng[`advisory-text`];
                    dateFromAlerts = alertForCountry["date-published"].date;
                }
                return rtns.addOne(db, alertCollection, {
                    country: country["alpha-2"],
                    name: country.name,
                    text: advisoryTextFromAlerts,
                    date: dateFromAlerts,
                    region: country.region,
                    subregion: country["sub-region"],
                });
            })
        );
            

        results += `Added approximately ${resultArray.length} new documents to the ${alertCollection} collection. `;
    } catch (err) {
        results += err;
        console.log(err);
    } finally {
        return { results: results };
    }
};

export { loadAlerts };
