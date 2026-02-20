const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

//Set the target date to january 1st,2027
const newYearDate = new Date('jan 1, 2027 00:00:00').getTime();

function countdown() {
    const now = new Date().getTime();
    const timeDifference = newYearDate - now;

    //Time calculations for days, hours, minutes and seconds
    const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDifference % (1000 * 60 * 60 * 24)) /(1000 * 60 * 60));
    const minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);

    // Display the result in the elements
    daysEl.innerHTML = days < 10 ? '0' + days : days;
    hoursEl.innerHTML = hours < 10 ? '0' + hours : hours;
    minutesEl.innerHTML = minutes < 10 ? '0' + minutes : minutes;
    secondsEl.innerHTML = seconds < 10 ? '0' + seconds : seconds;

    //if the countdwon is finished, write some text
    if (timeDifference < 0) {
        clearInterval(countdowninterval);
        document.querySelector('.countdown-container h1').innerHTML = "HAPPY NEW YEAR!";

        document.querySelector('.timer').computedStyleMap.display = "none";
    }
}

//update the count down every 1 second
const countdownInterval = setInterval(countdown, 1000);

//Run immediately on load
countdown(); 