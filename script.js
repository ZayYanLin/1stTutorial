show_time = () => {
    let hours = 0;
    let minutes = 0;
    let seconds = 0;

    let append_hours = document.getElementById("hours")
    let append_minutes = document.getElementById("minutes")
    let append_seconds = document.getElementById("seconds")

    let start = document.getElementById("start")
    let stop = document.getElementById("stop")
    let reset = document.getElementById("reset")
    let continues = document.getElementById("continue")

    let Interval
    start.onclick = () => {
        Interval = setInterval(show_interval, 1000)
    }

    stop.onclick = () => {
        clearInterval(Interval)
    }

    reset.onclick = () => {
        clearInterval(Interval)
        append_seconds.innerHTML = "0" + "0"
        append_minutes.innerHTML = "0" + "0"
        append_hours.innerHTML = "0" + "0"
    }

    continues.onclick = function () {
        Interval = setInterval(show_interval, 10)
    }

    show_interval = () => {
        seconds ++;
        append_seconds.innerHTML = seconds < 10 ? "0" + seconds : seconds
        if (seconds === 60) {
            minutes ++;
            append_minutes.innerHTML = minutes < 10 ? "0" + minutes : minutes
            seconds = 0;
            append_seconds.innerHTML = "0" + seconds
        }
        if (minutes === 60) {
            hours ++;
            append_hours.innerHTML = hours < 10 ? "0" + hours : hours
            minutes = 0;
            append_minutes.innerHTML = "0" + minutes
        }
    }
        
}

