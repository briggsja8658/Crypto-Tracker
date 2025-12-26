//Dependencies
const mongoose = require("mongoose");
const exportFuntion = module.exports = {};



exportFuntion.open = async() => {
    try{
        db = await mongoose.connection;
        db.on(
            "error", 
            console.error.bind(console, `There was an error connecting to the database`
        ));
        await mongoose.connect(
            'mongodb://briggsja:uxuihats53!!@192.168.1.197/geminiCandleData', {
                useUnifiedTopology: true, 
                useNewUrlParser:true
            })
            .then(()=>{
                console.log(`\n\nConnection to mongodb://192.168.1.197/geminiCandleData`)
            })
            .catch((error)=>{
                console.log(`There was an error in opening the data base: ${error.stack}`);
            });
        
        //Index by time most recent first
        // db.collection("candledatas").createIndex({
        //     timeMS: 1 
        // }, 
        // (err, result) => {
        //   console.log(`Index created: ${result}`);
        // });
        
        //Index by market btc first
        // db.collection("candledatas").createIndex({
        //     "marketType" : 1 
        // }, 
        // (err, result) => {
        //   console.log(`Index created: ${result}`);
        // });

        // db.collection("candledatas").dropIndex({ "marketType" : 1 })
        // db.collection("candledatas").dropIndex({ "timeMS" : 1 })
         
    }
    catch(error){
        console.log(`Error connecting to mongodb\n${error}`);
    }
}


exportFuntion.close = () => {
    db.close();
}

