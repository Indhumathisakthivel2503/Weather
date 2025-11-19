const apiKey = "8cd388ed2ad056753596f52183f55170";
const apiURL ="https://api.openweathermap.org/data/2.5/weather?units=metric";

 const searchInput = document.querySelector(".searchinput");
 const searchButton = document.querySelector(".searchbtn");

async function checkWeather(city) {

     const loading = document.querySelector(".loading");
     loading.style.display = "block"; // show loader
     document.querySelector(".error").style.display = "none";
    try{
        const response = await fetch(apiURL + `&q=${city}&appid=${apiKey}`);
        const data = await response.json();
        if (data.cod === "404") {
            document.querySelector(".error").innerHTML ="OOPS! <br> City not found...";
            document.querySelector(".error").style.display = "block";
            document.querySelector(".weather").style.display = "none";
        }
        else{
            document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
            document.querySelector(".city").innerText = data.name;
            document.querySelector(".humiditytemp").innerText =
            data.main.humidity + "%"; 
            document.querySelector(".windtemp").innerText =
            data.wind.speed + " km/h"; 
            
            if (data.weather[0].main == "Clouds") {
                document.querySelector(".weatherimages").src = "images/clouds.png";
            } 
            else if (data.weather[0].main == "Clear"){
                document.querySelector(".weatherimages").src = "images/clear.png";
            }
            else if (data.weather[0].main == "Rain") {
                document.querySelector(".weatherimages").src = "images/rain.png";
            }
            else if (data.weather[0].main == "Drizzle") {
                document.querySelector(".weatherimages").src = "images/drizzle.png";
            }
            else if (data.weather[0].main == "Mist") {
                document.querySelector(".weatherimages").src = "images/mist.png";
            }
            else if (data.weather[0].main == "Snow") {
                document.querySelector(".weatherimages").src = "images/snow.png";
            }
            else {
                document.querySelector(".weatherimages").src = "images/clouds.png";
            }
            document.querySelector(".error").style.display = "none";
            document.querySelector(".weather").style.display = "block";
    }}
    catch (error) {
    document.querySelector(".error").innerText = "Network error. Try again!";
    document.querySelector(".error").style.display = "block";
  }

  loading.style.display = "none"; // hide loader
}
    
    
    
    




searchButton.addEventListener("click",function(){
    checkWeather(searchInput.value);
})