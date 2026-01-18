const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = process.env.DB_URI
const dbName=process.env.DB_NAME
export const collections={
    FOODS:'foods'
}
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});
export const dbCollection=(cName)=>{
    return client.db(dbName).collection(cName)
}