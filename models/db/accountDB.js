

const AccountData = require("../schemas/accountSchema");
const Hash = require("../hash");
const CoinMath = require("../coinMath");
const Performance = require("perf_hooks").performance;
const exportFunction = module.exports = {};


exportFunction.setAccount = async()=>{
    account = await AccountData.find({});
    if(account.length === 0){
        docID = await Hash.createDocID();
        AccountData.create({
            "_id" : docID,
            "timeUpdated" : "",
            "inMarketUSD" : 0,
            "outOfMarketUSD" : 500,
            "activeTradingUSD" : 0,
            "accountBalance" : 500
        })
    }
}

exportFunction.getAccountData = async()=>{
    accountData = await AccountData.findOne({});
    return accountData;
}


exportFunction.boughtActiveTrade = async(accountData, investedAmount)=>{
    await AccountData.updateOne(
        { _id: `${accountData._id}`},  // filter object
        { $set: { // update object
            "outOfMarketUSD" : (accountData.outOfMarketUSD - investedAmount),
            "inMarketUSD" : (accountData.inMarketUSD + investedAmount),
            "activeTradingUSD" : (accountData.activeTradingUSD + investedAmount)
        }}  
    );
}


exportFunction.updateLongTermHold = async(accountData, investedAmount)=>{
    await AccountData.updateOne(
        { _id: `${accountData._id}`},  // filter object
        { $set: { // update object
            "outOfMarketUSD" : (accountData.outOfMarketUSD - investedAmount),
            "inMarketUSD" : (accountData.inMarketUSD + investedAmount)
        }}  
    );
}


exportFunction.updateSoldTrade = async(sellAmount)=>{
    accountData = await AccountData.findOne({});
    await AccountData.updateOne(
        { _id: `${accountData._id}`},  // filter object
        { $set: { // update object
            "outOfMarketUSD" : (accountData.outOfMarketUSD + sellAmount),
            "accountBalance" : (accountData.accountBalance + sellAmount),
            "inMarketUSD" : (accountData.inMarketUSD - sellAmount),
            "activeTradingUSD" : (accountData.activeTradingUSD - sellAmount)
        }}  
    );
}

