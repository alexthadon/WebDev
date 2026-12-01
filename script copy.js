
const form = document.querySelector("#country-form");
const country = document.querySelector("#country");

const countryName = document.querySelector("#country-name");
const capital = document.querySelector("#capital");
const region = document.querySelector("#region");
const subregion = document.querySelector("#subregion");
const population = document.querySelector("#population");

// Additional property
const area = document.querySelector("#area");

form.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get selected country
    const selectedCountry = country.value;

    // Create API URL
    const url = "https://countries.dev/alpha/" + selectedCountry;

    // Retrieve country information
    fetch(url)
        .then(response => response.json())
        .then(data => {

            // Examine API information
            console.log(data);

            // Display country information
            countryName.textContent = data.name;
            capital.textContent = data.capital;
            region.textContent = data.region;
            subregion.textContent = data.subregion;
            population.textContent = data.population;

            // Display additional property
            area.textContent = data.area;

        })
        .catch(error => {
            console.log(error);
            countryName.textContent = "Unable to load country information.";
        });

});
