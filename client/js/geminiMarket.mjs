"using strict";
export function geminiMarketData(){
    const geminiMarket = new WebSocket("wss://api.gemini.com/v1/marketdata/BTCUSD");
    var startTime = Date.now();
    var endTime = startTime + 60000;
    var priceArray = [];
    var currentAverage = null;
    var lastAverage = null;
    geminiMarket.onmessage = (message)=>{
        var bitcoinData = JSON.parse(message.data);
        bitcoinData.events[0].price
        priceArray.push(bitcoinData.events[0].price);
        var showAverage = checkTime(endTime);
        if(showAverage === true){
            var newTime = setTime(startTime, endTime);
            startTime = newTime.startTime;
            endTime = newTime.endTime;
            currentAverage = findAverage(priceArray);
            console.log(`\n\nAverage Price: ${currentAverage}\nDelta: ${((currentAverage/lastAverage)*100)-100}%\nTime: ${new Date(Date.now())}`)
            lastAverage = currentAverage;
            priceArray = [];
        }
    
    };
}

function setTime(startTime, endTime){
    var startTime = Date.now();
    var endTime = startTime + 60000;
    return {
        startTime,
        endTime
    };
}

function checkTime(endTime){
    var showAverage = false;
    if(Date.now() >= endTime){
        showAverage = true;
    }
    return showAverage;
}

function findAverage(priceArray){
    var x = 0;
    var sum = 0;
    while(x < priceArray.length){
        sum += Number(priceArray[x]);
        x++;
    }
    var average = sum / (x + 1);
    return average;
}






