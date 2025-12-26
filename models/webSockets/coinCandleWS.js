"using strict";
process.on("message", (message)=>{
    const WebSocket = require("ws");
    const geminiFeed = new WebSocket(`wss://api.gemini.com/v2/marketdata/${message.market}`);
    geminiFeed.on("open", ()=>{
        geminiFeed.send(JSON.stringify({
            "type" : "subscribe",
            "subscriptions" : [{
                "name" : "candles_1m",
                "symbols" : [
                  `${message.market}`
                ]
              }]
          })
        );
    });

    geminiFeed.on("error", (error)=>{
        console.log(`There was an error connecting to ${market} Candle Feed\n${error}\n${error.stack}`)
    });
    
    geminiFeed.on("message", (message)=>{
        var coinData = JSON.parse(message);
        if(coinData.type !== "heartbeat" && coinData.changes.length === 1){
            process.send(coinData);
        }
    });
    
});