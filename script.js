const mockForecast = {
    miami: [
        {
            date: "Oct 15th, 2025",
            weather: "Rainy",
            temp: "85F",
            humidity: "20%"
        },
        {
            date: "Oct 16th, 2025",
            weather: "Windy",
            temp: "75F",
            humidity: "50%"
        },
        {
            date: "Oct 17th, 2025",
            weather: "Sunny",
            temp: "70F",
            humidity: "70%"
        }
    ],
    sunrise: [
        {
            date: "Oct 15th, 2025",
            weather: "Cloudy",
            temp: "85F",
            humidity: "20%"
        },
        {
            date: "Oct 16th, 2025",
            weather: "Cold",
            temp: "75F",
            humidity: "20%"
        },
        {
            date: "Oct 17th, 2025",
            weather: "Snowy",
            temp: "40F",
            humidity: "10%"
        }
    ],
    weston: [
        {
            date: "Oct 15th, 2025",
            weather: "Clear",
            temp: "73F",
            humidity: "20%"
        },
        {
            date: "Oct 16th, 2025",
            weather: "Sunny",
            temp: "80F",
            humidity: "20%"
        },
        {
            date: "Oct 17th, 2025",
            weather: "Sunny",
            temp: "87F",
            humidity: "10%"
        }
    ],
}


let forecastData = null // the current forecast we have
let dya = 1 //index of the day we're on 

//Step 0: Buttons

document.addEventListener('DOMContentLoaded', () => {
    const getWeatherButton = document.getElementById('weather-button')
        getWeatherButton.addEventListener('click', () => handleSubmit())

        const nextButton = document.getElementById('next-button')
        nextButton = document.addEventListener('click', () => handleNext())

        const prevButton = document.getElementById('prev-button')
        prevButton = document.addEventListener('click', () => handlePrev())

        requestNotificationPermission() //The user will ask the notification

})

//step 1
const handleSubmit = () => {
    const locationInput = document.getElementById("location-input")
    const location = locationInput.value 

    const forecast = getForecast(location)

    displayMockForecast(forecast, 1) 

    
}

//step 2

const getForecast = (location) => {
    let locationKey = location.toLowerCase()
    let selectedForecast = mockForecast[locationKey]
    //Same thing as mocForecast.locationKey

    forecastData = selectedForecast

    let notificationText = ""

    selectedForecast.forEach(day => {
        console.log('day',day)

        if(day.weather.toLowerCase() == "sunny") {
            notificationText += `${day.date}: Weather is ${day.date}\n `
        }
    })

    if(notificationText) {
        createNotification(notificationText)
    }

    return selectedForecast

}

//step 3 display
const displayMockForecast = (forecast,index) => {
    console.log(forecast)
// the elements that we want to change 
    const date = document.getElementById('date-detail')
    const weather = document.getElementById('weather-detail')
    const temp = document.getElementById('temp-detail')
    const humidity = document.getElementById('humidity-detail')
    const forecastImage = document.getElementById('forecast-img')
    
    
    const currForecast = forecast[index]
    date.innerText = currForecast?.date  ?? "-"
    weather.innerText = currForecast?.date  ?? "-"
    temp.innerText = currForecast?.date  ?? "-"
    humidity.innerText = currForecast?.date  ?? "-"
    // use weather to determine the image being used
    forecastImage.src = `${currForecast?.weather.toLowerCase() ?? "Sunny"}.jpg`


    //step 4 - more back and next button handlers
    const handleNext = () => {
        day += 1
        displayMockForecast(forecastData, day)

    }

    const handlePrev = () => {
        day -= 1
        displayMockForecast(forecastData, day)

    }
}

// Step 5 - 

function requestNotificationPermission() {
    if(!("Notification" in window)) {
        console.log("This browser does not support notifications. :/");
        return
    }

    Notification.requestPermission().then((result) => {
        console.log(result);
    });
}

function createNotification(text) {
    if(Notification?.permission == "granted") {
        const img = "sunny.jpg";
        const notification = new Notification("Weather Alert", {body: text, icon: img});
    }
}