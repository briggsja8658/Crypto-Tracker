const Mongoose = require("mongoose");

const CandleData = Mongoose.Schema({
    _id : Number,
    timeMS : Number,
    timeString : String,
    openingPrice : Number,
    closingPrice : Number,
    highPrice : Number,
    lowPrice : Number,
    tradingVolume : Number,
    maxDelta : Number,
    averageDelta : Number,
    marketType : String,
    sanitized : Boolean
});

module.exports = Mongoose.model("CandleData", CandleData);