const api = {
    endpoint:'https://api.openweathermap.org/data/2.5/',
    key:'7fe1364348f57cab33414bb87082956f'
}
const input = document.querySelector('#input');
input.addEventListener('keydown', enter);

  function enter(e){
      if(e.key === 'Enter'){
          getInfo(input.value);
    }
  }

 async function getInfo(data){
     const res = await fetch(`${api.endpoint}weather?q=${data}&appid=${api.key}&units=metric`);
     const result = await res.json();
   
     displayResult(result);
 
 }

 function displayResult(result){
      if(result.weather[0].main ==="Clear"){
        document.body.classList.add('clear');
    }

    else if(result.weather[0].main ==="Rain"){
        document.body.classList.add('rainy')
    }

    else if(result.weather[0].main ==="Clouds"){
        document.body.classList.add('clouds');
    }

    else if(result.weather[0].main ==="Thunderstorm"){
        document.body.classList.add('thunderstorm');
    }

    else{
        document.body.classList.add('elseCondition');
    }

    
    let city = document.querySelector('#city');
    city.textContent = `${result.name} , ${result.sys.country}`;

  

    getOurDate();
    
    let temperature = document.querySelector('#temperature');
    temperature.textContent = `${Math.round(result.main.temp)}˚`;
    
    let feelsLike = document.querySelector('#feelsLike');
    feelsLike.textContent = 'Feels like: ' + `${Math.round(result.main.feels_like)}˚`;
    
    let condition = document.querySelector('#condition');
    condition.textContent = `${result.weather[0].main}`;

    let variation = document.querySelector('#variation');
    variation.textContent = 'Min: ' +`${Math.round(result.main.temp_min)}˚ `+ '  Max: ' + `${Math.round(result.main.temp_max)}˚`;

    
 }


 function getOurDate(){
    const myDate = new Date();
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    let day = days[myDate.getDay()];
    let today = myDate.getDate();
    let month = months[myDate.getMonth()];
    let year = myDate.getFullYear();
    
    let date = document.querySelector('#date');
    date.textContent = day +' '+today+' '+month+' '+year;


 }