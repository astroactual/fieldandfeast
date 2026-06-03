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
