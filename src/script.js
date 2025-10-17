const inputStatus = document.getElementById("weatherInput");
const changeStatusBtn = document.getElementById("changeBtn");
let messageEl = document.getElementById("message");
const body = document.body;

changeStatusBtn.onclick = () => {
  let weather = inputStatus.value.toLowerCase();

  switch (weather) {
    case "sunny":
      body.style.background =
        "url('https://images.pexels.com/photos/1198507/pexels-photo-1198507.jpeg') center/cover no-repeat";
      messageEl.innerText = "It's a bright and sunny day!";
      break;

    case "rainy":
      body.style.background =
        "url('https://images.pexels.com/photos/1250672/pexels-photo-1250672.jpeg') center/cover no-repeat";
      messageEl.innerText = "Don't forget your umbrella!";
      break;

    case "cloudy":
      body.style.background =
        "url('https://images.pexels.com/photos/7919/pexels-photo.jpg') center/cover no-repeat";
      messageEl.innerText = "A calm and cloudy day";
      break;

    default:
      body.style.background = "white";
      messageEl.innerText = "Please enter sunny, rainy, or cloudy!";
      break;
  }

  inputStatus.value = "";
};
