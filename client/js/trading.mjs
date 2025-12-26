"using strict";


export const fillMarketStatus = (tradingContainers)=>{
    fetch("/markets",{
        method : "get",
        mode : "cors",
        headers : {
            "Content-Type" : "application/json"
        }
    })
    .then((rawData)=>{
        rawData.json()
        .then((serverData)=>{
            for(var x = 0; x < serverData.currentTrades.length; x++){
                tradingContainers[x][0].innerHTML = `${serverData.currentTrades[x].sellTarget.toFixed(2)}`;
                tradingContainers[x][1].innerHTML = `${serverData.currentTrades[x].boughtAt.toFixed(2)}`;
                tradingContainers[x][2].innerHTML = `$${serverData.currentTrades[x].coinAmountUSD}`;
            }
        })
    });
}


export const subToMarketEvents = ()=>{
    const CandleEvent = new EventSource("/marketSub/");
    CandleEvent.onmessage = (marketEvent) => {
        updateMarket()
    };
}


export const getAllTradingContainers = ()=>{
    var tradings = []
    var targetSells = document.getElementsByClassName("targetSell");
    var boughtAts = document.getElementsByClassName("boughtAt");
    var moneyIns = document.getElementsByClassName("moneyIn");

    for(var x = 0; x < targetSells.length; x++){
        var trading = [];
        trading.push(targetSells[x]);
        trading.push(boughtAts[x]);
        trading.push(moneyIns[x]);
        tradings.push(trading);
    }
    return tradings;
}


export const updateCurrentPrice = (eventData)=>{
    document.getElementById(`${eventData.market.toLowerCase()}Price`).innerText = `${eventData.price}`;
}