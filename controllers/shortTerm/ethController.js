const exportFunction = module.exports = {};
const Market = require("../../models/market");
const CoinMath = require("../../models/coinMath");
const CoinMarketWS = require("../../models/webSockets/coinMarketWS");
const ChildProcess = require("child_process");


//Database Functions
CandleDB = require("../../models/db/candleDB");
AccountDB = require("../../models/db/accountDB");
TransactionDB = require("../../models/db/transactionDB");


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
            buyingTargetTracker(market);
            coinMarketWSThread = ChildProcess.fork("./models/webSockets/coinMarketWS.js");
            coinMarketWSThread.send({ market : `${market}` });
            coinMarketWSThread.on("message", (coinData)=>{
                checkModel(coinData);
            });
        }
        else{
            TransactionDB.startLongTermTransaction(market)
            .then(()=>{
                TransactionDB.loadLongTerm(market)
                .then((currentInvestment)=>{
                    currentInvestmentID = currentInvestment._id;
                    buyingTargetTracker(market);
                    coinMarketWSThread = ChildProcess.fork("./models/webSockets/coinMarketWS.js");
                    coinMarketWSThread.send({ market : `${market}` });
                    coinMarketWSThread.on("message", (coinData)=>{
                        checkModel(coinData);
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



function checkModel(coinData){
    feedPrice = Number(coinData.price);
    if(buyTarget >= feedPrice){
        AccountDB.getAccountData()
        .then(async(accountData)=>{
            investedData = await Market.findInvestmentAmount(accountData.outOfMarketUSD);
            TransactionDB.longTermHold(currentInvestmentID, investedData, buyTarget);
            AccountDB.updateLongTermHold(accountData, investedData.investedBase);
            transactionID = await TransactionDB.startLongTermTransaction(market);
        });
    } 
    else if(buyTarget < feedPrice){
        console.log(`
            ${market}
            Buying target: ${buyTarget}
            Current Price: ${feedPrice}
            Current Spread: ${CoinMath.delta(buyTarget, feedPrice)}
        `);
    }
}    




