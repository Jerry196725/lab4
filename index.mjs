import express from 'express';
import fetch from 'node-fetch';
const planets = (await import('npm-solarsystem')).default;

const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));

// Root route with random background image
app.get('/', async(req, res) => {
    let apiKey = "7756a1e81f817c186cf57294e1c19b37b49c54b8f34e7c499ee0ce5cd86cd16e";
    let url = `https://api.unsplash.com/photos/random/?client_id=${apiKey}&featured=true&query=solar-system`;
    try {
        let response = await fetch(url);
        let data = await response.json();
        let randomImage = data.urls.full;
        res.render("index", {randomImage});
    } catch (error) {
        console.error("Error fetching image:", error);
        res.render("index", {randomImage: "/img/solar-system.jpg"});
    }
});

// Mercury route
app.get('/mercury', (req, res) => {
    let planetMercury = planets.getMercury();
    res.render('mercury', {planetMercury});
});

// Venus route
app.get('/venus', (req, res) => {
    let planetVenus = planets.getVenus();
    res.render('venus', {planetVenus});
});

// Earth route
app.get('/earth', (req, res) => {
    let planetEarth = planets.getEarth();
    res.render('earth', {planetEarth});
});

// Mars route
app.get('/mars', (req, res) => {
    let planetMars = planets.getMars();
    res.render('mars', {planetMars});
});

// Jupiter route
app.get('/jupiter', (req, res) => {
    let planetJupiter = planets.getJupiter();
    res.render('jupiter', {planetJupiter});
});

// Saturn route
app.get('/saturn', (req, res) => {
    let planetSaturn = planets.getSaturn();
    res.render('saturn', {planetSaturn});
});

// Uranus route
app.get('/uranus', (req, res) => {
    let planetUranus = planets.getUranus();
    res.render('uranus', {planetUranus});
});

// Neptune route
app.get('/neptune', (req, res) => {
    let planetNeptune = planets.getNeptune();
    res.render('neptune', {planetNeptune});
});

// NASA Picture of the Day route
app.get('/nasa', async(req, res) => {
    let nasaApiKey = "DEMO_KEY"; // Replace with your own NASA API key from https://api.nasa.gov/
    let nasaUrl = `https://api.nasa.gov/planetary/apod?api_key=${nasaApiKey}`;
    
    try {
        let response = await fetch(nasaUrl);
        let data = await response.json();
        res.render('nasa', {
            title: data.title,
            date: data.date,
            explanation: data.explanation,
            imageUrl: data.url,
            mediaType: data.media_type
        });
    } catch (error) {
        console.error("Error fetching NASA APOD:", error);
        res.render('nasa', {
            title: "Error",
            date: "",
            explanation: "Unable to fetch NASA's Picture of the Day. Please try again later.",
            imageUrl: "",
            mediaType: "image"
        });
    }
});

app.listen(3000, () => {
    console.log('server started on http://localhost:3000');
});