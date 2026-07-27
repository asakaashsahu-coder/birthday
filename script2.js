const text =
"I've been wanting to say a few things... and I hope you'll stay until the end. ❤️";

let index = 0;

function typeWriter() {

    if (index < text.length) {

        document.getElementById("typing").innerHTML += text.charAt(index);

        index++;

        setTimeout(typeWriter, 50);

    }

}

typeWriter();

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    heart.style.animationDuration = (4 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);

}

setInterval(createHeart, 300);

function nextPage() {

    document.body.style.transition = "opacity 0.6s";
    document.body.style.opacity = "0";

    setTimeout(() => {
        window.location.href = "index3.html";
    }, 600);

}