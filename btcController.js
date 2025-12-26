
const exportFunction = module.exports = {};
const { fork } = require("child_process");
const Market = require("../models/market");
const CoinMath = require("../models/coinMath");

//Database Functions
CandleDB = require("../models/db/candleDB");
AccountDB = require("../models/db/accountDB");
TransactionDB = require("../models/db/transactionDB");

exportFunction.track = ()=>{

    let currentInvestmentID = null;
    let buyTarget = null;
     
    TransactionDB.loadCurrentTrade("BTCUSD")
    .then((currentInvestment)=>{
        if(currentInvestment !== null){
            currentInvestmentID = currentInvestment._id;
            buyTarget = currentInvestment.buyTarget;
        }

        setInterval(()=>{ //60 second interval
            CandleDB.getThreeDay("BTCUSD")
            .then((candleData)=>{ //Get Three Day's worth of data
                deltas = Market.getDeltas(candleData); //Get trends in the market
                //Market.showDeltas(deltas)
                
                lowPrices = Market.findLowPrice(candleData);
                //Market.showLowPrices(lowPrices);
            
                if(buyTarget !== null){
                    buyTarget = Market.setBuyTarget(
                        lowPrices.threeDayLow,
                        lowPrices.oneDayLow,
                        lowPrices.oneHourLow,
                        lowPrices.oneMinLow, 
                        deltas,
                        market
                    );
                    if(buyTarget > lowPrices.oneMinLow){
                        AccountDB.getAccountData()
                        .then((accountData)=>{
                            investedData = Market.findInvestmentAmount(accountData.accountBalance);
                            TransactionDB.longTermHold(
                                currentInvestmentID, 
                                investedData, 
                                lowPrices.oneMinLow,
                                sellTarget
                            )
                            .then(()=>{
                                AccountDB.updateLongTermHold(accountData, investedData.investedBase);
                            });
                        })
                    } 
                    else if(buyTarget < lowPrices.oneMinLow){
                        console.log(`
                            BTC
                            Buying target: ${buyTarget}
                            Current Price: ${lowPrices.oneMinLow}
                            Current Spread: ${CoinMath.delta(buyTarget, lowPrices.oneMinLow)}
                        `);
                    }
                }
                else if(buyTarget === null){ //If there is no open transaction document
                    buyTarget = Market.setBuyTarget(
                        lowPrices.threeDayLow, 
                        lowPrices.oneDayLow, 
                        lowPrices.oneHourLow, 
                        lowPrices.oneMinLow,
                        deltas,
                        market
                    );
                    TransactionDB.startLongTermTransaction("BTCUSD")
                    .then(()=>{
                        TransactionDB.loadCurrentTrade("BTCUSD")
                        .then((currentInvestment)=>{
                            currentInvestmentID = currentInvestment._id;
                            buyTarget = currentInvestment.buyTarget;
                        }); //End of loadCurrentTrade
                    }); //End of startTransaction
                } //End of if statement
            }); //End of candleThreeDay
        }, 5000); //End of interval
    }); //End of loadCurrentTrade
}




