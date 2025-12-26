"use strict";
class ChartJS extends HTMLElement {
    constructor(){
        super();
        
        //Create template
        var shadowRoot = this.attachShadow({ mode : "closed" });
        var chartJSContainer = document.createElement("div");
        var classString = this.getAttribute("class");
        var idString = this.getAttribute("id");
        var datasetLabel = this.stringToArray(this.getAttribute("datasetLabel"));
        var startAtZero = this.getAttribute("startAtZero");
        var borderStyle = this.getAttribute("borderStyle");
        var chartType = this.getAttribute("chartType");
        var chartName = this.getAttribute("chartName");
        var canvas = document.createElement("canvas");
        canvas.setAttribute("id", `${chartName}`);
        var market = this.getAttribute("coinType");
        const eventSub = new EventSource(`/candleSub/${market}`);
        var chart = this.createChart(chartType, datasetLabel, borderStyle, startAtZero, canvas);
        chartJSContainer.innerHTML = `
            <style>
                #${idString}{
                    display : grid;
                    grid-template-columns : 1fr;
                    min-height : 50px;
                    background : green;
                    padding : 5%;
                }
            </style>
        `
        
        //Sub to market candles
        // eventSub.addEventListener('message', (coinData) => {
        //     insertData(coinData, `${market}`);
        // });
        
        //Append the shadow root
        chartJSContainer.appendChild(canvas);
        shadowRoot.appendChild(chartJSContainer.cloneNode(true));
        
        this.getData(market, chart);
    }

    chartLabels(){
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

    getOneMinID(){
        //Set the labels based on current hour
        var timeNow = Date.now();
        var timeDiff = timeNow % 60000;
        var minID = timeNow - timeDiff;
        return minID;
    }

    getData(market, chart){
        market = market.toUpperCase();
        market = `${market}USD`;
        var FetchWorker = new Worker("/worker/fetchWorker.js");
        FetchWorker.postMessage({
            path : `/oneMinData`,
            method : "post",
            jsonData : {"market" : market}
        });
        FetchWorker.onmessage = (message)=>{
            var coinData = message.data;
            let { openingPrice, closingPrice, highPrice, lowPrice } = this.createDataArrays(coinData);
            this.updateChart(openingPrice, closingPrice, highPrice, lowPrice, chart);
        }
    }

    createDataArrays(coinData){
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

    stringToArray(domAttribute){
        var newArray = domAttribute.split(",")
        return newArray;
    }

    updateChart(openingPrice, closingPrice, highPrice, lowPrice, chart){
        chart.data.datasets[0].data = openingPrice;
        chart.data.datasets[1].data = closingPrice;
        chart.data.datasets[2].data = highPrice;
        chart.data.datasets[3].data = lowPrice;
        chart.update();
    }

    createChart(chartType, datasetLabel, borderStyle, startAtZero, canvas){
        var chart = new Chart(canvas, {
            "type": chartType,
            "data": {
                "labels": this.chartLabels(),
                "datasets": [
                    {
                        "label": datasetLabel[0],
                        "data": null,
                        "borderWidth": borderStyle
                    },
                    {
                        "label": datasetLabel[1],
                        "data": null,
                        "borderWidth": borderStyle
                    },
                    {
                        "label": datasetLabel[2],
                        "data": null,
                        "borderWidth": borderStyle
                    },
                    {
                        "label": datasetLabel[3],
                        "data": null,
                        "borderWidth": borderStyle
                    }
                ]
            },
            options: {
                scales: {
                    y: {
                        "beginAtZero": startAtZero
                    }
                }
            }
        });
        return chart;
        
    }

}

//Make this custom element avalible to the dom
window.customElements.define("chart-js", ChartJS);






