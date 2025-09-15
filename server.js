const express = require('express');//we installed express using npm previously and we are indicating that it would be used here
const app = express(); //this assigns express to the variable "app" - anything else can be used.
const bodyParser = require('body-parser');//body-parser makes it easier to deal with request content by making it easier to use
const dotenv = require('dotenv').config();//indicates we would be using .env
const morgan = require('morgan');//this logs requests so you can easily troubleshoot
const connectMongo = require('./server/database/connect');//requires connect.js file
const PORT = process.env.PORT || 3100; //uses either what's in our env or 3100 as our port (you can use any unused port)


app.set('view engine', 'ejs');//Put before app.use, etc. Lets us use EJS for views
//use body-parser to parse requests
app.use(bodyParser.urlencoded({ extended: true }));
//indicates which is the folder where static files are served from
app.use(express.static('assets'));
//use morgan to log http requests
app.use(morgan('tiny'));

//connect to Database
connectMongo();

//load the routes
app.use('/', require('./server/routes/routes'));//Pulls the routes file whenever this is loaded

// Error handling middleware
const { notFound, errorHandler, renderErrorPage } = require('./server/middleware/errorHandler');

// Handle 404 errors
app.use(notFound);

// Handle other errors
app.use(renderErrorPage);

const server = app.listen(PORT, function () {//specifies port to listen on
	console.log('listening on ' + PORT);
	console.log(`Welcome to the Drug Monitor App at http://localhost:${PORT}`);
})

// Handle server errors
server.on('error', (err) => {
	if (err.code === 'EADDRINUSE') {
		console.log(`Port ${PORT} is already in use. Trying to kill existing process...`);
		// Try to kill the process using the port
		const { exec } = require('child_process');
		exec(`netstat -ano | findstr :${PORT}`, (error, stdout) => {
			if (stdout) {
				const lines = stdout.trim().split('\n');
				const pids = new Set();
				lines.forEach(line => {
					const parts = line.trim().split(/\s+/);
					if (parts.length > 4) {
						const pid = parts[4];
						if (pid && pid !== '0') {
							pids.add(pid);
						}
					}
				});

				pids.forEach(pid => {
					exec(`taskkill /PID ${pid} /F`, (err) => {
						if (!err) {
							console.log(`Killed process ${pid}`);
						}
					});
				});

				// Wait a bit then retry
				setTimeout(() => {
					console.log('Retrying to start server...');
					server.listen(PORT);
				}, 2000);
			}
		});
	} else {
		console.error('Server error:', err);
	}
});

// Graceful shutdown
process.on('SIGTERM', () => {
	console.log('SIGTERM received, shutting down gracefully');
	server.close(() => {
		console.log('Process terminated');
		process.exit(0);
	});
});

process.on('SIGINT', () => {
	console.log('SIGINT received, shutting down gracefully');
	server.close(() => {
		console.log('Process terminated');
		process.exit(0);
	});
});