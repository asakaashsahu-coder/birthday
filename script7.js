function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";


    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (15 + Math.random() * 35) + "px";

    heart.style.animationDuration = (4 + Math.random() * 4) + "s";


    document.body.appendChild(heart);


    setTimeout(function(){

        heart.remove();

    },8000);

}



setInterval(createHeart,300);



// Replay journey button

function restartJourney(){

    document.body.style.transition = "opacity 0.6s";

    document.body.style.opacity = "0";


    setTimeout(function(){

        window.location.href = "index.html";

    },600);

}