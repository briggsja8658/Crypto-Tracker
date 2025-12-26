"use strict";
export const createDiv = (attributeType, attributeString, newData)=>{
    var newDiv = document.createElement("div");
    if(attributeType === null || attributeString === null){
        newDiv.innerHTML = `${newData}`;
    }
    else if(typeof attributeType === "string"){
        newDiv.setAttribute(`${attributeType}`, `${attributeString}`);
        if(newData !== undefined && typeof newData === "string"){
            newDiv.innerHTML = `${newData}`;
        }
    }
    else if(typeof attributeType === "object"){
        let i =0; 
        while(i < attributeType.length){
            newDiv.setAttribute(`${attributeType[i]}`, `${attributeString[i]}`);
            i++;
        }
        if(newData !== undefined && typeof newData === "string"){
            newDiv.innerHTML = `${newData}`;
        }
    }
    return newDiv;
}


export const createSpan = (attributeType, attributeString, newData)=>{
    var newDiv = document.createElement("span");
    if(attributeType === null || attributeString === null){
        newDiv.innerHTML = `${newData}`;
    }
    else if(typeof attributeType === "string"){
        newDiv.setAttribute(`${attributeType}`, `${attributeString}`);
        if(newData !== undefined && typeof newData === "string"){
            newDiv.innerHTML = `${newData}`;
        }
    }
    else if(typeof attributeType === "object"){
        let i =0; 
        while(i < attributeType.length){
            newDiv.setAttribute(`${attributeType[i]}`, `${attributeString[i]}`);
            i++;
        }
        if(newData !== undefined && typeof newData === "string"){
            newDiv.innerHTML = `${newData}`;
        }
    }
    return newDiv;
}


export const createImg = (attributeType, attributeString, imgData)=>{
    var newImg = new Image();
    if(attributeType === null || attributeString === null){
        newImg.src = imgData;
    }
    else if(typeof attributeType === "string"){
        newImg.setAttribute(`${attributeType}`, `${attributeString}`);
        if(imgData !== undefined && typeof imgData === "string"){
            newImg.innerHTML = `${imgData}`;
        }
    }
    else if(typeof attributeType === "object"){
        let i =0; 
        while(i < attributeType.length){
            newImg.setAttribute(`${attributeType[i]}`, `${attributeString[i]}`);
            i++;
        }
        if(imgData !== undefined && typeof imgData === "string"){
            newImg.innerHTML = `${imgData}`;
        }
    }
    return newImg;
}


export const createATag = (attributeType, attributeString, newData) =>{
    if(typeof attributeType === "string"){
        var newATag = document.createElement("div");
        newATag.setAttribute(`${attributeType}`, `${attributeString}`);
        if(newData !== undefined && typeof newData === "string"){
            newATag.innerHTML = `${newData}`;
        }
    }
    else if(typeof attributeType === "object"){
        var newATag = document.createElement("div");
        let i =0; 
        while(i < attributeType.length){
            newATag.setAttribute(`${attributeType[i]}`, `${attributeString[i]}`);
            i++;
        }
        if(newData !== undefined && typeof newData === "string"){
            newATag.innerHTML = `${newData}`;
        }
    }
    return newATag;
}


export const showNotification = (text) =>{
    var notificationElm = document.getElementsByTagName("notification")[0];
    leftExtendAnimation(notificationElm);
    notificationElm.setAttribute("text", `${text}`);
    setTimeout(()=>{
        notificationElm.setAttribute("text", ``);
        leftExtendAnimation(notificationElm);
    }, 2500)
}