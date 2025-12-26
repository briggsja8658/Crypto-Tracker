const Crypto = require("crypto");
const RandomString = require("randomstring");
const secret = "123529345ui6ght6jweankldfs.nsadf```---][][{}{}<><><,,.,/,/,```";
const exportFunction = module.exports = {};

exportFunction.createHash = async(password)=>{
    tempHash = await Crypto.createHmac("sha256",secret);
    tempHash.update(password);
    password = doHash.digest("hex");
    return password
}


exportFunction.createDocID = async()=>{
    randomNumber = Math.floor(Math.random() * Math.floor(999999999999999999999));
    return randomNumber;
}