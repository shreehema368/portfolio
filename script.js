// Back to Top
const backToTop = document.getElementById("backToTop");
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Navbar active link on scroll
const navbarLinks = document.querySelectorAll('.navbar a');
window.addEventListener('scroll', () => {
    let fromTop = window.scrollY + 90;
    navbarLinks.forEach(link => {
        let section = document.querySelector(link.hash);
        if(section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop){
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

// Contact form alert
document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Form Submitted Successfully ✅");
    this.reset();
});

// Typing animation
const typedText = document.querySelector(".typing-text");
const textArray = ["Python Developer", "Fullstack Developer", "Web Designer"];
let index = 0, charIndex = 0;

function type(){
    if(charIndex < textArray[index].length){
        typedText.textContent += textArray[index].charAt(charIndex);
        charIndex++;
        setTimeout(type, 150);
    } else {
        setTimeout(erase, 1500);
    }
}

function erase(){
    if(charIndex > 0){
        typedText.textContent = textArray[index].substring(0, charIndex-1);
        charIndex--;
        setTimeout(erase, 100);
    } else {
        index = (index + 1) % textArray.length;
        setTimeout(type, 500);
    }
}

document.addEventListener("DOMContentLoaded", type);
