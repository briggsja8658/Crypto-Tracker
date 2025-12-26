
"use strict";
export function geminiCandelData(){
    const geminiCandle = new WebSocket("wss://api.gemini.com/v2/marketdata/BTCUSD");
    geminiCandle.onopen = ()=>{
        const subMes = {
          "type": "subscribe",
          "subscriptions": [{
              "name": "candles_1m",
              "symbols": [
                "BTCUSD"
              ]
            }]
        };
        geminiCandle.send(JSON.stringify(subMes));
    }
    geminiCandle.onmessage = (message)=>{
        var bitcoinData = JSON.parse(message.data);
        if(bitcoinData.type !== "heartbeat"){
            fetch('/createCandelObject',{
                method : "post",
                mode : "cors",
                headers : {
                    "Content-Type" : "application/json"
                },
                body : JSON.stringify({"candleData" : bitcoinData})
            });
        }
    };
}








