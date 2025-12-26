const exportFunction = module.exports = {};
const oneMinInMS = 60000;
const halfMinInMS = 30000;


exportFunction.msToDayMonthMin = (timeMS)=>{
    days = Math.floor(timeMS / (1000 * 60 * 60 * 24));
    hours = Math.floor((timeMS % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    minutes = Math.floor((timeMS % (1000 * 60 * 60)) / (1000 * 60));
    timeString = `${days} days, ${hours} hours and ${minutes} minutes`;
    return timeString;
}


exportFunction.sanitizeTimeMS = (timeRaw)=>{
    timeMS = timeRaw * 1000; //If the time that was given in the csv file is in unix time and not ms. Then convert the number
    return timeMS;
}


exportFunction.fullMinMS = (timeMS)=>{
    minID = getOneMinID(); //Get the id of the last min
    lastID = null; //variable to track the last ID. This will be used to see if the time in ms is closer to this or the current ms id.
    
    while(minID > timeMS){
        lastID = minID;
        minID -= oneMinInMS;
    }

    timeDiff = timeMS % minID;
    if(timeDiff === 0){
        return 0;
    }
    else if(timeDiff > halfMinInMS){
        return lastID;
    }
    else if(timeDiff < halfMinInMS){
        return minID;
    }
    else if(timeDiff === halfMinInMS){
        return minID;
    }
    else{
        return 1; //This is an error
    }
}


function getOneMinID(){
    timeNow = Date.now();
    timeDiff = timeNow % oneMinInMS;
    minID = timeNow - timeDiff;
    return minID;
}