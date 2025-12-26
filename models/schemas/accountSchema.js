const Mongoose = require("mongoose");

const AccountData = Mongoose.Schema({
    _id : Number,
    timeUpdated : String,
    inMarketUSD : Number,
    outOfMarketUSD : Number,
    activeTradingUSD : Number,
    accountBalance : Number
});

module.exports = Mongoose.model("AccountData", AccountData);