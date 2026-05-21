const heart = document.getElementById("heart");

let time = 0;

function createHeart(){

    heart.innerHTML = "";

    for(let t = 0; t < Math.PI * 2; t += 0.09){

        const x = 16 * Math.pow(Math.sin(t),3);

        const y =
        13 * Math.cos(t)
        - 5 * Math.cos(2*t)
        - 2 * Math.cos(3*t)
        - Math.cos(4*t);

        const text = document.createElement("span");

        text.className = "word";

        text.innerText = "te quiero amiga";

        const pulse = Math.sin(time) * 10;

        const finalX = x * (18 + pulse * 0.2) + 320;

        const finalY = -y * (18 + pulse * 0.2) + 260;

        text.style.left = `${finalX}px`;

        text.style.top = `${finalY}px`;

        heart.appendChild(text);
    }

    time += 0.05;

    requestAnimationFrame(createHeart);
}

createHeart();