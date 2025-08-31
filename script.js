let start = false;
let gameseq = [];
let userseq = [];
let level = 0;
let h2 = document.querySelector("h2");
let colors = ["red","blue","yellow","green"];

document.addEventListener("keypress", function(){
    if(start == false){
        console.log("Game Started");
        start = true;
        lvl();
    }
});

function lvl(){
    userseq = [];
    ++level;
    h2.innerText = `level ${level}`;
    let randindx = Math.floor(Math.random() * 4);
    let randbtn = document.querySelector(`.${colors[randindx]}`);
    flash(randbtn);
    gameseq.push(colors[randindx]);
    console.log(gameseq);
}

function flash(rc){
    rc.classList.add("flash");
    setTimeout(function(){
        rc.classList.remove("flash");
    },250)
};
function userFlash(rc){
    rc.classList.add("userFlash");
    setTimeout(function(){
        rc.classList.remove("userFlash");
    },250)
};

function check(indx){
    if(userseq[indx] == gameseq[indx]){
        if(gameseq.length == userseq.length){
            setTimeout(lvl,500);
        }
    } else{
        h2.innerHTML = `Game Over! Your score : <b>${level}</b> <br> Press any key to Restart`;
        document.querySelector("body").style.backgroundColor=("red");
        setTimeout(function(){document.querySelector("body").style.backgroundColor=("white")},100);
        restart();
    }
}

function restart(){
    start = false;
    gameseq = [];
    userseq = [];
    level = 0;
}

function btnpress(){
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userseq.push(userColor);
    check(userseq.length-1);
}
let allbtns = document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click", btnpress);
}
