
const exportFunction = module.exports = {};
const { fork } = require("child_process");
const Market = require("../models/market");
const CoinMath = require("../models/coinMath");

//Database Functions
CandleDB = require("../models/db/candleDB");
AccountDB = require("../models/db/accountDB");
TransactionDB = require("../models/db/transactionDB");

exportFunction.track = (accountID)=>{

    let currentTradeID = null;
    let boughtAt = null;
    let sellTarget = null;
    let buyTarget = null;
     
    TransactionDB.loadCurrentTrade("BTCUSD")
    .then((currentTrade)=>{
        if(currentTrade !== null){
            currentTradeID = currentTrade._id;
            boughtAt = currentTrade.boughtAt;
            sellTarget = currentTrade.sellTarget;
            buyTarget = currentTrade.buyTarget;
            if(boughtAt === 0){
                invested = false;
            }
            else if(boughtAt > 0){
                invested = true;
            }
        }
        else{
            invested = null;
        }

        setInterval(()=>{ //60 second interval
            CandleDB.getThreeDay("BTCUSD")
            .then((candleData)=>{ //Get Three Day's worth of data
                deltas = Market.getDeltas(candleData); //Get trends in the market
                //Market.showDeltas(deltas)
                
                lowPrices = Market.findLowPrice(candleData);
                //Market.showLowPrices(lowPrices);
            
                highPrices = Market.findHighPrice(candleData);
                //Market.showHighPrices(highPrices);
            
                if(invested === true){ //If there is money in the btc market 
                    CandleDB.getLastPrice("BTCUSD")
                    .then((closingPrice)=>{
                        cutLosses = Market.cutLoses(sellTarget, closingPrice);
                        if(sellTarget <= closingPrice){ //Sell
                            TransactionDB.sellInvestment(currentTradeID, closingPrice);
                            invested = false;
                        }
                        else if(cutLosses === true){ //Sell at market value and take the loss
                            TransactionDB.sellInvestment(currentTradeID, closingPrice);
                            invested = false;
                        }
                        else{
                            console.log(`
                                Selling target: ${sellTarget}
                                Current Price: ${candleData.closingPrice}
                                Current Spread: ${CoinMath.delta(sellTarget, highPrices.oneMinHigh)}
                            `);
                        }
                    });
                }
                else if(invested === false){
                    buyTarget = Market.setBuyTarget(
                        lowPrices.threeDayLow,
                        lowPrices.oneDayLow,
                        lowPrices.oneHourLow,
                        lowPrices.oneMinLow, 
                        deltas
                    );
                    if(buyTarget > lowPrices.oneMinLow){
                        AccountDB.getAccountData()
                        .then((accountData)=>{
                            investedData = Market.findInvestmentAmount(accountData.accountBalance);
                            boughtAt = lowPrices.oneMinLow;
                            sellTarget = Market.setSellTarget(boughtAt, deltas); //track to see if sales target has been hit or decied to cut loses
                            TransactionDB.startInvestment(
                                currentTradeID, 
                                investedData, 
                                lowPrices.oneMinLow,
                                sellTarget
                            )
                            .then(()=>{
                                AccountDB.updateMarketAmounts(accountData, investedData.investedBase);
                            });
                        })
                        invested = true;
                    } 
                    else if(buyTarget < lowPrices.oneMinLow){
                        console.log(`
                            Buying target: ${buyTarget}
                            Current Price: ${lowPrices.oneMinLow}
                            Current Spread: ${CoinMath.delta(buyTarget, lowPrices.oneMinLow)}
                        `);
                    }
                }
                else if(invested === null){ //If there is no open transaction document
                    invested = false;
                    buyTarget = Market.setBuyTarget(
                        lowPrices.threeDayLow, 
                        lowPrices.oneDayLow, 
                        lowPrices.oneHourLow, 
                        lowPrices.oneMinLow,
                        deltas 
                    );
                    TransactionDB.startTransaction("BTCUSD")
                    .then(()=>{
                        TransactionDB.loadCurrentTrade("BTCUSD")
                        .then((currentTrade)=>{
                            currentTradeID = currentTrade._id;
                            boughtAt = currentTrade.boughtAt;
                            timeBought = currentTrade.timeDurationStart;
                            sellTarget = currentTrade.sellTarget;
                            buyTarget = currentTrade.buyTarget;
                        }); //End of loadCurrentTrade
                    });//End of startTransaction
                }//End of if statement
            }); //End of candleThreeDay
        }, 5000);//End of interval
    });//End of loadCurrentTrade
}
