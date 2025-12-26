"use strict";
import * as Trends from "/js/trends.mjs";
import * as Trading from "/js/trading.mjs";


export const fillCharts = async () => {
    var markets = [
        "BTCUSD", "ETHUSD", "KNCUSD",
        "BCHUSD", "ZECUSD", "SOLUSD",
        "NMRUSD", "MPLUSD", "LTCUSD",
        "PAXGUSD", "RAREUSD", "LINKUSD"
    ];
    var charts = [];

    var canvasCharts = document.getElementsByClassName("chartJS");
    for (var x = 0; x < markets.length; x++) {
        console.log(`Filling market: ${markets[x]}`)
        var responseData = await fetch("/oneMinData", {
            mode: "cors",
            method: "post",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ "market": markets[x] })
        });

        var coinData = await responseData.json();
        let { openingPrice, closingPrice, highPrice, lowPrice } = createDataArrays(coinData);
        var lowestPrice = findLow(lowPrice);
        var highestPrice = findHigh(highPrice);
        var currentLabels = chartLabels();
        var currentChart = new Chart(canvasCharts[x], {
            type: "line",
            data: {
                labels: currentLabels,
                datasets: [{
                    label: "Closing Price",
                    data: closingPrice,
                    borderWidth: 1,
                    borderColor: "#fa6e02",
                    backgroundColor: "#fa6e02",
                }]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: false,
                        min: lowestPrice,
                        max: highestPrice
                    }
                },
                elements: {
                    point: {
                        radius: 0
                    }
                }
            } // end of options
        }); // end of chart
        charts.push(currentChart);
    } // end of for loop
    return charts;
} // end of fill charts


export const findLow = (lowPrices) => {
    var currentLow = 99999999999;
    for (var x = 0; x < lowPrices.length; x++) {
        if (currentLow > lowPrices[x]) {
            currentLow = lowPrices[x];
        }
    }
    currentLow = currentLow - (currentLow * .005);
    return currentLow;
}


export const findHigh = (highPrices) => {
    var currentHigh = 0;
    for (var x = 0; x < highPrices.length; x++) {
        if (currentHigh < highPrices[x]) {
            currentHigh = highPrices[x];
        }
    }
    currentHigh = currentHigh + (currentHigh * .005);
    return currentHigh;
}


export const chartLabels = () => {
    //Set the labels based on current hour
    var hourLabels = [];
    var x = 0;
    var currentTimeID = milSecondsStart();
    while (x <= 24) {
        var timeString = createTimeString(currentTimeID);
        hourLabels.push(timeString);
        x += .25;
        currentTimeID += 900000;
    }
    return hourLabels;
}


export const findStepRate = (lowestPrice, highestPrice) => {
    var stepRate = (highestPrice - lowestPrice) / 5;
    return stepRate;
}


export const getOneMinID = () => {
    //Set the labels based on current hour
    var timeNow = Date.now();
    var timeDiff = timeNow % 60000;
    var minID = timeNow - timeDiff;
    return minID;
}


export const createDataArrays = (coinData) => {
    var openingPrice = [];
    var closingPrice = [];
    var highPrice = [];
    var lowPrice = [];

    for (var x = 0; x < coinData.length; x++) {
        openingPrice.push(coinData[x].openingPrice);
        closingPrice.push(coinData[x].closingPrice);
        highPrice.push(coinData[x].highPrice);
        lowPrice.push(coinData[x].lowPrice);
    }

    return {
        openingPrice,
        closingPrice,
        highPrice,
        lowPrice
    }
}


export const updateCharts = (charts) => {
    fetch("/newData", {
        mode : "cors",
        method : "get",
        headers : {
            "Content-Type" : "application/json"
        }
    })
    .then((serverResponse)=>{
        serverResponse.json()
        .then((newData)=>{
            for(var x=0; x < newData.length; x++){
                charts[x].data.datasets[0].data.push(newData[0]);
                charts[x].data.labels = chartLabels();
                charts[x].update();
            }
            console.log(`charts updated @ ${Date.now()}`)
        })
    })
}


export const subcribeToMarketEvents = async (charts) => {
    const CandleEvent = new EventSource("/candleSub/");
    CandleEvent.onmessage = (candleEvent) => {
        updateCharts(charts);
        Trading.updateCurrentPrice(JSON.parse(candleEvent.data));
    };
}


function createTimeString(currentTimeID){
    var difference = currentTimeID % 900000; //900,000 is 15 mins
    var milSeconds = currentTimeID - difference;
    var hours = Math.floor(((milSeconds - 14400000) % 86400000) / 3600000);
    var minutes = Math.floor((milSeconds % 3600000) / 60000);
    if(minutes === 0 && hours <= 9){
        return `0${hours}:${minutes}0`;
    }
    else if(minutes === 0 && hours > 9){ //top of the hour and its later than 9
        return `${hours}:${minutes}0`;
    }
    else if(minutes !== 0 && hours < 10){ // Mid hour in the morning 
        return `0${hours}:${minutes}`;
    }
    else{
        return `${hours}:${minutes}`;
    }
}


function milSecondsStart(){
    //Find the last 15 min id then go back 24 hours. This will be used as the starting point of the graph
    var timeNow = Date.now()
    var difference = timeNow % 900000; //900,000 is 15 mins
    var milSeconds = timeNow - difference;
    var startingPoint = milSeconds - 86400000;
    return startingPoint;
}