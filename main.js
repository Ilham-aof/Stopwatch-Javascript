let interval;
let miliDetik = 0
let detik = 0
let menit = 0
let jam = 0
const timerMiliDetik = document.getElementById("miliDetik")
const timerDetik = document.getElementById("detik")
const timerMenit = document.getElementById("menit")
const timerJam = document.getElementById("jam")
const buttonStart = document.getElementById("buttonStart")
const buttonPause = document.getElementById("buttonPause")
const buttonReset = document.getElementById("buttonReset")

function timer() {
    miliDetik++;
    if(miliDetik <= 9){
        timerMiliDetik.innerHTML = "0" + miliDetik;
    }
    if(miliDetik > 9){
        timerMiliDetik.innerHTML = miliDetik;
    }

    if(miliDetik > 99){
        detik++;
        timerDetik.innerHTML = "0" + detik;
        miliDetik =0;
        timerMiliDetik.innerHTML = "0" + miliDetik;
    }

    if(detik > 9){
        timerDetik.innerHTML = detik;
    }
    if(detik > 59){
        menit++;
        timerMenit.innerHTML = "0" + menit;
        detik =0;
        timerDetik.innerHTML = "0" + detik;
    }
    if(menit > 9){
        timerMenit.innerHTML = menit;
    }
    if(menit > 59){
        jam++
        timerJam.innerHTML = "0" + jam;
        menit = 0
        timerMenit.innerHTML = "0" + menit;
    }
    if(jam > 9){
        timerJam.innerHTML = jam;
        
    }
}

buttonStart.onclick = function counting(){
    clearInterval(interval);
    interval = setInterval(timer,10);
    buttonStart.disabled = true;
}

buttonPause.onclick = function counting(){
    clearInterval(interval);
    buttonStart.disabled = false;
}

buttonReset.onclick = function counting(){
    clearInterval(interval);
    buttonStart.disabled = false;
    miliDetik = 0;
    timerMiliDetik.innerHTML = "0" + miliDetik;
    detik = 0;
    timerDetik.innerHTML = "0" + detik;
    menit = 0;
    timerMenit.innerHTML = "0" + menit;
    jam = 0;
    timerJam.innerHTML = "0" + jam;
}