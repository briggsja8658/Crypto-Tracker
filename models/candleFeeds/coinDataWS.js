const WebSocket = require("ws");
const CandleDB = require("../db/candleDB");
const exportFunction = module.exports = {};

exportFunction.openFeed = (market)=>{
    const geminiFeed = new WebSocket(`wss://api.gemini.com/v2/marketdata/${market}`);
    geminiFeed.on("open", async ()=>{
        geminiFeed.send(JSON.stringify({
            "type" : "subscribe",
            "subscriptions" : [{
                "name" : "candles_1m",
                "symbols" : [
                  `${market}`
                ]
              }]
          })
        );
    });
    
    geminiFeed.on("message", (message)=>{
        coinData = JSON.parse(message);
        if(coinData.type !== "heartbeat"){
            CandleDB.saveCandleData(coinData)
            .then((error)=>{
                if(error === true){
                    console.log(`There was an error saving ${coinData.symbol} candleData\n${error}`);
                }
            });
        }
    });
}