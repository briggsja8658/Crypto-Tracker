const exportFunction = module.exports = {};
const Market = require("../models/market");
const CoinMath = require("../models/coinMath");
const ChildProcess = require("child_process");


//Database Functions
const CandleDB = require("../models/db/candleDB");
const AccountDB = require("../models/db/accountDB");
const TransactionDB = require("../models/db/transactionDB");


//Global Vars
buyTarget = null;
currentInvestmentID = null;
market = null; 


exportFunction.initController = (currentMarket)=>{
    market = currentMarket;
    TransactionDB.loadLongTerm(market)
    .then((currentInvestment)=>{
        if(currentInvestment !== null){
            currentInvestmentID = currentInvestment._id;
            buyTarget = currentInvestment.buyTarget;
            coinCandleWSThread = ChildProcess.fork("./models/webSockets/coinCandleWS.js");
            coinCandleWSThread.send({ market : `${market}` });
            coinCandleWSThread.on("message", async(coinData)=>{
                await CandleDB.saveCandleData(coinData);
                candleData = await CandleDB.getOneDay(market); //Get Three Day's worth of data
                deltasOverTime = Market.getOneDayDeltas(candleData); //Get trends in the market
                buyingTargetTracker(Number(coinData.changes[0][4]), deltasOverTime, candleData);
                checkModel(Number(coinData.changes[0][4]));
            });
        }
        else{
            TransactionDB.startLongTermTransaction(market)
            .then(()=>{
                TransactionDB.loadLongTerm(market)
                .then((currentInvestment)=>{
                    currentInvestmentID = currentInvestment._id;
                    coinCandleWSThread = ChildProcess.fork("./models/webSockets/coinCandleWS.js");
                    coinCandleWSThread.send({ market : `${market}` });
                    coinCandleWSThread.on("message", async(coinData)=>{
                        await CandleDB.saveCandleData(coinData);
                        candleData = await CandleDB.getOneDay(market); //Get Three Day's worth of data
                        deltasOverTime = Market.getOneDayDeltas(candleData); //Get trends in the market
                        buyingTargetTracker(Number(coinData.changes[0][4]), deltasOverTime, candleData);
                        checkModel(Number(coinData.changes[0][4]));
                    });
                }); //End of loadCurrentTrade
            }); //End of startTransaction
        }
    });
}




async function buyingTargetTracker(){
    setInterval(async()=>{
        candleData = await CandleDB.getThreeDay(market); //Get Three Day's worth of data
        deltas = Market.getDeltas(candleData); //Get trends in the market
        //Market.showDeltas(deltas)
        
        lowPrices = Market.findLowPrice(candleData);
        //Market.showLowPrices(lowPrices);
    
        buyTarget = Market.setLongTermBuyTarget(
            lowPrices.threeDayLow,
            lowPrices.oneDayLow,
            lowPrices.oneHourLow,
            lowPrices.oneMinLow, 
            deltas,
            market
        );
    }, 1000);
}



function checkModel(closingPrice){
    if(buyTarget >= closingPrice){
        AccountDB.getAccountData()
        .then(async(accountData)=>{
            investedData = await Market.findInvestmentAmount(accountData.outOfMarketUSD, true);
            await TransactionDB.longTermHold(currentInvestmentID, investedData, buyTarget);
            await AccountDB.updateLongTermHold(accountData, investedData.investmentAmount);
            transactionID = await TransactionDB.startLongTermTransaction(market);
        });
    } 
    else if(buyTarget < closingPrice){
        console.log(`\n${market}\nBuying target: ${buyTarget}\nCurrent Price: ${closingPrice}\nCurrent Spread: ${CoinMath.delta(closingPrice, buyTarget)}`);
    }
}    




