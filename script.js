const button = document.getElementById("btn");

button.addEventListener("click", () => {

    const city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    const apiKey = "23b685e5848a756ae2d12a54025516b8";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)

        .then((response) => {
            return response.json();
        })

        .then((data) => {

            console.log(data);

            if (data.cod != 200) {

                document.getElementById("cityName").innerHTML = "City Not Found";
                document.getElementById("temperature").innerHTML = "";
                document.getElementById("condition").innerHTML = "";
                document.getElementById("humidity").innerHTML = "";

                return;
            }

            document.getElementById("cityName").innerHTML =
                "City : " + data.name;

            document.getElementById("temperature").innerHTML =
                "Temperature : " + data.main.temp + " °C";

            document.getElementById("condition").innerHTML =
                "Weather : " + data.weather[0].main;

            document.getElementById("humidity").innerHTML =
                "Humidity : " + data.main.humidity + "%";

        })

        .catch((error) => {

            console.log("Error:", error);

            document.getElementById("cityName").innerHTML =
                "Something went wrong!";

            document.getElementById("temperature").innerHTML = "";
            document.getElementById("condition").innerHTML = "";
            document.getElementById("humidity").innerHTML = "";

        });

});