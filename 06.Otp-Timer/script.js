const sendOtpBtn = document.getElementById("sendOtpBtn");
const countdown = document.getElementById("countdown");

sendOtpBtn.addEventListener("click", startTimer);

function startTimer() {

    sendOtpBtn.disabled = true;

    let time = 30;

    countdown.textContent = `${time}s`;

    const timer = setInterval(function () {

        time--;

        countdown.textContent = `${time}s`;

        if (time === 0) {

            clearInterval(timer);

            sendOtpBtn.disabled = false;

            countdown.textContent = "You can resend the OTP.";

        }

    }, 1000);

}