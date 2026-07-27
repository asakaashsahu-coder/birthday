function openGift(){

    const message = document.getElementById("message");

    message.classList.add("show");


    const gift = document.querySelector(".gift");

    gift.innerHTML = "💖";


    createHeartBurst();

}



function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";


    heart.style.left = Math.random()*100 + "vw";

    heart.style.fontSize = (15 + Math.random()*35) + "px";

    heart.style.animationDuration = (4 + Math.random()*4) + "s";


    document.body.appendChild(heart);


    setTimeout(function(){

        heart.remove();

    },8000);

}



function createHeartBurst(){

    for(let i=0;i<30;i++){

        setTimeout(function(){

            createHeart();

        }, i*100);

    }

}



setInterval(createHeart,300);



// Page 6 → Page 7

function nextPage(){

    document.body.style.transition = "opacity 0.6s";

    document.body.style.opacity = "0";


    setTimeout(function(){

        window.location.href = "index7.html";

    },600);

}