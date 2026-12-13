//Array with all the days of the week
let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

// only set starting values if nothing saved yet in browser
if (localStorage.hours == null) {
  localStorage.hours = 120;      // total time left (1 week)
  localStorage.day = 0;          // start at Sunday
  localStorage.dayHours = 24;    // hours left in current day
}

function update() {
  // show current day + remaining time
  document.getElementById("timer").textContent =
    days[localStorage.day] + " T-" + localStorage.hours + " hrs";

  // if no time left, send to the lose page
  if (localStorage.hours <= 0) {
    window.location.href = "lose.html";
  }
}

function reduce(x) {
  // subtract time from total (saved in localStorage so it stays even after refresh)
  //x represents amount of hours, written in the html page
  localStorage.hours = localStorage.hours - x;

  // also subtract from current day's 24h counter
  localStorage.dayHours = localStorage.dayHours - x;

  // if a full day passes, move to next day
  if (localStorage.dayHours <= 0) {
    localStorage.day = Number(localStorage.day) + 1; // convert because localStorage array
    localStorage.dayHours = 24; // reset day counter
  }

  update();
}

// auto reduce time every minute (60,000 milli sec)
setInterval(function () {
  reduce(2);
}, 60000);

// when user uses time manually (button or link)
function useTime(x) {
  if (localStorage.hours >= x) {
    reduce(x);
  } else {
    // no time left = lose
    window.location.href = "lose.html";
  }
}

// call the function
update();