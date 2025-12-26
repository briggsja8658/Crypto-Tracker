process.on("message", (message)=>{
    const WebSocket = require("ws");
    let { market } = message;
    
    const geminiFeed = new WebSocket(`wss://api.gemini.com/v2/marketdata/${market}`);
    
    geminiFeed.on("open", ()=>{
        geminiFeed.send(JSON.stringify({
            "type" : "subscribe",
            "subscriptions" : [{
                "name" : "l2",
                "symbols" : [
                  `${market}`
                ]
              }]
          }));
    });

    geminiFeed.on("error", (error)=>{
        console.log(`There was an error connecting to ${market} Candle Feed\n${error}\n${error.stack}`)
    });
    
    geminiFeed.on("message", (message)=>{
        coinData = JSON.parse(message);
        if(coinData.type === "trade"){
            process.send(coinData);      
        }
    });
});

