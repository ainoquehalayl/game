const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

canvas.width = 1080
canvas.height = 2340

const ball = {
    radius: 20,
    color: "#000",
    position: {x: 20, y: 20}   
}


const bg = new Background(canvas.width, canvas.height, "blue");


const animation = () => {
    bg.draw(ctx);
    window.requestAnimationFrame(animation);
}

animation();