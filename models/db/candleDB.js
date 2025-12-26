

const CandleData = require("../schemas/candleDataSchema");
const Hash = require("../hash");
const CoinMath = require("../coinMath");
const TimeMath = require("../timeMath");
const Performance = require("perf_hooks").performance;
const CSVParse = require("csv-parse");
const FS = require("fs");
const HTTPS = require("https");
const exportFunction = module.exports = {};


exportFunction.saveCandleData = async(coinData)=>{
    try{
        timeMS = coinData.changes[0][0];
        lowPrice = coinData.changes[0][3];
        highPrice = coinData.changes[0][4];
        openingPrice = coinData.changes[0][1],
        closingPrice = coinData.changes[0][4],
        await CandleData.create({
            _id : await Hash.createDocID(),
            timeMS : timeMS,
            timeString : new Date(timeMS),
            openingPrice : openingPrice,
            closingPrice : closingPrice,
            highPrice : highPrice,
            lowPrice : lowPrice,
            tradingVolume : coinData.changes[0][5],
            averageDelta : CoinMath.delta(openingPrice, closingPrice),
            maxDelta : CoinMath.maxPriceChange(lowPrice, highPrice),
            marketType : coinData.symbol,
            sanitized : true
        });
    }
    catch(error){
        console.log(`There was an error creating candle data\n${error}`);
    }
}


exportFunction.getOneDay = async(market)=>{
    //95,040,000 is 1 day in milSecs plus a buffer
    bigCandleData = await CandleData.find({ 
        "timeMS": { 
            $lte: Date.now(), 
            $gte: (Date.now() - 86400000)
        },
        "marketType" : market
    });

    x = 0;
    candleData = [];
    while(x < bigCandleData.length){
        candleData.push(bigCandleData[x]);
        x+=15;
    }
    return candleData;
}


exportFunction.getThreeDay = async(market)=>{
    //259,200,000 is 3 days in milSecs
    // candleData = await CandleData.find({ 
    //     "timeMS": { 
    //         $lte: Date.now(), 
    //         $gte: (Date.now() - 259200000)
    //     },
    //     "marketType" : market
    // });
    candleData = await CandleData.find({ 
        "timeMS": { 
            $lte: Date.now(), 
            $gte: (Date.now() - 6000000000)
        },
        "marketType" : market
    });

    return candleData;
}


exportFunction.getAllMarketThreeDay = async()=>{
    candleData = [];
    var markets = [
        "BTCUSD", "ETHUSD", "KNCUSD",
        "BCHUSD", "ZECUSD", "SOLUSD",
        "NMRUSD", "MPLUSD", "LTCUSD",
        "PAXGUSD", "RAREUSD", "LINKUSD"
    ];
    let x = 0;
    while(x < markets.length){
        temp = await CandleData.find({ 
            "timeMS": { 
                $lte: Date.now(), 
                $gte: (Date.now() - 600000000)
            },
            "marketType" : markets[x]
        });
        candleData.push(temp);
        x++;
    }
    
    return candleData;
}


exportFunction.getLastPrice = async(market)=>{
    lastEntry = await CandleData.find({ "marketType" : market }).sort({ timeMS: -1 }).limit(1); //The database is index at -1 with timeMS meaning that the first doucment that is found will be the latest one.
    return lastEntry[0].closingPrice;
}


exportFunction.sanitizeTime = async()=>{
    candleData = await CandleData.find({ "timeMS" : { $lte : 1530093600 } }); //This number comes from the csv file where the time changed from ms to unix
    let i = 0;
    while(i < candleData.length){
        newTimeMS = TimeMath.sanitizeTimeMS(candleData[i].timeMS);
        await CandleData.updateOne(
            {
                _id: candleData[i]._id
            },
            {
                timeMS : newTimeMS,
                timeString : new Date(newTimeMS),
                sanitized: true
            }
        );
        console.log(`Sanitation of ${candleData[i]._id} time converted from ${candleData[i].timeMS} to ${newTimeMS}`);
        i++;
    }
    console.log(`DB Sanitized`);
}


exportFunction.uploadCSV = (market, csvDelimitation)=>{
    let candleData = [];
    FS.createReadStream(`csvData/Gemini_${market}_1h.csv`)
    .pipe(
        CSVParse.parse({ delimiter: `${csvDelimitation}`, from_line: 3 })
    )
    .on("data", (currentOneMinCandleData)=> {
        candleData.push(currentOneMinCandleData);
    })
    .on("end", ()=>{
        fillDB(candleData, market);
    });

}


exportFunction.getLastEntry = async()=>{
    candleData = await CandleData.find({ 
        "timeMS": { 
            $lte: Date.now(), 
            $gte: (Date.now() - 60000)
        }
    });

    return candleData;
}


async function fillDB(candleData, market){
    for(let i = 0; i < candleData.length; i++){
        timeMS = Number(candleData[i][0]);
        document = await CandleData.findOne({"timeMS" : timeMS});
        if(document === null){
            await CandleData.create({
                _id : await Hash.createDocID(),
                timeMS : timeMS,
                timeString : new Date(timeMS),
                openingPrice : candleData[i][3],
                closingPrice : candleData[i][6],
                highPrice : candleData[i][4],
                lowPrice : candleData[i][5],
                tradingVolume : candleData[i][8],
                averageDelta : CoinMath.delta(candleData[i][3], candleData[i][6]),
                maxDelta : CoinMath.maxPriceChange(candleData[i][5], candleData[i][4]),
                marketType : market,
                sanitized : true
            });
            console.log(`Inserted ${market} with timestamp ${new Date(timeMS)}`);
        }
    }
}