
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
sellTarget = null;
currentTradeID = null;
market = null; 
invested = null;
boughtAt = null;
const cutLosses = false;


exportFunction.initController = (currentMarket)=>{
    market = currentMarket;
    TransactionDB.loadCurrentTrade(market)
    .then((currentInvestment)=>{
        if(currentInvestment !== null){
            invested = currentInvestment.invested;
            boughtAt = currentInvestment.boughtAt;
            currentTradeID = currentInvestment._id;
            buyTarget = currentInvestment.buyTarget;
            sellTarget = currentInvestment.sellTarget;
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
            TransactionDB.startTransaction(market)
            .then(()=>{
                TransactionDB.loadCurrentTrade(market)
                .then((currentInvestment)=>{
                    currentTradeID = currentInvestment._id;
                    invested = currentInvestment.invested;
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


function buyingTargetTracker(closingPrice, deltasOverTime, candleData){
    if(invested === false){
        sellTarget = null;
        lowPrices = Market.findOneDayLowPrice(candleData);
        currentDelta = Number(CoinMath.delta(closingPrice, lowPrices.fiveMinLow));
        buyTarget = Market.setSTBuyTarget(
            lowPrices.oneDayLow,
            lowPrices.oneHourLow,
            closingPrice, 
            deltasOverTime,
            currentDelta
        );
    }
    else if(invested === true){
        buyTarget = null;
        highPrices = Market.findOneDayHighPrice(candleData);
        // cutLosses = Market.cutLoses(boughtAt, closingPrice);
        if(cutLosses === true){
            sellTarget = closingPrice;
        }
        
    }
}


async function checkModel(closingPrice){
    if(invested === false){
        if(buyTarget !== null){
            if(buyTarget >= closingPrice){
                AccountDB.getAccountData()
                .then((accountData) => {
                    investedData = Market.findInvestmentAmount(accountData.outOfMarketUSD, false);
                    sellTarget = Market.setSellTarget(closingPrice);
                    TransactionDB.startInvestment(currentTradeID, investedData, closingPrice, sellTarget)
                    .then(() => {
                        console.log(`\tMarket bought in ${market}`);
                        AccountDB.boughtActiveTrade(accountData, investedData.investmentAmount);
                    });
                });
                boughtAt = closingPrice;
                invested = true;
            } 
            else if(buyTarget < closingPrice){
                console.log(`\n\t${market}\n\tBuying target: ${buyTarget}\n\tCurrent Price: ${closingPrice}\n\tCurrent Spread: ${CoinMath.delta(buyTarget, closingPrice)}`);
            }
        }
    }
    else if(invested === true){
        if(sellTarget !== null){
            if(sellTarget <= closingPrice){
                TransactionDB.sellInvestment(currentTradeID, sellTarget);
                AccountDB.updateSoldTrade(sellTarget);
                console.log(`\tMarket sold in ${market} id: ${currentTradeID}`);
                TransactionDB.startTransaction(market)
                .then(()=>{
                    TransactionDB.loadCurrentTrade(market)
                    .then((currentInvestment)=>{
                        currentTradeID = currentInvestment._id;
                        invested = false;
                        boughtAt = null;
                    });
                });
            } 
            else if(sellTarget > closingPrice){
                console.log(`
                    ${market}
                    Sell target: ${sellTarget}
                    Current Price: ${closingPrice}
                    Current Spread: ${CoinMath.delta(closingPrice, sellTarget)}
                `);
            }
        }
    }
} 



