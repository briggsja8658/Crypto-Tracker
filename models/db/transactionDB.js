

const TransactionData = require("../schemas/transactionSchema");
const CoinMath = require("../coinMath");
const TimeMath = require("../timeMath");
const Market = require("../market");
const Hash = require("../hash");
const Performance = require("perf_hooks").performance;
const exportFunction = module.exports = {};


exportFunction.loadCurrentTrade = async(market)=>{
    currentTrade = await TransactionData.findOne({
        "tradeFinalized" : false, 
        "market" : `${market}`
    });
    return currentTrade;
}


exportFunction.loadAllCurrentTrade = async(market)=>{
    currentTrades = await TransactionData.find({
        "tradeFinalized" : false
    });
    return currentTrades;
}


exportFunction.loadLongTerm = async(market)=>{
    longTerm = await TransactionData.findOne({
        "longTerm" : true, 
        "market" : `${market}`
    });
    return longTerm;
}


exportFunction.startTransaction = async(market)=>{

    transaction = await TransactionData.findOne({
        market : `${market}`,
        tradeFinalized : false
    });
    if(transaction === null){
        await TransactionData.create({
            _id : await Hash.createDocID(),
            timeStartWaiting : Date.now(),
            timeEndWaiting : 0,
            tradeDurationStart : 0,
            tradeDurationEnd : 0,
            tradeDurationStartString : "",
            tradeDurationEndString : "",
            totalTime : 0,
            totalTimeString : "",
            coinAmount : 0,
            coinAmountUSD : 0,
            makerFeeAmount : 0,
            takerFeeAmount : 0,
            sellTarget : 0,
            boughtAt : 0,
            soldAt : 0,
            profitRaw : 0,
            profitPercent : "",
            invested : false,
            longTerm : false,
            tradeFinalized : false,
            market : `${market}`
        });
    }
}


exportFunction.startLongTermTransaction = async(market)=>{
    transaction = await TransactionData.findOne({
        market : `${market}`,
        tradeFinalized : false
    });
    if(transaction === null){
        await TransactionData.create({
            _id : await Hash.createDocID(),
            timeStartWaiting : Date.now(),
            timeEndWaiting : 0,
            tradeDurationStart : 0,
            tradeDurationEnd : 0,
            tradeDurationStartString : "",
            tradeDurationEndString : "",
            totalTime : 0,
            totalTimeString : "",
            coinAmount : 0,
            coinAmountUSD : 0,
            makerFeeAmount : 0,
            takerFeeAmount : 0,
            sellTarget : 0,
            boughtAt : 0,
            soldAt : 0,
            profitRaw : 0,
            profitPercent : "",
            longTerm : true,
            tradeFinalized : false,
            market : `${market}`
        });
    }
   
}


exportFunction.longTermHold = async(investmentID, investedData, closingPrice)=>{
    currentInvestment = await TransactionData.findOne({ _id : investmentID });
    timeDifference = Date.now() - currentInvestment.timeStartWaiting;
    await TransactionData.updateOne(
        { _id : currentInvestment._id },
        {
            timeEndWaiting : Date.now(),
            totalTime : (Date.now() - currentInvestment.timeStartWaiting),
            totalTimeString : `${TimeMath.msToDayMonthMin(timeDifference)}`,
            coinAmount : CoinMath.usdToCoin(investedData.investmentAmount, closingPrice),
            coinAmountUSD : investedData.investmentAmount,
            makerFeeAmount : investedData.investmentMakerFee,
            sellTarget : 1000000000000000000,
            boughtAt : Market.purchaseOffset(closingPrice),
            tradeFinalized : true
        }
    );
}


exportFunction.startInvestment = async(currentTradeID, investedData, closingPrice, sellTarget)=>{
    timeMS = Date.now();
    timeDifference = timeMS - currentTrade.timeStartWaiting;
    currentTrade = await TransactionData.findOne({ _id : currentTradeID });
    await TransactionData.updateOne(
        { _id : currentTradeID },
        {
            "timeEndWaiting" : Date.now(),
            "totalTimeWaiting" : timeDifference,
            "timeWaitingString" : TimeMath.msToDayMonthMin(timeDifference),
            "tradeDurationStart" : timeMS,
            "tradeDurationStartString" : new Date(timeMS),
            "coinAmount" : CoinMath.usdToCoin(investedData.investmentAmount, closingPrice),
            "coinAmountUSD" : investedData.investmentAmount,
            "makerFeeAmount" : investedData.investmentMakerFee,
            "sellTarget" : sellTarget,
            "boughtAt" : Market.purchaseOffset(closingPrice),
            "invested" : true
        }
    )
}


exportFunction.sellInvestment = async (currentTradeID, currentPrice)=>{
    let timeMS = Date.now();
    currnetTrade = await TransactionData.findOne({_id : currentTradeID});
    takerFee = CoinMath.takerFeeAmount(currentPrice);
    profitPercent = Number(CoinMath.delta((currentPrice - takerFee), currentTrade.boughtAt));
    if(profitPercent < 0){
        profitRaw = currentTrade.coinAmountUSD * profitPercent * -1;
    }
    else{
        profitRaw = currentTrade.coinAmountUSD * profitPercent;
    }
    totalTime = timeMS - currentTrade.tradeDurationStart;
    await TransactionData.updateOne(
        { _id : currentTradeID },
        {
            "tradeDurationEnd" : timeMS,
            "tradeDurationEndString" : `${new Date(timeMS)}`,
            "totalTime" : `${totalTime}`,
            "totalTimeString" : TimeMath.msToDayMonthMin(totalTime),
            "takerFeeAmount" : CoinMath.takerFeeAmount(currentPrice),
            "soldAt" : currentPrice,
            "profitRaw" : profitRaw,
            "profitPercent" : `${profitPercent}%`,
            "tradeFinalized" : true,
            "invested" : false
        }
    );
}




