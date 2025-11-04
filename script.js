let time = document.getElementById("time");
let hour = 0;
let min = 0;
let sec = 0;
let intervalid
istimerunning = false
function startbtn() {
    if (istimerunning) {
        return
    }
    istimerunning = true
    intervalid = setInterval(function () {
        if (sec == 60) {
            min++;
            sec = 0;
        }
        if (min == 60) {
            hour++;
            min = 0;
        }
        let seconds;
        let minutes;
        let hours;
        if (sec < 10) {
            seconds = "0" + sec
        } else {
            seconds = sec
        }
        if (min < 10) {
            minutes = "0" + min
        } else {
            minutes = min
        }
        if (hour < 10) {
            hours = "0" + hour
        } else {
            hours = hour
        }
        time.textContent = hours + ":" + minutes + ":" + seconds
        sec++;
    }, 1000)
}

function stopbtn() {
    clearInterval(intervalid)
    istimerunning = false
}

function resetbtn() {
    min = 0;
    sec = 0;
    hour = 0;
    time.textContent = "00:00:00"
    clearInterval(intervalid)
    istimerunning = false
}