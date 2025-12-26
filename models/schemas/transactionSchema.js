const Mongoose = require("mongoose");

const TransactionData = Mongoose.Schema({
    _id : Number,
    timeStartWaiting : Number,
    timeEndWaiting : Number,
    totalTimeWaiting : Number,
    timeWaitingString : String,
    tradeDurationStart : Number,
    tradeDurationEnd : Number,
    tradeDurationStartString : String,
    tradeDurationEndString : String,
    totalTime : Number,
    totalTime : String,
    coinAmount : Number,
    coinAmountUSD : Number,
    makerFeeAmount : Number,
    takerFeeAmount : Number,
    sellTarget : Number,
    boughtAt : Number,
    soldAt : Number,
    profitRaw : Number,
    profitPercent : String,
    invested : Boolean,
    longTerm: Boolean,
    tradeFinalized : Boolean,
    market : String
});

module.exports = Mongoose.model("TransactionData", TransactionData);