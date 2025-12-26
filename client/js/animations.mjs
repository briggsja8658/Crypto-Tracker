"use strict";

export const slideOutListner = ()=>{
    var slideOuts = document.getElementsByClassName("slideOut");
    for(let i =0; i < slideOuts.length; i++){
        slideOuts[i].addEventListener("click", (event)=>{
            event.cancelBubble = true;
            slideOutAnimation(slideOut);
        });
    }
}


export const slideOutAnimation = (currentElm)=>{
    var container = currentElm.parentNode;
    var containerHeight = container.clientHeight;
    var elmHeight = currentElm.clientHeight;
    if(currentElm.classList.contains("open") === true){
        currentElm.animate([
            { height : `${containerHeight - elmHeight}px` },
            { height : `${0}px` }
        ], { duration : 100 });
        setTimeout(() => { 
            currentElm.classList.remove("open"); 
            currentElm.classList.add("hidden"); 
        }, 95 );
    }
    else if(currentElm.classList.contains("open") === false){
        currentElm.classList.remove("hidden"); 
        currentElm.animate([
            { height : `${0}px` },
            { height : `${containerHeight - elmHeight}px` }
        ], { duration : 100 });

        currentElm.classList.add("open");
    }
}


export const slideAndFadeAnimation = (currentElm)=>{
    if(currentElm.classList.contains("open") === true){
        var elmHeight = currentElm.clientHeight;
        currentElm.animate(
            [
                { opacity : 1 },
                { opacity : .2 },
                { opacity : .1 },
                { opacity : 0 },
            ], 
            { 
                duration : 100,
                fill : "forwards"
            }
        );

        currentElm.animate(
            [
                { height : `${elmHeight}px` },
                { height : `${0}px` }
            ], 
            { 
                duration : 200
            }
        );

        setTimeout(() => { 
            currentElm.classList.remove("open"); 
            currentElm.classList.add("hidden"); 
        }, 200 );
    }
    else if(currentElm.classList.contains("open") === false){
        currentElm.classList.remove("hidden"); 
        var elmHeight = currentElm.clientHeight;

        currentElm.animate([
            { height : `${0}px` },
            { height : `${elmHeight}px` }
        ], { duration : 200 });
        
        currentElm.animate(
            [
                { opacity : 0 },
                { opacity : 0.1 },
                { opacity : 0.2 },
                { opacity : 1 }
            ], 
            { 
                duration : 400,
                fill : "forwards" 
            }
        );
        
        currentElm.classList.add("open");
    }
}


export const leftExtendAnimation = (textElm)=>{
    var alertContainer = textElm.parentNode;
    var screenWidth = screen.width;

    if(alertContainer.classList.contains("open") === true){
        if(screenWidth < 500){
            alertContainer.animate(
                [
                    { opacity : 1, width : `${60}%`, left  : `${40}%` },
                    { opacity : .2, width : `${4}%`, left : `${50}%`},
                    { opacity : .1 },
                    { opacity : 0, width : `${0}px`, left  : `${100}%` }
                ], 
                { 
                    duration : 400,
                    fill : "forwards"
                }
            );
        }
        else if(screenWidth >= 500 && screenWidth < 1000){
            alertContainer.animate(
                [
                    { opacity : 1, width : `${40}%`, left  : `${60}%` },
                    { opacity : .2, width : `${4}%`, left : `${50}%`},
                    { opacity : .1 },
                    { opacity : 0, width : `${0}px`, left  : `${100}%` }
                ], 
                { 
                    duration : 400,
                    fill : "forwards"
                }
            );
        }
        else if(screenWidth >= 1000){
            alertContainer.animate(
                [
                    { opacity : 1, width : `${20}%`, left  : `${80}%` },
                    { opacity : .2, width : `${4}%`, left : `${50}%`},
                    { opacity : .1 },
                    { opacity : 0, width : `${0}px`, left  : `${100}%` }
                ], 
                { 
                    duration : 400,
                    fill : "forwards"
                }
            );
        }

        setTimeout(() => { 
            alertContainer.classList.remove("open"); 
            alertContainer.classList.add("hidden"); 
        }, 395 );
    }
    else if(alertContainer.classList.contains("open") === false){
        alertContainer.classList.remove("hidden"); 
        if(screenWidth < 500){
            alertContainer.animate([
                { width : `${0}px`, opacity : 0, left : `${100}%`},
                { opacity : .1 },
                { width : `${4}%`, opacity : .2, left : `${96}%` },
                { width : `${60}%`, opacity : 1, left : `${40}%`},
            ], { 
                duration : 400, 
                fill : "forwards" 
            });
        }
        else if(screenWidth >= 500 && screenWidth < 1000){
            alertContainer.animate([
                { width : `${0}px`, opacity : 0, left : `${100}%`},
                { opacity : .1 },
                { width : `${4}%`, opacity : .2, left : `${96}%` },
                { width : `${40}%`, opacity : 1, left : `${60}%`},
            ], { 
                duration : 400, 
                fill : "forwards" 
            });
        }
        else if(screenWidth >= 1000){
            alertContainer.animate([
                { width : `${0}px`, opacity : 0, left : `${100}%`},
                { opacity : .1 },
                { width : `${4}%`, opacity : .2, left : `${96}%` },
                { width : `${30}%`, opacity : 1, left : `${70}%`},
            ], { 
                duration : 400, 
                fill : "forwards" 
            });
        }

        
        
        
        alertContainer.classList.add("open");
    }
}