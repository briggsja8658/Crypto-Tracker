//Call in dependencies
const HTTPS = require("https");
const FS = require("fs");//FS is file system
const Cluster = require("cluster");
const Process = require("process");
const OS = require("os");
const Express = require("express");
const App = Express();
App.use(Express.json()); //Allow express to parse JSON
const MongoConnect = require("./models/db/dbConfig");
MongoConnect.open();
require('dotenv').config();




//Configurations
const port = 3789;
App.set('view engine', 'ejs');
const cpuCores = OS.cpus().length; //Get the cpu cores


//Cors
App.use((req, res, next)=>{
    res.header("Access-Control-Allow-Origin", `https://localhost:${port}`);
    res.header("Access-Control-Allow-Headers", 
        "Origin, X-Requested-With, Content-Type, Accept, Authorization");
    if(req.method === "OPTIONS"){
        res.header("Access-Control-Allow-Methods", "GET, POST, DELETE, PATCH, PUT");
        return res.status(200).json({});
    }
    next();
});


//Set up static file routes
App.use("/js", Express.static("client/js"));
App.use("/worker", Express.static("client/workers"));
App.use("/style", Express.static("client/styles"));
App.use("/img", Express.static("client/images"));


//Set Controllers
//Long term and data
CandleController = require("./controllers/candleController");
DBMan = require("./controllers/dbMan");


//Set Routes
App.use("/", CandleController);
App.set('views', './views');


HTTPS.createServer({
    key : FS.readFileSync('keys/server.key'),
    cert : FS.readFileSync('keys/server.crt'),
    passphrase : String(process.env.serverPass)
}, App)
.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
});

process.on("unhandledRejection", (error) =>{
    console.log(`Unhandled Rejection\n\n${error}\n\n${error.stack}`);
    // server.close(()=>{
    //     process.exit(1);
    // });
    //process.exit(1);
});

process.on("unchaughtException", (error) =>{
    console.log(`Unhandled Rejection\n\n${error}\n\n${error.stack}`);
    // server.close(()=>{
    //     process.exit(1);
    // });
    //process.exit(1);
});


// setInterval(()=>{
//     memoryAmount = process.memoryUsage();
//     console.log(`\n\nMemory usage : ${(memoryAmount.heapTotal / 1024 /1024 * 100) / 100} MB\n\n`);
// }, 5000);


