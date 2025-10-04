let country = prompt("Enter the name of the country you want to access the weather")
let p = fetch(`http://api.weatherapi.com/v1/current.json?key=939f6c08490e4a7f97a135131250302&q=${country}&aqi=no`)
p.then((response) => {
        // console.log(response.status)
        // console.log(response.ok)
        // console.log(response.headers)
        return response.json()
}).then((value2) => {
    let country = document.getElementById("country")
    let image = document.getElementById("image")
    let temp = document.getElementById("temp")
        // console.log(value2)
        // console.log(value2.location.country)
        // console.log(value2.location.name)
        // console.log(value2.current.condition.text)
        // console.log(value2.current.condition.icon)
        country.textContent = value2.location.name;
        image.src = value2.current.condition.icon
        temp.textContent = `Temperature: ${value2.current.temp_c} C`;


})