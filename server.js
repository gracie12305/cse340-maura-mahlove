import express from 'express';

import session from 'express-session';


import { fileURLToPath } from 'url';
import path from 'path';

import { testConnection } from './src/model/db.js';

import flash from './src/middleware/flash.js';

import categoryRoute from './src/routes/categoryRoute.js';
import organizationRoute from './src/routes/organizationRoute.js';
import projectRoute from './src/routes/projectRoute.js';
import userRoute from './src/routes/userRoute.js';



const NODE_ENV = process.env.NODE_ENV?.toLowerCase() ||
    'production';
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

const SESSION_SECRET = process.env.SESSION_SECRET;


app.set('view engine', 'ejs');

// Tell Express where to find your templates
app.set('views', path.join(__dirname, 'src/views'));


/**
 * Configure Express middleware
 */
// Set up session management
app.use(session({
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 60 * 60 * 1000 } // Session expires after 1 hour of inactivity
}));

// Use flash message middleware
app.use(flash);



// Allow Express to receive and process common POST data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


//Serve static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// Middleware to log all incoming requests
app.use((req, res, next) => {
    if (NODE_ENV === 'development') {
        console.log(`${req.method} ${req.url}`);
    }
    next(); // Pass control to the next middleware or route
});

// Middleware to make NODE_ENV available to all templates
app.use((req, res, next) => {
    res.locals.isLoggedIn = false; // Default to false
    
    if (req.session && req.session.user) {
        res.locals.isLoggedIn = true;
    }

    res.locals.user = req.session.user || null;


    res.locals.NODE_ENV = NODE_ENV; // Make NODE_ENV available in templates
    next();
});

app.use('/', categoryRoute);
app.use('/', organizationRoute);
app.use('/', projectRoute);
app.use('/', userRoute);

/**
 * Routes
 */
app.get('/', async (req, res) => {
    const title = 'Home';
    res.render('home', { title });
});

app.use((req, res) => {
    res.status(404).render('404', { title: 'Page Not Found' });
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).render('500', { title: 'Internal Server Error' });
});


// Set EJS as the templating engine


app.listen(PORT, async () => {

    try {
        await testConnection();
        console.log(`Server is running at http://127.0.0.1:${PORT}`);
        console.log(`Environment: ${NODE_ENV}`);
    } catch (error) {
        console.error('Failed to connect to the database:', error.message);
        process.exit(1);
    }
});