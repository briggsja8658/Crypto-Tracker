"use strict";


export const updateTrends = (allDeltas, allVols)=>{
    fetch("/trends",{
        mode : "cors",
        method : "get",
        headers : {
            "Content-Type":"application/json"
        }
    })
    .then((responseData)=>{
        responseData.json()
        .then((allTrends)=>{
            let { deltaValues, volValues } = formatTrends(allTrends);
            appendTrends(deltaValues, volValues, allDeltas, allVols);
        });
    })
}


export const getDeltaContainers = ()=>{
    //Get all the delta containers and organizethe
    var deltas = [];
    deltas.push(document.getElementsByClassName("btcDeltas"));
    deltas.push(document.getElementsByClassName("ethDeltas"));
    deltas.push(document.getElementsByClassName("kncDeltas"));
    deltas.push(document.getElementsByClassName("bchDeltas"));
    deltas.push(document.getElementsByClassName("zecDeltas"));
    deltas.push(document.getElementsByClassName("solDeltas"));
    deltas.push(document.getElementsByClassName("nmrDeltas"));
    deltas.push(document.getElementsByClassName("mplDeltas"));
    deltas.push(document.getElementsByClassName("ltcDeltas"));
    deltas.push(document.getElementsByClassName("paxgDeltas"));
    deltas.push(document.getElementsByClassName("rareDeltas"));
    deltas.push(document.getElementsByClassName("linkDeltas"));

    return deltas;

    
}


export const getVolContainers = ()=>{
    var vols = [];
    vols.push(document.getElementsByClassName("btcVols"));
    vols.push(document.getElementsByClassName("ethVols"));
    vols.push(document.getElementsByClassName("kncVols"));
    vols.push(document.getElementsByClassName("bchVols"));
    vols.push(document.getElementsByClassName("zecVols"));
    vols.push(document.getElementsByClassName("solVols"));
    vols.push(document.getElementsByClassName("nmrVols"));
    vols.push(document.getElementsByClassName("mplVols"));
    vols.push(document.getElementsByClassName("ltcVols"));
    vols.push(document.getElementsByClassName("paxgVols"));
    vols.push(document.getElementsByClassName("rareVols"));
    vols.push(document.getElementsByClassName("linkVols"));
    return vols;
}


function appendTrends(deltaValues, volValues, allDeltas, allVols){
    var x = 0;
    while(x < deltaValues.length){
        var y = 0;
        while(y < allDeltas[x].length){
            if(deltaValues[x][y]===null){
                debugger;
            }
            allDeltas[x][y].innerText = deltaValues[x][y].toFixed(4);
            allVols[x][y].innerText = volValues[x][y].toFixed(4);
            y++;
        }
        x++;
    }
}


function formatTrends(allTrends){
    var deltaValues = [];
    var volValues = [];
    for(var x=0; x < allTrends.length; x++){
        //6 is the first delta values in the allTrends array
        var z = 5;
        var tempDelta = [];
        var tempVol = [];
        for(var y = 0; y < 6; y++){
            tempDelta.push(allTrends[x][y]);
            tempVol.push(allTrends[x][z]);
            z++;
        }
        deltaValues.push(tempDelta);
        volValues.push(tempVol);
        
    }
    return {
        deltaValues,
        volValues
    }
}