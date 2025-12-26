const exportFunction = module.exports = {};
require('dotenv').config();
const makerFee = Number(process.env.makerFee);
const takerFee = Number(process.env.takerFee);



exportFunction.delta = (fnRaw, snRaw)=>{
    //In theory this function should be used with the intent of expected output.
    //Meaning that the expected bigger number should be passed in first. 
    //If that expected bigger number is smaller then return a negative result
    let firstNumber = Number(fnRaw);
    let secondNumber = Number(snRaw);
    let delta = 0;
    if(firstNumber > secondNumber){
        delta = ((firstNumber/secondNumber) * 100) - 100;
    }
    else if(firstNumber < secondNumber){
        delta = (((secondNumber/firstNumber) * 100) - 100) * -1;
    }
    value = Number(delta.toFixed(8));
    return value;
}


exportFunction.averageVol = (currentArray, startingPoint, endPoint)=>{
    sum = 0;
    count = endPoint - startingPoint;
    for(x = startingPoint; x < endPoint; x++){
        sum += currentArray[x].tradingVolume;
    }
    average = sum / count;
    return average;
}


exportFunction.averageDelta = (currentArray, startingPoint, endPoint)=>{
    sum = 0;
    count = endPoint - startingPoint;
    for(x = startingPoint; x < endPoint; x++){
        sum += currentArray[x].averageDelta;
    }
    average = sum / count;
    return average;
}


exportFunction.maxPriceChange = (lowPrice, highPrice)=>{
    let delta = 0;
    delta = ((lowPrice/highPrice) * 100) - 100;
    return delta.toFixed(8);
}


exportFunction.findLowPrice = (timeStart, timeEnd, dataRange)=>{
    prices = findPrices(timeStart, timeEnd, dataRange);

    currentLow = 999999999999999999999;
    for(x=0; x < prices.length; x++){
        if(currentLow > prices[x]){
            currentLow = prices[x];
        }
    }
    return currentLow;
}


exportFunction.findHighPrice = (timeStart, timeEnd, dataRange)=>{
    
    prices = findPrices(timeStart, timeEnd, dataRange)
    currentHigh = 0;
    for(x=0; x < prices.length; x++){
        if(currentHigh < prices[x]){
            currentHigh = prices[x];
        }
    }
    return currentHigh;
}


exportFunction.rawProfit = (boughtAt, soldAt)=>{
    profit = soldAt - boughtAt;
    return profit;
}


exportFunction.usdToCoin = (usd, currentPrice)=>{
    coinAmount = usd / currentPrice;
    return coinAmount;
}


exportFunction.takerFeeAmount = (sellPrice)=>{
    takerFeeAmount = sellPrice * takerFee;
    return takerFeeAmount;
}


function findPrices(timeStart, timeEnd, threeDayData){
    //Find Data In range
    collectData = false;
    candleDataRange = [];
    for(x=0; x < threeDayData.length; x++){
        if(threeDayData[x].timeMS === timeStart){
            collectData = true;
        }
        else if(threeDayData[x].timeMS === timeEnd){
            collectData = false;
        }
        
        if(collectData === true){
            candleDataRange.push(threeDayData[x].closingPrice);
        }
    }


    //collect 5 min average prices for the last three days
    prices = [];
    count = 1;
    temp = 0;
    for(x=0; x < candleDataRange.length; x++){
        if(count !== 5){
            temp += candleDataRange[x];
            count+=1
        }
        else if(count === 5){
            temp += candleDataRange[x];
            temp = temp/5;
            prices.push(temp);
            count = 1;
            temp = 0;
        }
    }
    

    return prices;
}


