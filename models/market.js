const { takerFeeAmount } = require('./coinMath');
require('dotenv').config();
const ChildProcess = require("child_process");
const exportFunction = module.exports = {};

//Set market variables
const makerFee = Number(process.env.makerFee);
const takerFee = Number(process.env.takerFee);
const sellBase = Number(process.env.sellBase);
const buySellOffset = Number(process.env.buySellOffset);
const cutLoses = Number(process.env.cutLoses);
const investRate = Number(process.env.investRate);
const tradeRate = Number(process.env.tradeRate);

const CoinMath = require("./coinMath");


exportFunction.getDeltas = (candleData)=>{
    lastEntry = candleData.length - 1;
    
    fiveMinPriceDelta = CoinMath.delta(
        candleData[lastEntry - 5].closingPrice,
        candleData[lastEntry].closingPrice, 
    ); //5 Min Price Delta
    fifteenMinPriceDelta = CoinMath.delta(
        candleData[lastEntry - 15].closingPrice, 
        candleData[lastEntry].closingPrice 
    ); //15 Min Price Delta
    oneHourPriceDelta = CoinMath.delta(
        candleData[lastEntry - 60].closingPrice, 
        candleData[lastEntry].closingPrice 
    ); //1 Hour Price Delta
    sixHourPriceDelta = CoinMath.delta(
        candleData[lastEntry - 360].closingPrice, 
        candleData[lastEntry].closingPrice
    ); //6 Hour Price Delta
    oneDayPriceDelta = CoinMath.delta(
        candleData[lastEntry - 1440].closingPrice,
        candleData[lastEntry].closingPrice
    ); //24 Hour Price Delta
    threeDayPriceDelta = CoinMath.delta(
        candleData[lastEntry - 4320].closingPrice, 
        candleData[lastEntry].closingPrice
    ); //3 day Price Delta
    
    fiveMinVolDelta = CoinMath.delta(
        candleData[lastEntry].tradingVolume, 
        candleData[lastEntry - 5].tradingVolume
    ); //5 Min Volume Delta
    fifteenMinVolDelta = CoinMath.delta(
        candleData[lastEntry].tradingVolume, 
        candleData[lastEntry - 15].tradingVolume 
    ); //15 Min Volume Delta
    oneHourVolDelta = CoinMath.delta(
        candleData[lastEntry].tradingVolume, 
        candleData[lastEntry - 60].tradingVolume 
    ); //1 Hour Volume Delta
    sixHourVolDelta = CoinMath.delta(
        candleData[lastEntry].tradingVolume, 
        candleData[lastEntry - 360].tradingVolume 
    ); //6 Hour Volume Delta
    oneDayVolDelta = CoinMath.delta(
        candleData[lastEntry].tradingVolume, 
        candleData[lastEntry - 1440].tradingVolume 
    ); //24 Hour Volume Delta
    threeDayVolDelta = CoinMath.delta(
        candleData[lastEntry].tradingVolume, 
        candleData[lastEntry - 4320].tradingVolume 
    ); //3 day Volume Delta

    return {
        fiveMinPriceDelta, fiveMinVolDelta,
        fifteenMinPriceDelta, fifteenMinVolDelta,
        oneHourPriceDelta, oneHourVolDelta,
        sixHourPriceDelta, sixHourVolDelta,
        oneDayPriceDelta, oneDayVolDelta,
        threeDayPriceDelta, threeDayVolDelta
    }
}


exportFunction.findAllDeltas = (candleData)=>{
    trends = [];
    let currentCandles = candleData;
    let x =0;
    while(x < currentCandles.length){
        lastEntry = currentCandles[x].length - 1;
        let currentData = currentCandles[x];
        fiveMinPriceDelta = CoinMath.averageDelta(
            currentData,
            (lastEntry - 5),
            lastEntry
        ); //5 Min Price Delta
        fifteenMinPriceDelta = CoinMath.averageDelta(
            currentData,
            (lastEntry - 15),
            lastEntry
        ); //15 Min Price Delta
        oneHourPriceDelta = CoinMath.averageDelta(
            currentData,
            (lastEntry - 60),
            lastEntry
        ); //1 Hour Price Delta
        sixHourPriceDelta = CoinMath.averageDelta(
            currentData,
            (lastEntry - 360),
            lastEntry
        ); //6 Hour Price Delta
        oneDayPriceDelta = CoinMath.averageDelta(
            currentData,
            (lastEntry - 1440),
            lastEntry
        ); //24 Hour Price Delta
        threeDayPriceDelta = CoinMath.averageDelta(
            currentData,
            (lastEntry - 4320),
            lastEntry
        ); //3 day Price Delta
        


        fiveMinVolDelta = CoinMath.averageVol(
            currentData,
            (lastEntry - 5),
            lastEntry
        ); //5 Min Trading Volume
        fifteenMinVolDelta = CoinMath.averageVol(
            currentData,
            (lastEntry - 15),
            lastEntry
        ); //15 Min Trading Volume
        oneHourVolDelta = CoinMath.averageVol(
            currentData,
            (lastEntry - 60),
            lastEntry
        ); //1 Hour Trading Volume
        sixHourVolDelta = CoinMath.averageVol(
            currentData,
            (lastEntry - 360),
            lastEntry
        ); //6 Hour Trading Volume
        oneDayVolDelta = CoinMath.averageVol(
            currentData,
            (lastEntry - 1440),
            lastEntry
        ); //24 Hour Trading Volume
        threeDayVolDelta = CoinMath.averageVol(
            currentData,
            (lastEntry - 4320),
            lastEntry
        ); //3 day Trading Volume

        
        temp = [];
        temp.push(fiveMinPriceDelta); 
        temp.push(fifteenMinPriceDelta); 
        temp.push(oneHourPriceDelta);
        temp.push(sixHourPriceDelta);
        temp.push(oneDayPriceDelta);
        temp.push(threeDayPriceDelta);
        
        temp.push(fiveMinVolDelta);
        temp.push(fifteenMinVolDelta);
        temp.push(sixHourVolDelta);
        temp.push(oneHourVolDelta);
        temp.push(oneDayVolDelta);
        temp.push(threeDayVolDelta);
        
        trends.push(temp);

        x++;
    }

    return trends;
}


exportFunction.getOneDayDeltas = (candleData)=>{
    lastEntry = candleData.length - 1;

    fiveMinPriceDelta = CoinMath.delta(
        candleData[lastEntry - 5].closingPrice,
        candleData[lastEntry].closingPrice 
    ); //5 Min Price Delta
    fifteenMinPriceDelta = CoinMath.delta(
        candleData[lastEntry - 15].closingPrice, 
        candleData[lastEntry].closingPrice 
    ); //15 Min Price Delta
    oneHourPriceDelta = CoinMath.delta(
        candleData[lastEntry - 60].closingPrice, 
        candleData[lastEntry].closingPrice,
    ); //1 Hour Price Delta
    sixHourPriceDelta = CoinMath.delta(
        candleData[lastEntry - 360].closingPrice, 
        candleData[lastEntry].closingPrice 
    ); //6 Hour Price Delta
    oneDayPriceDelta = CoinMath.delta(
        candleData[lastEntry - 1440].closingPrice, 
        candleData[lastEntry].closingPrice 
    ); //24 Hour Price Delta
    
    // fiveMinVolDelta = CoinMath.delta(
    //     candleData[lastEntry].tradingVolume, 
    //     candleData[lastEntry - 5].tradingVolume
    // ); //5 Min Volume Delta
    // fifteenMinVolDelta = CoinMath.delta(
    //     candleData[lastEntry].tradingVolume, 
    //     candleData[lastEntry - 15].tradingVolume 
    // ); //15 Min Volume Delta
    // oneHourVolDelta = CoinMath.delta(
    //     candleData[lastEntry].tradingVolume, 
    //     candleData[lastEntry - 60].tradingVolume 
    // ); //1 Hour Volume Delta
    // sixHourVolDelta = CoinMath.delta(
    //     candleData[lastEntry].tradingVolume, 
    //     candleData[lastEntry - 360].tradingVolume 
    // ); //6 Hour Volume Delta
    // oneDayVolDelta = CoinMath.delta(
    //     candleData[lastEntry].tradingVolume, 
    //     candleData[lastEntry - 1440].tradingVolume 
    // ); //24 Hour Volume Delta

    return {
        fiveMinPriceDelta, //fiveMinVolDelta,
        fifteenMinPriceDelta, //fifteenMinVolDelta,
        oneHourPriceDelta, //oneHourVolDelta,
        sixHourPriceDelta, //sixHourVolDelta,
        oneDayPriceDelta, //oneDayVolDelta
    }
}


exportFunction.findLowPrice = (threeDayData)=>{
    lastEntry = threeDayData.length - 1;

    oneMinLow = candleData[lastEntry].closingPrice;

    fiveMinLow = CoinMath.findLowPrice( //Low Price 5 Min
        candleData[lastEntry - 5].timeMS, 
        candleData[lastEntry].timeMS,
        threeDayData
    ); 
    fifteenMinLow = CoinMath.findLowPrice( //Low Price 15 Min
        candleData[lastEntry - 15].timeMS, 
        candleData[lastEntry].timeMS,
        threeDayData
    ); 
    oneHourLow = CoinMath.findLowPrice( //Low Price 1 Hour
        candleData[lastEntry - 60].timeMS, 
        candleData[lastEntry].timeMS,
        threeDayData
    ); 
    sixHourLow = CoinMath.findLowPrice( //Low Price 6 Hour
        candleData[lastEntry - 360].timeMS, 
        candleData[lastEntry].timeMS,
        threeDayData
    ); 
    oneDayLow = CoinMath.findLowPrice( //Low Price 24 Hour
        candleData[lastEntry - 1440].timeMS, 
        candleData[lastEntry].timeMS,
        threeDayData
    ); 
    threeDayLow = CoinMath.findLowPrice( //Low Price 3 Day
        candleData[lastEntry - 4320].timeMS, 
        candleData[lastEntry].timeMS,
        threeDayData
    ); 

    return {
        fiveMinLow, fifteenMinLow,
        oneHourLow, sixHourLow,
        oneDayLow, threeDayLow,
        oneMinLow
    }
}


exportFunction.findHighPrice = (threeDayData)=>{
    lastEntry = threeDayData.length - 1;

    oneMinHigh = candleData[lastEntry].highPrice;

    fiveMinHigh = CoinMath.findHighPrice( //High Price 5 Min
        candleData[lastEntry - 5].timeMS, 
        candleData[lastEntry].timeMS,
        threeDayData
    ); 
    fifteenMinHigh = CoinMath.findHighPrice( //High Price 15 Min
        candleData[lastEntry - 15].timeMS, 
        candleData[lastEntry].timeMS,
        threeDayData
    ); 
    oneHourHigh = CoinMath.findHighPrice( //High Price 1 Hour
        candleData[lastEntry - 60].timeMS, 
        candleData[lastEntry].timeMS,
        threeDayData
    ); 
    sixHourHigh = CoinMath.findHighPrice( //High Price 6 Hour
        candleData[lastEntry - 360].timeMS, 
        candleData[lastEntry].timeMS,
        threeDayData
    ); 
    oneDayHigh = CoinMath.findHighPrice( //High Price 24 Hour
        candleData[lastEntry - 1440].timeMS, 
        candleData[lastEntry].timeMS,
        threeDayData
    ); 
    threeDayHigh = CoinMath.findHighPrice( //High Price 3 Day
        candleData[lastEntry - 4320].timeMS, 
        candleData[lastEntry].timeMS,
        threeDayData
    ); 
    
    return {
        fiveMinHigh, fifteenMinHigh,
        oneHourHigh, sixHourHigh,
        oneDayHigh, threeDayHigh,
        oneMinHigh
    }

}


exportFunction.findOneDayLowPrice = (oneDayData)=>{
    lastEntry = oneDayData.length - 1;

    oneMinLow = candleData[lastEntry].closingPrice;

    fiveMinLow = CoinMath.findLowPrice( //Low Price 5 Min
        candleData[lastEntry - 5].timeMS, 
        candleData[lastEntry].timeMS,
        oneDayData
    ); 
    fifteenMinLow = CoinMath.findLowPrice( //Low Price 15 Min
        candleData[lastEntry - 15].timeMS, 
        candleData[lastEntry].timeMS,
        oneDayData
    ); 
    oneHourLow = CoinMath.findLowPrice( //Low Price 1 Hour
        candleData[lastEntry - 60].timeMS, 
        candleData[lastEntry].timeMS,
        oneDayData
    ); 
    sixHourLow = CoinMath.findLowPrice( //Low Price 6 Hour
        candleData[lastEntry - 360].timeMS, 
        candleData[lastEntry].timeMS,
        oneDayData
    ); 
    oneDayLow = CoinMath.findLowPrice( //Low Price 24 Hour
        candleData[lastEntry - 1440].timeMS, 
        candleData[lastEntry].timeMS,
        oneDayData
    ); 

    return {
        fiveMinLow, fifteenMinLow,
        oneHourLow, sixHourLow,
        oneDayLow, oneMinLow
    }
}


exportFunction.findOneDayHighPrice = (oneDayData)=>{
    lastEntry = oneDayData.length - 1;

    oneMinHigh = candleData[lastEntry].highPrice;

    fiveMinHigh = CoinMath.findHighPrice( //High Price 5 Min
        candleData[lastEntry - 5].timeMS, 
        candleData[lastEntry].timeMS,
        oneDayData
    ); 
    fifteenMinHigh = CoinMath.findHighPrice( //High Price 15 Min
        candleData[lastEntry - 15].timeMS, 
        candleData[lastEntry].timeMS,
        oneDayData
    ); 
    oneHourHigh = CoinMath.findHighPrice( //High Price 1 Hour
        candleData[lastEntry - 60].timeMS, 
        candleData[lastEntry].timeMS,
        oneDayData
    ); 
    sixHourHigh = CoinMath.findHighPrice( //High Price 6 Hour
        candleData[lastEntry - 360].timeMS, 
        candleData[lastEntry].timeMS,
        oneDayData
    ); 
    oneDayHigh = CoinMath.findHighPrice( //High Price 24 Hour
        candleData[lastEntry - 1440].timeMS, 
        candleData[lastEntry].timeMS,
        oneDayData
    ); 
    
    return {
        fiveMinHigh, fifteenMinHigh,
        oneHourHigh, sixHourHigh,
        oneDayHigh, oneMinHigh
    }

}


exportFunction.showDeltas = (deltas)=>{
    console.log(`\n\n\n
        DELTAS
        fiveMinPriceDelta : ${deltas.fiveMinPriceDelta}
        fiveMinVolDelta : ${deltas.fiveMinVolDelta}
        fifteenMinPriceDelta : ${deltas.fifteenMinPriceDelta}
        fifteenMinVolDelta : ${deltas.fifteenMinVolDelta}
        oneHourPriceDelta : ${deltas.oneHourPriceDelta}
        oneHourVolDelta : ${deltas.oneHourVolDelta}
        sixHourPriceDelta : ${deltas.sixHourPriceDelta}
        sixHourVolDelta : ${deltas.sixHourVolDelta}
        oneDayPriceDelta : ${deltas.oneDayPriceDelta}
        oneDayVolDelta : ${deltas.oneDayVolDelta}
        threeDayPriceDelta : ${deltas.threeDayPriceDelta}
        threeDayVolDelta : ${deltas.threeDayVolDelta}
    \n\n\n`);
}


exportFunction.showLowPrices = (prices)=>{
    console.log(`\n\n\n
        Low Prices
        fiveMinLow : ${prices.fiveMinLow}
        fifteenMinLow : ${prices.fifteenMinLow}
        oneHourLow : ${prices.oneHourLow}
        sixHourLow: ${prices.sixHourLow}
        oneDayLow : ${prices.oneDayLow}
        threeDayLow : ${prices.threeDayLow}
    \n\n\n`);
}


exportFunction.showHighPrices = (prices)=>{
    console.log(`\n\n\n
        High Prices
        fiveMinHigh : ${prices.fiveMinHigh}
        fifteenMinHigh : ${prices.fifteenMinHigh}
        oneHourHigh : ${prices.oneHourHigh}
        sixHourHigh: ${prices.sixHourHigh}
        oneDayHigh : ${prices.oneDayHigh}
        threeDayHigh : ${prices.threeDayHigh}
    \n\n\n`);
}


exportFunction.investmentData = (currentPrice, boughtAt, inMarketUSD, takerFee)=>{
    percentDelta = CoinMath.delta(
        currentPrice,
        boughtAt
    );

    profit = CoinMath.rawProfit(
        inMarketUSD,
        percentDelta,
        takerFee
    );

    return{
        percentDelta,
        profit
    }
    
}


exportFunction.showInvestmentData = (investmentData, currentPrice, boughtAt)=>{
    console.log(`\n\n\n
            Current price: ${currentPrice}
            Bought at: ${boughtAt}
            Percent Gain: ${investmentData.percentDelta}
            Raw Gain: ${investmentData.profit}`)
}


exportFunction.findANOVAValue = (...groups)=>{
    
    // Calculate the overall mean
    const overallMean = groups
        .flat()
        .reduce((sum, value) => { 
            sum + value, 0 
        }) / groups.flat().length;

    // Calculate the mean square between groups
    const meanSquareBetween = groups
        .reduce((sum, group) => {
            const groupMean = group
                .reduce((sum, value) => { 
                    sum + value, 0 
                }) / group.length;
            return sum + Math.pow(groupMean - overallMean, 2);
    }, 0) / (groups.length - 1);

    // Calculate the mean square within groups
    const meanSquareWithin = groups.reduce((sum, group) => {
        return sum + group.reduce((innerSum, value) => {
            const groupMean = group.reduce((sum, value) => { sum + value, 0 }) / group.length;
            return innerSum + Math.pow(value - groupMean, 2);
        }, 0);
    }, 0) / (groups.flat().length - groups.length);

    // Calculate the F-value
    const fValue = meanSquareBetween / meanSquareWithin;

    return fValue;

}


exportFunction.setLongTermBuyTarget = (threeDayLow, oneDayLow, oneHourLow, priceNow, deltas, market)=>{
    if( //If all trends are +
        Number(deltas.threeDayPriceDelta) < 0 && 
        Number(deltas.oneDayPriceDelta) < 0 && 
        Number(deltas.oneHourPriceDelta) < 0
    ){ 
        console.log(`\n\n\n${market} Market Crash detected buying in\nThree day low: ${threeDayLow}\nOne day low: ${oneDayLow}\none hour low: ${oneHourLow}\n\n\n`);
        return priceNow; //Pay the current price
    }
    else{
        // buyTarget = threeDayLow + (threeDayLow * buySellOffset);
        buyTarget = threeDayLow + (threeDayLow * buySellOffset);
        return buyTarget;
    }
}


exportFunction.setSellTarget = (boughtAt)=>{
    takerFeePrice = boughtAt * takerFee;
    currentSellTarget = (boughtAt + (boughtAt * sellBase)) + takerFeePrice;
    return currentSellTarget;
}


exportFunction.setBuyTarget = (threeDayLow, oneDayLow, oneHourLow, priceNow, deltas)=>{
    if( //If all trends are +
        Number(deltas.threeDayPriceDelta) > 0 && 
        Number(deltas.oneDayPriceDelta) > 0 && 
        Number(deltas.oneHourPriceDelta) > 0 &&
        oneHourLow < priceNow
    ){ 
        console.log(`\n\n\n${market} Market boom detected\nThree day low: ${threeDayLow}\nOne day low: ${oneDayLow}\none hour low: ${oneHourLow}\n\n\n`);
        return priceNow; //Pay the current price
    }
    else if(
        Number(deltas.threeDayPriceDelta) < 0 && 
        Number(deltas.oneDayPriceDelta) < 0 && 
        Number(deltas.oneHourPriceDelta) < 0 &&
        oneHourLow > priceNow
    ){
        console.log(`\n\n\n${market} Market crash detected\nThree day low: ${threeDayLow}\nOne day low: ${oneDayLow}\none hour low: ${oneHourLow}\n\n\n`);
        return 0.00000001; //Wait for the crash to stop
    }
    else{
        buyTarget = threeDayLow + (threeDayLow * buySellOffset);
        return buyTarget;
    }
}


exportFunction.setSTBuyTarget = (oneDayLow, oneHourLow, priceNow, deltasOverTime, currentDelta)=>{
    if(
        Number(deltasOverTime.oneDayPriceDelta) < 0 && 
        Number(deltasOverTime.oneHourPriceDelta) < 0 &&
        Number(currentDelta) < 0
    ){
        console.log(`\n\n\n${market} Market crash detected\nOne day low: ${oneDayLow}\none hour low: ${oneHourLow}\n\n\n`);
        return 0.00000001; //Wait for the crash to stop
    }
    else{
        buyTarget = oneDayLow + (oneDayLow * buySellOffset);
        return buyTarget;
    }
}


exportFunction.findInvestmentAmount = (accountBalance, longTerm)=>{
    if(longTerm === true){
        investmentBase = accountBalance * investRate;
    }
    else if(longTerm === false){
        investmentBase = accountBalance * tradeRate;
    }
    investmentMakerFee = investmentBase * makerFee;
    investmentAmount = investmentBase - investmentMakerFee;

    return {
        investmentMakerFee,
        investmentAmount,
        investmentBase
    };
}


exportFunction.cutLoses = (boughtAt, currentPrice)=>{
    
    if(boughtAt !== null && currentPrice !== null){
        currentDelta = Number(CoinMath.delta(currentPrice, boughtAt));
        if(currentDelta <= cutLoses){
            return true;
        }
        else if(currentDelta > cutLoses){
            return false;
        }
        else{
            return false;
        }
    }
}


exportFunction.purchaseOffset = (buyTarget)=>{
    purchaseAmount = buyTarget + (buyTarget * buySellOffset);
    return purchaseAmount;
}


exportFunction.sellOffset = (sellTarget)=>{
    sellAmount = sellTarget - (sellTarget * buySellOffset);
    return sellAmount;
}


