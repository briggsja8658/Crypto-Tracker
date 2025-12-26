const exportFunction = module.exports = {};
const ChildProcess = require("child_process");
const CandleDB = require("../models/db/candleDB");
const CoinEvents = require("../models/coinEvents");
const CoinMath = require("../models/coinMath");
const Express = require("express");
const App = Express();
const CandleController = Express.Router();
const Market = require("../models/market");
const Process = require("process");
const buySellOffset = Number(process.env.buySellOffset);
const makerFee = Number(process.env.makerFee);
const takerFee = Number(process.env.takerFee);
const AccountDB = require("../models/db/accountDB");
const TransactionDB = require("../models/db/transactionDB");


const Events = require("events");
const EventEmitter = new Events();


//Set root route to index
CandleController.get("/", (req, res) => {
    candleInit();
    AccountDB.setAccount();
    res.render("index", {});
});


CandleController.get("/candleSub/", (req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive'
    });
    
    EventEmitter.on('candleEvent', (message) => {
        res.write(`data: ${JSON.stringify(message)}\n\n`);
    });
});


CandleController.get("/marketSub/", (req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive'
    });
    
    EventEmitter.on('marketEvent', (message) => {
        res.write(`data: ${JSON.stringify(message)}\n\n`);
    });
});


// CandleController.get("/candleSub/BTCUSD", (req, res) => {
//     res.writeHead(200, {
//         'Content-Type': 'text/event-stream',
//         'Cache-Control': 'no-cache',
//         'Connection': 'keep-alive'
//     });

//     //Create new process
//     const BTCCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
//     BTCCandleWSThread.send({ market: 'BTCUSD' });
//     BTCCandleWSThread.on('message', (btcCandleData) => {
//     console.log(`Candle Data ${btcCandleData.symbol} @ ${new Date()}`);
//     EventEmitter.emit('btcEvent', { 'candleData': btcCandleData.changes, 'market': btcCandleData.symbol });
//     });
    
//     EventEmitter.on('btcEvent', (eventData) => {
//         res.write(`data: ${JSON.stringify(eventData)}\n\n`);
//     });
// });


// CandleController.get("/candleSub/ETHUSD", (req, res) => {
//     res.writeHead(200, {
//         'Content-Type': 'text/event-stream',
//         'Cache-Control': 'no-cache',
//         'Connection': 'keep-alive'
//     });

//     //Create new process
//     const ETHCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
//     ETHCandleWSThread.send({ market: 'ETHUSD' });
//     ETHCandleWSThread.on('message', (ethCandleData) => {
//         console.log(`Candle Data ${ethCandleData.symbol} @ ${new Date()}`);
//         EventEmitter.emit('ethEvent', { 'candleData': ethCandleData.changes, 'market': ethCandleData.symbol });
//     });
    
    
//     EventEmitter.on('ethEvent', (eventData) => {
//         res.write(`data: ${JSON.stringify(eventData)}\n\n`);
//     });
// });


// CandleController.get("/candleSub/KNCUSD", (req, res) => {
//     res.writeHead(200, {
//         'Content-Type': 'text/event-stream',
//         'Cache-Control': 'no-cache',
//         'Connection': 'keep-alive'
//     });

//     //Create new process
//     const KNCCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
//     KNCCandleWSThread.send({ market: 'KNCUSD' });
//     KNCCandleWSThread.on('message', (kncCandleData) => {
//         console.log(`Candle Data ${kncCandleData.symbol} @ ${new Date()}`);
//         EventEmitter.emit('kncEvent', { 'candleData': kncCandleData.changes, 'market': kncCandleData.symbol });
//     });


//     EventEmitter.on('kncEvent', (eventData) => {
//         res.write(`data: ${JSON.stringify(eventData)}\n\n`);
//     });
// });


// CandleController.get("/candleSub/BCHUSD", (req, res) => {
//     res.writeHead(200, {
//         'Content-Type': 'text/event-stream',
//         'Cache-Control': 'no-cache',
//         'Connection': 'keep-alive'
//     });

//     //Create new process
//     const BCHCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
//     BCHCandleWSThread.send({ market: 'BCHUSD' });
//     BCHCandleWSThread.on('message', (bchCandleData) => {
//         console.log(`Candle Data ${bchCandleData.symbol} @ ${new Date()}`);
//         EventEmitter.emit('bchEvent', { 'candleData': bchCandleData.changes, 'market': bchCandleData.symbol });
//     });


//     EventEmitter.on('bchEvent', (eventData) => {
//         res.write(`data: ${JSON.stringify(eventData)}\n\n`);
//     });
// });


// CandleController.get("/candleSub/ZECUSD", (req, res) => {
//     res.writeHead(200, {
//         'Content-Type': 'text/event-stream',
//         'Cache-Control': 'no-cache',
//         'Connection': 'keep-alive'
//     });

//     //Create new process
//     const ZECCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
//     ZECCandleWSThread.send({ market: 'ZECUSD' });
//     ZECCandleWSThread.on('message', (zecCandleData) => {
//         console.log(`Candle Data ${zecCandleData.symbol} @ ${new Date()}`);
//         EventEmitter.emit('zecEvent', { 'candleData': zecCandleData.changes, 'market': zecCandleData.symbol });
//     });


//     EventEmitter.on('zecEvent', (eventData) => {
//         res.write(`data: ${JSON.stringify(eventData)}\n\n`);
//     });
// });


// CandleController.get("/candleSub/SOLUSD", (req, res) => {
//     res.writeHead(200, {
//         'Content-Type': 'text/event-stream',
//         'Cache-Control': 'no-cache',
//         'Connection': 'keep-alive'
//     });

//     //Create new process
//     const SOLCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
//     SOLCandleWSThread.send({ market: 'SOLUSD' });
//     SOLCandleWSThread.on('message', (solCandleData) => {
//         console.log(`Candle Data ${solCandleData.symbol} @ ${new Date()}`);
//         EventEmitter.emit('solEvent', { 'candleData': solCandleData.changes, 'market': solCandleData.symbol });
//     });


//     EventEmitter.on('solEvent', (eventData) => {
//         res.write(`data: ${JSON.stringify(eventData)}\n\n`);
//     });
// });


// CandleController.get("/candleSub/NMRUSD", (req, res) => {
//     res.writeHead(200, {
//         'Content-Type': 'text/event-stream',
//         'Cache-Control': 'no-cache',
//         'Connection': 'keep-alive'
//     });

//     //Create new process
//     const NMRCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
//     NMRCandleWSThread.send({ market: 'NMRUSD' });
//     NMRCandleWSThread.on('message', (nmrCandleData) => {
//         console.log(`Candle Data ${nmrCandleData.symbol} @ ${new Date()}`);
//         EventEmitter.emit('nmrEvent', { 'candleData': nmrCandleData.changes, 'market': nmrCandleData.symbol });
//     });


//     EventEmitter.on('nmrEvent', (eventData) => {
//         res.write(`data: ${JSON.stringify(eventData)}\n\n`);
//     });
// });


// CandleController.get("/candleSub/MPLUSD", (req, res) => {
//     res.writeHead(200, {
//         'Content-Type': 'text/event-stream',
//         'Cache-Control': 'no-cache',
//         'Connection': 'keep-alive'
//     });

//     //Create new process
//     const MPLCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
//     MPLCandleWSThread.send({ market: 'MPLUSD' });
//     MPLCandleWSThread.on('message', (mplCandleData) => {
//         console.log(`Candle Data ${mplCandleData.symbol} @ ${new Date()}`);
//         EventEmitter.emit('mplEvent', { 'candleData': mplCandleData.changes, 'market': mplCandleData.symbol });
//     });


//     EventEmitter.on('mplEvent', (eventData) => {
//         res.write(`data: ${JSON.stringify(eventData)}\n\n`);
//     });
// });


// CandleController.get("/candleSub/LTCUSD", (req, res) => {
//     res.writeHead(200, {
//         'Content-Type': 'text/event-stream',
//         'Cache-Control': 'no-cache',
//         'Connection': 'keep-alive'
//     });

//     //Create new process
//     const LTCCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
//     LTCCandleWSThread.send({ market: 'LTCUSD' });
//     LTCCandleWSThread.on('message', (ltcCandleData) => {
//         console.log(`Candle Data ${ltcCandleData.symbol} @ ${new Date()}`);
//         EventEmitter.emit('ltcEvent', { 'candleData': ltcCandleData.changes, 'market': ltcCandleData.symbol });
//     });


//     EventEmitter.on('ltcEvent', (eventData) => {
//         res.write(`data: ${JSON.stringify(eventData)}\n\n`);
//     });
// });


// CandleController.get("/candleSub/PAXGUSD", (req, res) => {
//     res.writeHead(200, {
//         'Content-Type': 'text/event-stream',
//         'Cache-Control': 'no-cache',
//         'Connection': 'keep-alive'
//     });

//     //Create new process
//     const PAXGCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
//     PAXGCandleWSThread.send({ market: 'PAXGUSD' });
//     PAXGCandleWSThread.on('message', (paxgCandleData) => {
//         console.log(`Candle Data ${paxgCandleData.symbol} @ ${new Date()}`);
//         EventEmitter.emit('paxgEvent', { 'candleData': paxgCandleData.changes, 'market': paxgCandleData.symbol });
//     });


//     EventEmitter.on('paxgEvent', (eventData) => {
//         res.write(`data: ${JSON.stringify(eventData)}\n\n`);
//     });
// });


// CandleController.get("/candleSub/RAREUSD", (req, res) => {
//     res.writeHead(200, {
//         'Content-Type': 'text/event-stream',
//         'Cache-Control': 'no-cache',
//         'Connection': 'keep-alive'
//     });

//     //Create new process
//     const RARECandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
//     RARECandleWSThread.send({ market: 'RAREUSD' });
//     RARECandleWSThread.on('message', (rareCandleData) => {
//         console.log(`Candle Data ${rareCandleData.symbol} @ ${new Date()}`);
//         EventEmitter.emit('rareEvent', { 'candleData': rareCandleData.changes, 'market': rareCandleData.symbol });
//     });


//     EventEmitter.on('rareEvent', (eventData) => {
//         res.write(`data: ${JSON.stringify(eventData)}\n\n`);
//     });
// });


// CandleController.get("/candleSub/LINKUSD", (req, res) => {
//     res.writeHead(200, {
//         'Content-Type': 'text/event-stream',
//         'Cache-Control': 'no-cache',
//         'Connection': 'keep-alive'
//     });

//     //Create new process
//     const LINKCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
//     LINKCandleWSThread.send({ market: 'LINKUSD' });
//     LINKCandleWSThread.on('message', (linkCandleData) => {
//         console.log(`Candle Data ${linkCandleData.symbol} @ ${new Date()}`);
//         EventEmitter.emit('linkEvent', { 'candleData': linkCandleData.changes, 'market': linkCandleData.symbol });
//     });


//     EventEmitter.on('linkEvent', (eventData) => {
//         res.write(`data: ${JSON.stringify(eventData)}\n\n`);
//     });
// });


CandleController.get("/newData", (req, res)=>{
    CandleDB.getLastEntry()
    .then((candleData)=>{
        res.json({"candleData" : candleData});
    })
})


CandleController.post("/oneMinData/", (req, res)=>{
    let { market } = req.body;
    CandleDB.getOneDay(market)
    .then((oneMinData)=>{
        res.json(oneMinData);
    });
});


CandleController.get('/trends', (req, res)=>{
    CandleDB.getAllMarketThreeDay()
    .then((threeDayCoinData)=>{
        trends = Market.findAllDeltas(threeDayCoinData);
        res.send(trends);
    });
});


CandleController.get('/markets', (req, res)=>{
    TransactionDB.loadAllCurrentTrade()
    .then((currentTrades)=>{
        res.json({"currentTrades" : currentTrades});
    });
});


async function buyingTargetTracker(){
    setInterval(async()=>{
        candleData = await CandleDB.getThreeDay(market); //Get Three Day's worth of data
        deltas = Market.getDeltas(candleData); //Get trends in the market
        //Market.showDeltas(deltas)
        
        lowPrices = Market.findLowPrice(candleData);
        //Market.showLowPrices(lowPrices);
    
        buyTarget = Market.setLongTermBuyTarget(
            lowPrices.threeDayLow,
            lowPrices.oneDayLow,
            lowPrices.oneHourLow,
            lowPrices.oneMinLow, 
            deltas
        );
    }, 1000);
}


function checkModel(candleData, market){
    const PytorchPost = ChildProcess.fork('./models/threads/postRequest');
    PytorchPost.send({ "data" : candleData, "path" : "coinModel", "market" : `${market}` });
    PytorchPost.on('message', (pricePrediction) => {
        currentPrice = candleData[2];
        checkLongTermBuy(Number(pricePrediction), currentPrice, market);
        checkSell(currentPrice, market);
        checkShortTermBuy(Number(pricePrediction), currentPrice, market);
        
        console.log(`
            ${market}
            Price Prediction: ${pricePrediction}
            Current Price: ${currentPrice}
            Curernt Delta: ${delta}
        `);
        
    });
}


function filterCandleData(candleData){
    filtered = [];
    filtered.push(candleData.changes[0][0]); //timeMS
    filtered.push(candleData.changes[0][1]); //openingPrice
    filtered.push(candleData.changes[0][2]); //closingPrice
    filtered.push(candleData.changes[0][3]); //highPrice
    filtered.push(candleData.changes[0][4]); //lowPrice
    filtered.push(candleData.changes[0][5]); //tradingVolume
    filtered.push(CoinMath.delta(candleData.changes[0][3], candleData.changes[0][4])); //maxDelta
    return filtered;
}


function candleInit(){
    if(Process.env.webSocketsSet === "false"){
        TransactionDB.startLongTermTransaction("BTCUSD")
        .then(()=>{
            //Create new process
            const BTCCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
            BTCCandleWSThread.send({ market: 'BTCUSD' });
            BTCCandleWSThread.on('message', (candleData) => {
                console.log(`Candle Data ${candleData.symbol} @ ${new Date()}`);
                let filtered = filterCandleData(candleData);
                checkModel(filtered, candleData.symbol)
                EventEmitter.emit('candleEvent', {"market" : `${candleData.symbol}`, "price": candleData.changes[0][2]});
            });
        });
    

        TransactionDB.startLongTermTransaction("ETHUSD")
        .then(()=>{
            const ETHCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
            ETHCandleWSThread.send({ market: 'ETHUSD' });
            ETHCandleWSThread.on('message', (candleData) => {
                console.log(`Candle Data ${candleData.symbol} @ ${new Date()}`);
                let filtered = filterCandleData(candleData);
                checkModel(filtered, candleData.symbol)
                EventEmitter.emit('candleEvent', {"market" : `${candleData.symbol}`, "price": candleData.changes[0][2]});
            });
        });
    

        TransactionDB.startTransaction("KNCUSD")
        .then(()=>{
            const KNCCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
            KNCCandleWSThread.send({ market: 'KNCUSD' });
            KNCCandleWSThread.on('message', (candleData) => {
                console.log(`Candle Data ${candleData.symbol} @ ${new Date()}`);
                let filtered = filterCandleData(candleData);
                checkModel(filtered, candleData.symbol)
                EventEmitter.emit('candleEvent', {"market" : `${candleData.symbol}`, "price": candleData.changes[0][2]});
            });
        });
    
        TransactionDB.startTransaction("BCHUSD")
        .then(()=>{
            const BCHCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
            BCHCandleWSThread.send({ market: 'BCHUSD' });
            BCHCandleWSThread.on('message', (candleData) => {
                console.log(`Candle Data ${candleData.symbol} @ ${new Date()}`);
                let filtered = filterCandleData(candleData);
                checkModel(filtered, candleData.symbol)
                EventEmitter.emit('candleEvent', {"market" : `${candleData.symbol}`, "price": candleData.changes[0][2]});
            });
        });
    
        TransactionDB.startTransaction("ZECUSD")
        .then(()=>{
            const ZECCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
            ZECCandleWSThread.send({ market: 'ZECUSD' });
            ZECCandleWSThread.on('message', (candleData) => {
                console.log(`Candle Data ${candleData.symbol} @ ${new Date()}`);
                let filtered = filterCandleData(candleData);
                checkModel(filtered, candleData.symbol)
                EventEmitter.emit('candleEvent', {"market" : `${candleData.symbol}`, "price": candleData.changes[0][2]});
            });
        });

        TransactionDB.startTransaction("SOLUSD")
        .then(()=>{
            const SOLCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
            SOLCandleWSThread.send({ market: 'SOLUSD' });
            SOLCandleWSThread.on('message', (candleData) => {
                console.log(`Candle Data ${candleData.symbol} @ ${new Date()}`);
                let filtered = filterCandleData(candleData);
                checkModel(filtered, candleData.symbol)
                EventEmitter.emit('candleEvent', {"market" : `${candleData.symbol}`, "price": candleData.changes[0][2]});
            });
        });
    
        TransactionDB.startTransaction("NMRUSD")
        .then(()=>{
            const NMRCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
            NMRCandleWSThread.send({ market: 'NMRUSD' });
            NMRCandleWSThread.on('message', (candleData) => {
                console.log(`Candle Data ${candleData.symbol} @ ${new Date()}`);
                let filtered = filterCandleData(candleData);
                checkModel(filtered, candleData.symbol)
                EventEmitter.emit('candleEvent', {"market" : `${candleData.symbol}`, "price": candleData.changes[0][2]});
            });
        });
    
        TransactionDB.startTransaction("MPLUSD")
        .then(()=>{
            const MPLCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
            MPLCandleWSThread.send({ market: 'MPLUSD' });
            MPLCandleWSThread.on('message', (candleData) => {
                console.log(`Candle Data ${candleData.symbol} @ ${new Date()}`);
                let filtered = filterCandleData(candleData);
                checkModel(filtered, candleData.symbol)
                EventEmitter.emit('candleEvent', {"market" : `${candleData.symbol}`, "price": candleData.changes[0][2]});
            });
        });
    
        TransactionDB.startTransaction("LTCUSD")
        .then(()=>{
            const LTCCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
            LTCCandleWSThread.send({ market: 'LTCUSD' });
            LTCCandleWSThread.on('message', (candleData) => {
                console.log(`Candle Data ${candleData.symbol} @ ${new Date()}`);
                let filtered = filterCandleData(candleData);
                checkModel(filtered, candleData.symbol)
                EventEmitter.emit('candleEvent', {"market" : `${candleData.symbol}`, "price": candleData.changes[0][2]});
            });
        });

        TransactionDB.startTransaction("PAXGUSD")
        .then(()=>{
            const PAXGCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
            PAXGCandleWSThread.send({ market: 'PAXGUSD' });
            PAXGCandleWSThread.on('message', (candleData) => {
                console.log(`Candle Data ${candleData.symbol} @ ${new Date()}`);
                let filtered = filterCandleData(candleData);
                checkModel(filtered, candleData.symbol)
                EventEmitter.emit('candleEvent', {"market" : `${candleData.symbol}`, "price": candleData.changes[0][2]});
            });
        });
    
        TransactionDB.startTransaction("RAREUSD")
        .then(()=>{
            const RARECandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
            RARECandleWSThread.send({ market: 'RAREUSD' });
            RARECandleWSThread.on('message', (candleData) => {
                console.log(`Candle Data ${candleData.symbol} @ ${new Date()}`);
                let filtered = filterCandleData(candleData);
                checkModel(filtered, candleData.symbol)
                EventEmitter.emit('candleEvent', {"market" : `${candleData.symbol}`, "price": candleData.changes[0][2]});
            });
        });
    
        TransactionDB.startTransaction("LINKUSD")
        .then(()=>{
            const LINKCandleWSThread = ChildProcess.fork('./models/webSockets/coinCandleWS');
            LINKCandleWSThread.send({ market: 'LINKUSD' });
            LINKCandleWSThread.on('message', (candleData) => {
                console.log(`Candle Data ${candleData.symbol} @ ${new Date()}`);
                let filtered = filterCandleData(candleData);
                checkModel(filtered, candleData.symbol)
                EventEmitter.emit('candleEvent', {"market" : `${candleData.symbol}`, "price": candleData.changes[0][2]});
            });
        });

        Process.env.webSocketsSet = "true";
    }
}


function checkLongTermBuy(pricePrediction, currentPrice, market){
    if(market === "BTCUSD" || market === "ETHUSD"){
        delta = (CoinMath.delta(pricePrediction, currentPrice)-(makerFee + takerFee));
        if(delta >= 1){
            AccountDB.getAccountData()
            .then((accountData)=>{
                investData = Market.findInvestmentAmount(accountData.accountBalance, true);
                TransactionDB.loadCurrentTrade(market)
                .then((currentTransaction)=>{
                    sellTarget = Market.setSellTarget(currentPrice);
                    TransactionDB.startInvestment(currentTransaction._id, investData, currentPrice, sellTarget);
                    TransactionDB.startLongTermTransaction(market);
                    EventEmitter.emit('marketEvent', {"market" : market, "boughtAt" : currentPrice, "moneyIn":investData.investmentAmount});
                    console.log(`\n\nBought ${market} at ${currentPrice}\nTime : ${Date.now()}`);
                });
            });
        }
    }
}


function checkShortTermBuy(pricePrediction, currentPrice, market){
    if(market !== "BTCUSD" && market !== "ETHUSD"){
        delta = (CoinMath.delta(pricePrediction, currentPrice)-(makerFee + takerFee));
        if(delta >= 1){
            AccountDB.getAccountData()
            .then((accountData)=>{
                investData = Market.findInvestmentAmount(accountData.accountBalance, true);
                TransactionDB.loadCurrentTrade(market)
                .then((currentTransaction)=>{
                    if(currentTransaction.tradeDurationStart === 0){
                        sellTarget = Market.setSellTarget(currentPrice);
                        TransactionDB.startInvestment(currentTransaction._id, investData, currentPrice, sellTarget);
                        EventEmitter.emit('marketEvent', {"market" : market, "boughtAt" : currentPrice, "moneyIn":investData.investmentAmount});
                        console.log(`\n\nBought ${market} at ${currentPrice}\nTime : ${Date.now()}\nSell Target : ${sellTarget}`);
                    }
                })
            })
        }
    }
}


function checkSell(currentPrice, market){
    if(market !== "BTCUSD" && market !== "ETHUSD"){
        TransactionDB.loadCurrentTrade(market)
        .then((currentTransaction)=>{
            if(currentTransaction == null){
                console.log(`The market of ${market} does not have a transaction`)
            }
            if(currentPrice >= currentTransaction.sellTarget){
                TransactionDB.sellInvestment(currentTransaction._id, currentPrice);
                TransactionDB.startTransaction(market);
                console.log(`\n\nSold ${market} at ${currentPrice}\nTime : ${Date.now()}`);
            }
        })
    }
}


module.exports = CandleController;

