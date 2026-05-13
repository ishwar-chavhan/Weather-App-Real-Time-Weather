console.log("hi");

const userTab=document.querySelector("[data-userweather]");
const searchTab=document.querySelector("[data-searchweather]");
const userContainer=document.querySelector(".weather-container");
const grandAccessContainer=document.querySelector(".grant-location-container");
const searchForm=document.querySelector("[data-searchForm]");
const loadingScreen=document.querySelector(".loading-container");
const userInfoContainer=document.querySelector(".user-info-container");

const API_KEY = "d1845658f92b31c64bd94f06f7188c9c";

let oldTab=userTab;

oldTab.classList.add("current-tab");
getFromSessionStorage()
function switchTab(clickTab){
    if(oldTab!=clickTab){
        oldTab.classList.remove("current-tab");
        oldTab=clickTab;
        oldTab.classList.add("current-tab");

        if(!searchForm.classList.contains("active")){
         userInfoContainer.classList.remove("active");
         grandAccessContainer.classList.remove("active");
         searchForm.classList.add("active");   
        }
        else{
             userInfoContainer.classList.remove("active");
             searchForm.classList.remove("active"); 
             getFromSessionStorage();
        }
    }
}
userTab.addEventListener("click",()=> switchTab(userTab));
searchTab.addEventListener("click",()=> switchTab(searchTab));

function getFromSessionStorage(){
    const localCoordinate=sessionStorage.getItem("user-coordinate");
    if(!localCoordinate){
        userInfoContainer.classList.remove("active");
        grandAccessContainer.classList.add("active");
    }
    else{
        
        const coordinate=JSON.parse(localCoordinate);
        fetchUserWeatherInfo(coordinate);
    }
}


async function fetchUserWeatherInfo(coordinate){
    const {lat , longi}=coordinate;
    grandAccessContainer.classList.remove("active");
    loadingScreen.classList.add("active");

    try{
        const respone =await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${longi}&appid=${API_KEY}&units=metric`);
        const data =await respone.json();
        loadingScreen.classList.remove("active");
        userInfoContainer.classList.add("active");
        renderWeatherInfo(data);
        console.log(data);
    }
    catch(e){
        // HM
    }
}

function renderWeatherInfo(data){
    const cityName=document.querySelector("[data-cityName]");
    const countryIcon=document.querySelector("[data-countryIcon]");
    const des=document.querySelector("[data-weatherDesc]");
    const temp=document.querySelector("[data-temp]");
    const windSpeed=document.querySelector("[data-windspeed]");
    const humidity=document.querySelector("[data-humidity]");
    const cloudiness=document.querySelector("[data-cloudiness]");
    const weatherIcon=document.querySelector("[data-weatherIcon]");
    
    cityName.innerHTML=data?.name;
    countryIcon.src = `https://flagcdn.com/144x108/${data?.sys?.country.toLowerCase()}.png`;
    des.innerHTML=data?.weather?.[0]?.description;
    temp.innerHTML=`${data?.main?.temp} °C`;
    windSpeed.innerHTML=`${data?.wind?.speed}m/s`;
    humidity.innerHTML=`${data?.main?.humidity}%`;
    cloudiness.innerHTML=`${data?.clouds?.all}%`;
    weatherIcon.src = `http://openweathermap.org/img/w/${data?.weather?.[0]?.icon}.png`;

}

// console.log(data);

const grandAccessButton=document.querySelector("[data-grantAccess]");

grandAccessButton.addEventListener("click",getlocation);

function getlocation(){
    if(navigator.geolocation){
         navigator.geolocation.getCurrentPosition(showPosition);
    }
    else
    {
        // HW
    }
}
function showPosition(position){
    const userCoordinate={
         lat: position.coords.latitude,
        longi: position.coords.longitude,
    }
    sessionStorage.setItem("user-coordinate",JSON.stringify(userCoordinate));
    fetchUserWeatherInfo(userCoordinate);
}

const searchInput=document.querySelector("[data-searchInput]");
searchForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    let cityName=searchInput.value;
    if(cityName === ""){
        return;
    }
    else{
        fetchSearchWeatherInfo(cityName);
    }
});

async function fetchSearchWeatherInfo(city){
    loadingScreen.classList.add("active");
    userInfoContainer.classList.remove("active");
    grandAccessContainer.classList.remove("active");
    try{
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
          );
        const data =await response.json();
        loadingScreen.classList.remove("active");
          userInfoContainer.classList.add("active");
          renderWeatherInfo(data);

    }catch(e){

    }
}
