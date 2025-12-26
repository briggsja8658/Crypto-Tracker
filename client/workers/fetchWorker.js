this.onmessage = (message) => {
    let { path, method, jsonData } = message.data;
    fetch(`${path}`, {
        mode : "cors",
        method : `${method}`,
        headers : {
            "Content-Type" : "application/json"
        },
        body: JSON.stringify(jsonData)
    })
    .then((responseData) => {
        console.log(responseData);
        responseData.json()
        .then((parsedData)=>{
            console.log(parsedData);
            postMessage(parsedData);
        });
    });
}