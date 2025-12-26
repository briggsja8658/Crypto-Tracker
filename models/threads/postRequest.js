process.on("message", (message) => {
	const HTTP = require('http');

	const options = {
		protocol: "http:",
		host: `127.0.0.1`,
		port : 4567,
		path : `/${message.path}`,
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		}
	};

	const req = HTTP.request(options, (res) => {
		res.setEncoding('utf8');
		var dataCollection = "";
		res.on('data', (dataChunk) => {
			dataCollection += dataChunk;
		});
		res.on("end", () => {
			process.send(dataCollection);
		});
	});

	req.on('error', error => {
		console.error(error);
	});

	req.write(JSON.stringify({ "data": message.data, "market":message.market}));
	req.end();
	
})
