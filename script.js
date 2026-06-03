function contactPref() {
  let phoneButton = document.getElementById("phone-pref");
  let emailButton = document.getElementById("email-pref");
  let phoneInput = document.getElementById("my-phone");
  let emailInput = document.getElementById("my-email");
  let phoneLabel = document.getElementById("phone-label");
  let emailLabel = document.getElementById("email-label");

  if (phoneButton.checked) {
    emailInput.required = false;
    emailLabel.innerHTML = "Email";
    phoneInput.required = true;
    phoneLabel.innerHTML = "Phone Number<span class='required'>*</span>";
  } else {
    phoneInput.required = false;
    phoneLabel.innerHTML = "Phone Number";
    emailInput.required = true;
    emailLabel.innerHTML = "Email<span class='required'>*</span>";
  }
}

//Light mode/dark mode toggle

let themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {
  let body = document.body;

  if (body.classList.contains("dark")) {
    body.classList.remove("dark");
    body.classList.add("light");
  } else if (body.classList.contains("light")) {
    body.classList.remove("light");
    body.classList.add("dark");
  }
});

// swap contact pref
document.getElementById("contact-pref").addEventListener("change", contactPref);

let form = document.getElementById("form");

//do things on submission of form

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let formInfo = new FormData(e.target);
  let formObject = Object.fromEntries(formInfo);
  console.log(formObject);
});
