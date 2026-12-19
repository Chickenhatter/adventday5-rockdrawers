

// 1. grab the glass from the page
const glass = document.querySelector(".magnifying-glass");

// 2. remember where the glass is (x and y)
let x = 0;
let y = 0;
let time = 0
const website = document.querySelector("#website")
const drawing = document.querySelector("#drawing")
const map = document.querySelector("#map")
const list = document.querySelector("#list")
const song = document.querySelector("#song")


// 3. when a key is pressed...
document.onkeydown = function (event) {
    // a. ignore keys that aren't arrows
    if (!event.key.includes("Arrow")) return;
    time += 1
    if (time > 20) time = 20
    // b. update: change x and y
    if (event.key === "ArrowUp") y -= 5;
    if (event.key === "ArrowDown") y += 5;
    if (event.key === "ArrowLeft") x -= 5;
    if (event.key === "ArrowRight") x += 5;

    // c. limit: don't let them leave the desk
    if (x < 0) x = 0;
    if (x > 600) x = 600;
    if (y < 0) y = 0;
    if (y > 300) y = 300;

    // d. move: put the glass at the new position
    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";
    console.log(x, y);

    // e. check: is the glass on the website object?
    if (x === website.offsetLeft && y === website.offsetTop){
        website.classList.add('big')
    }
    else {
        website.classList.remove('big')
    }
    if (x === drawing.offsetLeft && y === drawing.offsetTop){
        drawing.classList.add('big')
    }
    else {
        drawing.classList.remove('big')
    }
    if (x === map.offsetLeft && y === map.offsetTop){
        map.classList.add('big')
    }
    else {
        map.classList.remove('big')
    }
    if (x === list.offsetLeft && y === list.offsetTop){
        list.classList.add('big')
    }
    else {
        list.classList.remove('big')
    }
    if (x === song.offsetLeft && y === song.offsetTop){
        song.classList.add('big')
    }
    else {
        song.classList.remove('big')
    }
};

document.onkeyup = function (event) {
    if (!event.key.includes("Arrow")) return;
    time = 5
}