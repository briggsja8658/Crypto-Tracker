const Express = require("express"); //Express is the routing engine
const controller = Express.Router();

//Database Functions
CandleDB = require("../models/db/candleDB");

//Routes
controller.route("/createCandelObject")
    .post(async (req ,res)=>{
        let { candleData } = req.body;
        CandleDB.saveCandleData(candleData)
        .then((error)=>{
            if(error === false){
                res.status(200).send("Saved");
            }
            else if(error === true){
                res.status(503).send("DB Error");
            }
            else{
                res.status(500).send("Unknown Error");
            }
        });
    });




module.exports = controller;