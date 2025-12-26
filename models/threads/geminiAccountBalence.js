process.on("message", async()=>{
    const HTTPS = require("https");
    const Crypto = require("crypto");
    require("dotenv").config();
    
    // Replace API_KEY and API_SECRET with your Gemini API key and secret
    const apiKey = `${process.env.apiKey}`;
    const apiHash = `${process.env.apiHash}`;
    
    
    //Create the payload
    const payloadBase64 = Buffer.from(
        JSON.stringify({
            request: "/v1/balances",
            nonce: Date.now(),
            account : "primary"
        }))
        .toString("base64");
        
    // Sign the request
    const signature = await Crypto.createHmac("sha384", apiHash)
        .update(payloadBase64)
        .digest("hex");
    
    // Set the request options
    const options = {
        hostname: "api.gemini.com",
        path: "/v1/balances",
        method: "POST",
        headers: {
            "Content-Type": "text/plain",
            "X-GEMINI-APIKEY" : `${apiKey}`,
            "X-GEMINI-PAYLOAD" : `${payloadBase64}`,
            "X-GEMINI-SIGNATURE" : `${signature}`,
        },
    };
    
    // Make the request
    HTTPS.get(options, (res) => {
        res.setEncoding("utf8");
        let marketStatus = "";
        res.on("data", (chunk) => {
            marketStatus += chunk;
        });
        res.on("end", ()=>{
            
            process.send(marketStatus);
        });
    });
});