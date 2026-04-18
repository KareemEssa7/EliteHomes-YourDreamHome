var navbarToggler = document.getElementById("navbar-toggler");
var navBarIcon = document.getElementById("nav-icon");

function changeIcon() {
  if (navBarIcon.className == "fa-solid fa-bars") {
    navBarIcon.className = "fa-solid fa-xmark";
  } else {
    navBarIcon.className = "fa-solid fa-bars";
  }
}

navbarToggler.addEventListener("click", changeIcon);
