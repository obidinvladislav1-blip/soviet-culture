const cards = document.querySelectorAll(".card");

function revealCards(){

    cards.forEach(card => {

        const top = card.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){
            card.classList.add("show");
        }

    });

}

window.addEventListener("scroll", revealCards);
window.addEventListener("load", revealCards);
document.addEventListener("DOMContentLoaded", revealCards);
