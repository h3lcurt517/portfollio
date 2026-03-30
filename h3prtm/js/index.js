let a = 1;
function changeTheme() {
    if (a === 2) {
        const themeteller = document.getElementById("themeteller");
        themeteller.classList.remove("fa-moon");
        themeteller.classList.add("fa-sun");
        document.documentElement.style.setProperty('--secondary-color', 'white');
        document.documentElement.style.setProperty('--primary-color', '#101010');
        a = 1;
    } else {
        const themeteller = document.getElementById("themeteller");
        themeteller.classList.remove("fa-sun");
        themeteller.classList.add("fa-moon");
        document.documentElement.style.setProperty('--secondary-color', '#101010');
        document.documentElement.style.setProperty('--primary-color', 'white');
        a = 2;
    }
}
function changeTheme2() {
  if (a === 2) {
      const themeteller = document.getElementById("themeteller2");
      themeteller.classList.remove("fa-moon");
      themeteller.classList.add("fa-sun");
      document.documentElement.style.setProperty('--secondary-color', 'white');
      document.documentElement.style.setProperty('--primary-color', '#101010');
      a = 1;
  } else {
      const themeteller = document.getElementById("themeteller2");
      themeteller.classList.remove("fa-sun");
      themeteller.classList.add("fa-moon");
      document.documentElement.style.setProperty('--secondary-color', '#101010');
      document.documentElement.style.setProperty('--primary-color', 'white');
      a = 2;
  }
}
var navbarToggler = document.querySelector(".navbar-toggler");
navbarToggler.addEventListener("click", function () {
  document.body.classList.toggle("navbar-open");
});

// Select the navbar element
const navbar = document.getElementById('navbar');

// Define the scroll threshold
const scrollThreshold = 0;

// Function to handle scroll event
function handleScroll() {
  // Check if scroll position is greater than the threshold
  if (window.pageYOffset > scrollThreshold) {
    // Add a class to the navbar
    navbar.classList.add('scrolled');
  } else {
    // Remove the class if scroll position is less than the threshold
    navbar.classList.remove('scrolled');
  }
}

// Attach the event listener to the scroll event
window.addEventListener('scroll', handleScroll);

$(document).ready(function () {
  // Close the navbar when a link is clicked
  $(".navbar-nav a").on("click", function () {
    $(".navbar-collapse").collapse("hide");
    document.body.classList.remove("navbar-open")
  });
});
