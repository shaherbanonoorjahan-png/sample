document
  .getElementById("registration")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    let name = document.getElementById("name").value;
    let eventName = document.getElementById("eventName").value;

    document.getElementById("message").innerHTML =
      "Registration Successful! " + name + ".  You Selected " + eventName;
  });
