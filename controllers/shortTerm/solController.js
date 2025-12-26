const exportFunction = module.exports = {};
const Market = require("../../models/market");
const CoinMath = require("../../models/coinMath");
const ChildProcess = require("child_process");

//Database Functions
CandleDB = require("../../models/db/candleDB");
AccountDB = require("../../models/db/accountDB");
TransactionDB = require("../../models/db/transactionDB");


//Global Vars
buyTarget = null;
sellTarget = null;
currentTradeID = null;
market = null; 
invested = null;
boughtAt = null;
feedPrice = null;

exportFunction.initController = (currentMarket)=>{
    market = currentMarket;
    TransactionDB.loadCurrentTrade(market)
    .then((currentInvestment)=>{
        if(currentInvestment !== null){
            invested = true;
            boughtAt = currentInvestment.boughtAt;
            currentTradeID = currentInvestment._id;
            buyTarget = currentInvestment.buyTarget;
            buyingTargetTracker(market);
            coinMarketWSThread = ChildProcess.fork("./models/webSockets/coinMarketWS.js");
            coinMarketWSThread.send({ market : `${market}` });
            coinMarketWSThread.on("message", (coinData)=>{
                checkModel(coinData);
            });
        }
        else{
            TransactionDB.startTransaction(market)
            .then(()=>{
                TransactionDB.loadCurrentTrade(market)
                .then((currentInvestment)=>{
                    currentTradeID = currentInvestment._id;
                    invested = false;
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

        if(invested === false){
            sellTarget = null;
            lowPrices = Market.findLowPrice(candleData);
            //Market.showLowPrices(lowPrices);

            buyTarget = Market.setBuyTarget(
                lowPrices.threeDayLow,
                lowPrices.oneDayLow,
                lowPrices.oneHourLow,
                lowPrices.oneMinLow, 
                deltas,
                market
            );

        }
        else if(invested === true){
            buyTarget = null;
            highPrices = Market.findHighPrice(candleData);
            //Market.showHighPrices(highPrices);

            cutLosses = Market.cutLoses(boughtAt, feedPrice);
            if(cutLosses === false){
                sellTarget = Market.setSellTarget(feedPrice);
            }
            else if(cutLosses === true){
                sellTarget = feedPrice;
            }
            
        }
    }, 1000);
}



function checkModel(coinData){
    feedPrice = Number(coinData.price);
    if(invested === false){
        if(buyTarget >= feedPrice){
            AccountDB.getAccountData()
            .then((accountData) => {
                investedData = Market.findInvestmentAmount(accountData.outOfMarketUSD, false);
                sellTarget = Market.setSellTarget(feedPrice);
                TransactionDB.startInvestment(currentTradeID, investedData, feedPrice, sellTarget)
                .then(() => {
                    AccountDB.boughtActiveTrade(accountData, investedData.investmentBase);
                });
            });
            boughtAt = feedPrice;
            invested = true;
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
    else if(invested === true){
        if(sellTarget <= feedPrice){
            AccountDB.updateSoldTrade(sellTarget);
            boughtAt = null;
            invested = false;
        } 
        else if(sellTarget < feedPrice){
            console.log(`
                ${market}
                Sell target: ${sellTarget}
                Current Price: ${feedPrice}
                Current Spread: ${CoinMath.delta(sellTarget, feedPrice)}
            `);
        }
    }
} 



