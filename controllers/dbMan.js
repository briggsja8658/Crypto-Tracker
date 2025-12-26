const exportFunction = module.exports = {};
const CandleDB = require("../models/db/candleDB");
const CandleData = require("../models/schemas/candleDataSchema");
const Hash = require("../models/hash");
const CoinMath = require("../models/coinMath");


exportFunction.maintenance = ()=>{
    CandleDB.sanitizeTime();
}

exportFunction.uploadHistoricalCSV = ()=>{
    CandleDB.uploadCSV("BTCUSD",",");
    CandleDB.uploadCSV("ETHUSD",",");
    CandleDB.uploadCSV("BCHUSD",",");
    CandleDB.uploadCSV("KNCUSD",",");
    CandleDB.uploadCSV("LINKUSD",",");
    CandleDB.uploadCSV("LTCUSD",",");
    CandleDB.uploadCSV("MPLUSD",",");
    CandleDB.uploadCSV("NMRUSD",",");
    CandleDB.uploadCSV("PAXGUSD",",");
    CandleDB.uploadCSV("RAREUSD",",");
    CandleDB.uploadCSV("SOLUSD",",");
    CandleDB.uploadCSV("ZECUSD",",");
}


exportFunction.getMissingData = async()=>{
    markets = [
        "BTCUSD", "KNCUSD", "BCHUSD",
        "ZECUSD", "PAXGUSD", "RAREUSD",
        "SOLUSD", "NMRUSD", "LINKUSD",
        "MPLUSD", "LTCUSD", "ETHUSD"
    ]

    for(let i = 0; i < markets.length; i++){
        oneDayData = await fetch(`https://api.gemini.com/v2/candles/${markets[i]}/1m`, {
            method : "get",
            mode : "cors"
        });
        oneDayData = await oneDayData.json();
        for(x = 0; x < oneDayData.length; x++ ){
            timeMS = oneDayData[x][0];
            candle = await CandleData.findOne({"timeMS" : timeMS, "marketType" : markets[i]});
            if(candle === null){
                console.log(`Time added : ${new Date(timeMS)} for ${markets[i]}`);
                await CandleData.create({
                    _id : await Hash.createDocID(),
                    timeMS : timeMS,
                    timeString : new Date(timeMS),
                    openingPrice : oneDayData[x][1],
                    closingPrice : oneDayData[x][4],
                    highPrice : oneDayData[x][4],
                    lowPrice : oneDayData[x][3],
                    tradingVolume : oneDayData[x][5],
                    averageDelta : CoinMath.delta(oneDayData[x][1], oneDayData[x][4]),
                    maxDelta : CoinMath.maxPriceChange(oneDayData[x][3], oneDayData[x][4]),
                    marketType : markets[i],
                    sanitized : true
                });
            }
        }
    }
}