// Navigation functionality
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.app-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionName).classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
}

// Quiz functionality
const quizQuestions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink Text Markup Language"],
        correct: 0
    },
    {
        question: "Which CSS property is used to change text color?",
        options: ["font-color", "text-color", "color", "background-color"],
        correct: 2
    },
    {
        question: "What is the correct way to create a function in JavaScript?",
        options: ["function = myFunction() {}", "function myFunction() {}", "create myFunction() {}", "def myFunction() {}"],
        correct: 1
    },
    {
        question: "Which HTML element is used for the largest heading?",
        options: ["<heading>", "<h6>", "<h1>", "<header>"],
        correct: 2
    },
    {
        question: "What does CSS stand for?",
        options: ["Computer Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"],
        correct: 2
    },
    {
        question: "Which JavaScript method is used to add an element to the end of an array?",
        options: ["push()", "add()", "append()", "insert()"],
        correct: 0
    },
    {
        question: "What is the correct HTML element for inserting a line break?",
        options: ["<break>", "<lb>", "<br>", "<newline>"],
        correct: 2
    },
    {
        question: "Which CSS property is used to make text bold?",
        options: ["font-style", "text-weight", "font-weight", "text-style"],
        correct: 2
    },
    {
        question: "What does API stand for?",
        options: ["Application Programming Interface", "Advanced Programming Integration", "Automated Program Interaction", "Application Process Integration"],
        correct: 0
    },
    {
        question: "Which HTML attribute is used to define inline styles?",
        options: ["class", "style", "styles", "css"],
        correct: 1
    }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

function loadQuestion() {
    const question = quizQuestions[currentQuestionIndex];
    document.getElementById('question').textContent = question.question;
    document.getElementById('question-counter').textContent = `${currentQuestionIndex + 1} / ${quizQuestions.length}`;
    
    // Update progress bar
    const progressPercent = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
    document.getElementById('progress-fill').style.width = `${progressPercent}%`;
    
    // Load options
    const optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'quiz-option';
        optionElement.textContent = option;
        optionElement.onclick = () => selectAnswer(index, optionElement);
        optionsContainer.appendChild(optionElement);
    });
    
    document.getElementById('next-btn').disabled = true;
    selectedAnswer = null;
}

function selectAnswer(answerIndex, optionElement) {
    // Remove previous selections
    document.querySelectorAll('.quiz-option').forEach(opt => {
        opt.classList.remove('selected', 'correct', 'incorrect');
    });
    
    optionElement.classList.add('selected');
    selectedAnswer = answerIndex;
    
    // Show correct/incorrect
    const correctAnswer = quizQuestions[currentQuestionIndex].correct;
    document.querySelectorAll('.quiz-option').forEach((opt, index) => {
        if (index === correctAnswer) {
            opt.classList.add('correct');
        } else if (index === answerIndex && index !== correctAnswer) {
            opt.classList.add('incorrect');
        }
    });
    
    if (answerIndex === correctAnswer) {
        score++;
    }
    
    document.getElementById('next-btn').disabled = false;
}

function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < quizQuestions.length) {
        loadQuestion();
    } else {
        showQuizResult();
    }
}

function showQuizResult() {
    document.getElementById('quiz-body').style.display = 'none';
    document.querySelector('.quiz-header').style.display = 'none';
    
    const scorePercent = Math.round((score / quizQuestions.length) * 100);
    document.getElementById('final-score').textContent = 
        `You scored ${score} out of ${quizQuestions.length} questions (${scorePercent}%)`;
    
    document.getElementById('quiz-result').style.display = 'block';
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;
    
    document.getElementById('quiz-body').style.display = 'block';
    document.querySelector('.quiz-header').style.display = 'block';
    document.getElementById('quiz-result').style.display = 'none';
    
    loadQuestion();
}

// Carousel functionality
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.carousel-slide');
const indicators = document.querySelectorAll('.carousel-indicator');

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    slides[index].classList.add('active');
    indicators[index].classList.add('active');
}

function changeSlide(direction) {
    currentSlideIndex += direction;
    
    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    }
    
    showSlide(currentSlideIndex);
}

function goToSlide(index) {
    currentSlideIndex = index;
    showSlide(currentSlideIndex);
}

// Auto-advance carousel
setInterval(() => {
    changeSlide(1);
}, 4000);

// Weather App functionality
async function getWeather() {
    const cityInput = document.getElementById('city-input');
    const city = cityInput.value.trim();
    
    if (!city) {
        alert('Please enter a city name');
        return;
    }
    
    const loading = document.getElementById('weather-loading');
    const weatherDisplay = document.getElementById('weather-display');
    
    loading.style.display = 'block';
    weatherDisplay.style.display = 'none';
    
    try {
        // Using OpenWeatherMap API (you need to get a free API key)
        const apiKey = 'YOUR_API_KEY_HERE'; // Replace with your API key
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        
        if (!response.ok) {
            throw new Error('Weather data not found');
        }
        
        const data = await response.json();
        displayWeather(data);
        
    } catch (error) {
        console.error('Error:', error);
        // Fallback to demo data
        displayDemoWeather(city);
    }
}

function displayWeather(data) {
    const loading = document.getElementById('weather-loading');
    const weatherDisplay = document.getElementById('weather-display');
    
    loading.style.display = 'none';
    weatherDisplay.style.display = 'block';
    
    const weatherIcons = {
        'clear sky': '☀️',
        'few clouds': '⛅',
        'scattered clouds': '☁️',
        'broken clouds': '☁️',
        'shower rain': '🌦️',
        'rain': '🌧️',
        'thunderstorm': '⛈️',
        'snow': '❄️',
        'mist': '🌫️'
    };
    
    const icon = weatherIcons[data.weather[0].description] || '🌤️';
    
    weatherDisplay.innerHTML = `
        <div class="weather-icon">${icon}</div>
        <h3>${data.name}, ${data.sys.country}</h3>
        <div class="weather-temp">${Math.round(data.main.temp)}°C</div>
        <p style="font-size: 1.2rem; margin-bottom: 1rem; text-transform: capitalize;">
            ${data.weather[0].description}
        </p>
        <div class="weather-info">
            <div class="weather-item">
                <strong>Feels Like</strong>
                ${Math.round(data.main.feels_like)}°C
            </div>
            <div class="weather-item">
                <strong>Humidity</strong>
                ${data.main.humidity}%
            </div>
            <div class="weather-item">
                <strong>Wind Speed</strong>
                ${Math.round(data.wind.speed * 3.6)} km/h
            </div>
            <div class="weather-item">
                <strong>Pressure</strong>
                ${data.main.pressure} hPa
            </div>
        </div>
    `;
}

function displayDemoWeather(city) {
    const loading = document.getElementById('weather-loading');
    const weatherDisplay = document.getElementById('weather-display');
    
    loading.style.display = 'none';
    weatherDisplay.style.display = 'block';
    
    // Demo weather data
    const demoData = {
        city: city,
        temp: Math.floor(Math.random() * 25) + 10,
        description: ['Clear sky', 'Few clouds', 'Light rain', 'Partly cloudy'][Math.floor(Math.random() * 4)],
        humidity: Math.floor(Math.random() * 40) + 40,
        windSpeed: Math.floor(Math.random() * 15) + 5,
        pressure: Math.floor(Math.random() * 50) + 1000
    };
    
    const weatherIcons = {
        'Clear sky': '☀️',
        'Few clouds': '⛅',
        'Light rain': '🌧️',
        'Partly cloudy': '⛅'
    };
    
    weatherDisplay.innerHTML = `
        <div class="weather-icon">${weatherIcons[demoData.description]}</div>
        <h3>${demoData.city}</h3>
        <div class="weather-temp">${demoData.temp}°C</div>
        <p style="font-size: 1.2rem; margin-bottom: 1rem;">
            ${demoData.description}
        </p>
        <div class="weather-info">
            <div class="weather-item">
                <strong>Humidity</strong>
                ${demoData.humidity}%
            </div>
            <div class="weather-item">
                <strong>Wind Speed</strong>
                ${demoData.windSpeed} km/h
            </div>
            <div class="weather-item">
                <strong>Pressure</strong>
                ${demoData.pressure} hPa
            </div>
        </div>
        <p style="margin-top: 1rem; font-size: 0.9rem; opacity: 0.8;">
            ⚠️ Demo data - Add API key for real weather
        </p>
    `;
}

// Joke App functionality
async function getRandomJoke() {
    showJokeLoading();
    try {
        const response = await fetch('https://official-joke-api.appspot.com/random_joke');
        const joke = await response.json();
        displayJoke(`${joke.setup} ${joke.punchline}`);
    } catch (error) {
        displayJoke("Why don't scientists trust atoms? Because they make up everything! 😄");
    }
}

async function getProgrammingJoke() {
    showJokeLoading();
    try {
        const response = await fetch('https://official-joke-api.appspot.com/jokes/programming/random');
        const jokes = await response.json();
        const joke = jokes[0];
        displayJoke(`${joke.setup} ${joke.punchline}`);
    } catch (error) {
        displayJoke("Why do programmers prefer dark mode? Because light attracts bugs! 🐛💻");
    }
}

async function getDadJoke() {
    showJokeLoading();
    try {
        const response = await fetch('https://icanhazdadjoke.com/', {
            headers: {
                'Accept': 'application/json'
            }
        });
        const data = await response.json();
        displayJoke(data.joke);
    } catch (error) {
        displayJoke("I told my wife she was drawing her eyebrows too high. She looked surprised! 😮👨");
    }
}

function showJokeLoading() {
    document.getElementById('joke-display').style.display = 'none';
    document.getElementById('joke-loading').style.display = 'block';
}

function displayJoke(joke) {
    document.getElementById('joke-loading').style.display = 'none';
    document.getElementById('joke-display').style.display = 'flex';
    document.querySelector('.joke-text').textContent = joke;
}

// Allow Enter key for weather search
document.getElementById('city-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        getWeather();
    }
});

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    loadQuestion();
});