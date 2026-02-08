# 🌤️ Weather App - Météo Maroc

A beautiful and modern weather application built with React that provides real-time weather information and 3-day forecasts for Moroccan cities. Features an elegant gradient UI with smooth animations and an intuitive user experience.

## ✨ Features

- **Real-Time Weather Data**: Get current weather conditions for any city
- **3-Day Forecast**: View weather predictions for the next 3 days
- **Moroccan Cities Quick Access**: One-click weather check for major Moroccan cities
- **Beautiful UI/UX**: Gradient background with glassmorphism effects
- **Smooth Animations**: Floating weather icons and transition effects
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Weather Icons**: Dynamic emoji icons based on weather conditions
- **Detailed Information**: Temperature, wind speed, and weather descriptions
- **Search Functionality**: Enter any city name to get weather data
- **Keyboard Support**: Press Enter to search

## 🎨 UI Highlights

- **Glassmorphism Design**: Modern frosted glass effect cards
- **Gradient Backgrounds**: Purple-themed gradient (667eea to 764ba2)
- **Animated Icons**: Floating weather icons with smooth animations
- **Hover Effects**: Interactive cards with transform animations
- **Backdrop Blur**: Professional blur effects for depth
- **Responsive Layout**: Bootstrap grid system for all screen sizes

## 🛠️ Technologies Used

- **React.js** - Frontend library for building user interfaces
- **Bootstrap 5** - CSS framework for responsive design
- **Axios** - HTTP client for API requests
- **GoWeather API** - Free weather data API (https://goweather.herokuapp.com)
- **CSS3** - Custom animations and styling
- **JavaScript ES6+** - Modern JavaScript features

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository:**
```bash
git clone https://github.com/TaouilAnass/Weather-App.git
cd Weather-App
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm start
```

4. **Open your browser:**
```
http://localhost:3000
```

The app will automatically reload when you make changes to the code.

## 🗂️ Project Structure

```
weather_app_api/
├── node_modules/
├── public/
│   ├── images/              # Weather condition images
│   │   ├── Clear.png
│   │   ├── Partly cloudy.png
│   │   ├── Light rain.png
│   │   ├── rain.png
│   │   ├── Sunny.png
│   │   └── sunset.jpg
│   ├── favicon.ico
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── App.js              # Main application component
│   ├── App.css             # Application styles
│   ├── index.js            # React entry point
│   ├── index.css           # Global styles
│   └── logo.svg
├── package.json
└── README.md
```

## 🌍 Moroccan Cities Coverage

The app includes quick access buttons for major Moroccan cities:
- Al Hoceima
- Nador
- Fes
- Ifrane
- Meknes
- Rabat
- Casablanca
- Marrakech
- Tangier

## 💡 Usage

1. **Search by City Name:**
   - Type any city name in the search box
   - Press Enter or click the "Rechercher" button
   - View current weather and 3-day forecast

2. **Quick City Selection:**
   - Click any of the quick access city buttons
   - Weather data loads automatically

3. **View Weather Details:**
   - **Temperature**: Current temperature reading
   - **Wind Speed**: Current wind conditions
   - **Description**: General weather description
   - **3-Day Forecast**: Temperature and wind predictions

## 🎯 Key Features Breakdown

### Weather Icons
The app dynamically displays weather emoji icons based on conditions:
- ☀️ - Sunny/Clear skies
- ☁️ - Cloudy conditions
- 🌧️ - Rainy weather
- ❄️ - Snowy conditions
- ⛈️ - Stormy weather
- 🌤️ - Partly cloudy (default)

### Animations
- **Floating Icons**: Weather icons gently float up and down
- **Card Hover Effects**: Cards lift on hover with smooth transitions
- **Fade In**: Weather data fades in smoothly
- **Pulse Effect**: Empty state icon pulses to attract attention
- **Button Transforms**: Interactive button scaling on hover

### Responsive Breakpoints
- **Desktop**: Full layout with side-by-side weather display
- **Tablet**: Adjusted spacing and font sizes
- **Mobile**: Stacked layout optimized for small screens

## 🔧 API Integration

The app uses the **GoWeather API** for fetching weather data:

**Endpoint:** `https://goweather.herokuapp.com/weather/{city}`

**Response Format:**
```json
{
  "temperature": "+25 °C",
  "wind": "15 km/h",
  "description": "Partly cloudy",
  "forecast": [
    {
      "day": "1",
      "temperature": "+26 °C",
      "wind": "12 km/h"
    }
  ]
}
```

## 🚀 Build for Production

To create an optimized production build:

```bash
npm run build
```

This will create a `build` folder with optimized files ready for deployment.

## 📱 Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Deploy!

### Deploy to GitHub Pages
```bash
npm install gh-pages --save-dev
```

Add to `package.json`:
```json
"homepage": "https://TaouilAnass.github.io/Weather-App",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

Then run:
```bash
npm run deploy
```

## 🎨 Customization

### Change Color Scheme
Modify the gradient colors in the inline CSS:
```javascript
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Add More Cities
Update the `moroccanCities` array in `App.js`:
```javascript
const moroccanCities = ['City1', 'City2', 'City3'];
```

### Change Weather API
Replace the API endpoint in the `searchWeather` function:
```javascript
const API = `your-api-endpoint/${ville}`;
```

## 🐛 Error Handling

The app includes comprehensive error handling:
- Empty search validation
- API request error handling
- User-friendly error messages
- Loading states during data fetching

## 📝 Future Enhancements

- [ ] Add geolocation support for automatic city detection
- [ ] Implement weather maps and radar
- [ ] Add hourly forecast view
- [ ] Include air quality index
- [ ] Support multiple languages
- [ ] Add weather alerts and notifications
- [ ] Implement dark/light theme toggle
- [ ] Save favorite cities
- [ ] Add weather comparison feature
- [ ] Include sunrise/sunset times

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Anass Taouil**
- GitHub: [@TaouilAnass](https://github.com/TaouilAnass)

## 🙏 Acknowledgments

- **GoWeather API** for providing free weather data
- **Bootstrap** for the responsive framework
- **React** team for the amazing library
- Weather emoji icons from Unicode standard

## 📧 Contact

For questions, suggestions, or feedback:
- Open an issue in the GitHub repository
- Contact me directly through GitHub

---

⭐ If you find this project useful, please give it a star!

🌤️ Stay informed about the weather in Morocco with this beautiful app!
