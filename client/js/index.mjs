"using strict";
import * as ChartJS from "/js/chartJS.mjs";
import * as Trends from "/js/trends.mjs";
import * as Trading from "/js/trading.mjs";




window.onload = ()=>{
    const allDeltas = Trends.getDeltaContainers();
    const allVols = Trends.getVolContainers();
    ChartJS.fillCharts()
    .then((charts)=>{
        ChartJS.subcribeToMarketEvents(charts, allDeltas, allVols);
    });

    Trends.updateTrends(allDeltas, allVols); //Run once
    setInterval(()=>{
        Trends.updateTrends(allDeltas, allVols);
    }, 60000);

    const tradingContainers = Trading.getAllTradingContainers();
    Trading.fillMarketStatus(tradingContainers)
    .then(()=>{
        Trading.subcribeToTradeEvents();
    });

}


