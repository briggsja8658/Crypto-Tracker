"use strict";
const indexDBName = "coinDataDB";

export const createIndexDB = () => {
	var CoinDataIDB = window.indexedDB.open(indexDBName, 3); //3 is the version number

	CoinDataIDB.onupgradeneeded = (event) => { //Only runs on creation
		const coinDataDB = event.target.result;
		btcStore = createDataStore("btc", coinDataDB);
		ethStore = createDataStore("eth", coinDataDB);
		bchStore = createDataStore("bch", coinDataDB);
		zecStore = createDataStore("zec", coinDataDB);
		solStore = createDataStore("sol", coinDataDB);
		nmrStore = createDataStore("nmr", coinDataDB);
		mplStore = createDataStore("mpl", coinDataDB);
		ltcStore = createDataStore("ltc", coinDataDB);
		paxgStore = createDataStore("paxg", coinDataDB);
		rareStore = createDataStore("rare", coinDataDB);
		linkStore = createDataStore("link", coinDataDB);
	};
}


export const insertData = (coinData, market) => {
	var CoinDataIDB = window.indexedDB.open(indexDBName, 3); //3 is the version number
	CoinDataIDB.onsuccess = (event) => {
		const db = event.target.result;
		const transaction = db.transaction([market], 'readwrite');
		const store = transaction.objectStore(market);
		const addRequest = store.add({ 
			"_id": coinData._id,
			"timeMS": coinData.timeMS,
			"openingPrice": coinData.openingPrice,
			"closingPrice": coinData.closingPrice,
			"highPrice": coinData.highPrice,
			"lowPrice": coinData.lowPrice,
			"tradingVolume": coinData.tradingVolume,
			"maxDelta": coinData.maxDelta,
			"averageDelta": coinData.averageDelta,
			"marketType": coinData.marketType
		 });

		addRequest.onsuccess = () => {
			console.log(`Data added to IndexedDB\n${coinData}`);
		};

		addRequest.onerror = () => {
			console.error('Error adding data to IndexedDB');
		};
	};

	CoinDataIDB.onerror = (event) => {
		console.error('Error opening IndexedDB:', event.target.error);
	};
}


function createDataStore(market, coinDataDB) {
	currentDataStore = coinDataDB.createObjectStore(`${market}`, { keyPath: 'id', autoIncrement: true });
	currentDataStore.createIndex("_id", "_id", { unique: true });
	currentDataStore.createIndex("timeMS", "timeMS", { unique: true });
	currentDataStore.createIndex("openingPrice", "openingPrice", { unique: false });
	currentDataStore.createIndex("closingPrice", "closingPrice", { unique: false });
	currentDataStore.createIndex("highPrice", "highPrice", { unique: false });
	currentDataStore.createIndex("lowPrice", "lowPrice", { unique: false });
	currentDataStore.createIndex("tradingVolume", "tradingVolume", { unique: false });
	currentDataStore.createIndex("maxDelta", "maxDelta", { unique: false });
	currentDataStore.createIndex("averageDelta", "averageDelta", { unique: false });
	currentDataStore.createIndex("marketType", "marketType", { unique: false });
	return currentDataStore;
}
