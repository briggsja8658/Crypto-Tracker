"use strict";


window.onload = ()=>{
    fillCharts();
}

async function fillCharts(){
    var markets = [
        "BTCUSD", "ETHUSD", "KNCUSD",
        "BCHUSD", "ZECUSD", "SOLUSD",
        "NMRUSD", "MPLUSD", "LTCUSD",
        "PAXGUSD", "RAREUSD", "LINKUSD"
    ]
    var canvasCharts = document.getElementsByClassName("chartJS");
    for(var x = 0; x < markets.length; x++){
        var responseData = await fetch("/oneMinData", {
            mode : "cors",
            method : "post",
            headers : {
                "Content-Type" : "application/json"
            },
            body: JSON.stringify({ "market" : markets[x] })
        });
        
        var coinData = await responseData.json();
        let { openingPrice, closingPrice, highPrice, lowPrice } = createDataArrays(coinData);
        var lowestPrice = findLow(lowPrice);
        var highestPrice = findHigh(highPrice);
        var stepRate = findStepRate(lowestPrice, highestPrice);
        var currentLabels = chartLabels();
        console.log(`Low price : ${lowestPrice} | high price : ${highestPrice} | Step rate : ${stepRate} | Chart labels : ${currentLabels}`)
        // new Chart(canvasCharts[x], {
        //     type: 'line',
        //     data: {
        //       labels: [1, 2, 3, 4, 5, 6],
        //       datasets: [
        //         {
        //         label: '# of Votes',
        //         data: [12, 19, 3, 5, 2, 3],
        //         borderWidth: 1
        //       },
              
        //         {
        //         label: '# of Votes',
        //         data: [10, 17, 1, 3, 0, 1],
        //         borderWidth: 1
        //       },

        //     ]
        //     },
        //     options: {
        //       scales: {
        //         y: {
        //           beginAtZero: true
        //         }
        //       }
        //     }
        //   });
        new Chart(canvasCharts[x], {
            type : "line",
            data : {
                labels : currentLabels,
                datasets: [
                    // {
                    //     label: "open",
                    //     data: openingPrice,
                    //     borderWidth: 1,
                    //     borderColor : "#2c0361",
                    //     backgroundColor:"#2c0361",
                    //     fill : true
                    // },
                    {
                        label : "Closing Price",
                        data : closingPrice,
                        borderWidth : 1,
                        borderColor : "#fa6e02",
                        backgroundColor:"#fa6e02",
                    },
                    // {
                    //     label : "high",
                    //     data : highPrice,
                    //     borderWidth : 1,
                    //     fill : true
                    // },
                    // {
                    //     label : "low",
                    //     data : lowPrice,
                    //     borderWidth : 1,
                    //     fill : true
                    // }
                ]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero : false,
                        min : lowestPrice,
                        max : highestPrice
                    }
                }
            } // end of options
        }); // end of chart

    } // end of for loop
} // end of fill charts


function findLow(lowPrices){
    var currentLow = 99999999999;
    for(var x = 0; x < lowPrices.length; x++){
        if(currentLow > lowPrices[x]){
            currentLow = lowPrices[x];
        }
    }
    currentLow = currentLow - (currentLow * .05);
    return currentLow;
}


function findHigh(highPrices){
    var currentHigh = 0;
    for(var x = 0; x < highPrices.length; x++){
        if(currentHigh < highPrices[x]){
            currentHigh = highPrices[x];
        }
    }
    currentHigh = currentHigh + (currentHigh * .05);
    return currentHigh;
}


function chartLabels(){
    //Set the labels based on current hour
    var timeNow = new Date(Date());
    var currentHour = timeNow.getHours();
    var hourLabels = [];
    var x = 0;
    while (x < 24){
        var hourLabel = currentHour + x;
        if(hourLabel >= 24){
            hourLabel = hourLabel - 24;
        }
        hourLabels.push(hourLabel);
        x++;
    }
    return hourLabels;
}


function findStepRate(lowestPrice, highestPrice){
   var stepRate = (highestPrice - lowestPrice) / 5;
   return stepRate; 
}


function getOneMinID(){
    //Set the labels based on current hour
    var timeNow = Date.now();
    var timeDiff = timeNow % 60000;
    var minID = timeNow - timeDiff;
    return minID;
}


function createDataArrays(coinData){
    var openingPrice = [];
    var closingPrice = [];
    var highPrice = [];
    var lowPrice = [];

    for(var x=0; x < coinData.length; x++){
        openingPrice.push(coinData[x].openingPrice);
        closingPrice.push(coinData[x].closingPrice);
        highPrice.push(coinData[x].highPrice);
        lowPrice.push(coinData[x].lowPrice);
    }

    return{
        openingPrice,
        closingPrice,
        highPrice,
        lowPrice
    }
}


function updateChart(openingPrice, closingPrice, highPrice, lowPrice, chart){
    chart.data.datasets[0].data = openingPrice;
    chart.data.datasets[1].data = closingPrice;
    chart.data.datasets[2].data = highPrice;
    chart.data.datasets[3].data = lowPrice;
    chart.update();
}





