function openLetter(){

    const envelope = document.querySelector(".envelope");

    envelope.classList.add("open");

}



function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (15 + Math.random() * 30) + "px";

    heart.style.animationDuration = (4 + Math.random() * 4) + "s";


    document.body.appendChild(heart);


    setTimeout(function(){

        heart.remove();

    },8000);

}



setInterval(createHeart,300);




function nextPage(){

    document.body.style.transition = "opacity 0.6s";

    document.body.style.opacity = "0";


    setTimeout(function(){

        window.location.href = "index6.html";

    },600);

}