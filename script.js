const textArray = [
    "terraform apply",
    "docker build -t app .",
    "kubectl get pods",
    "git push origin main",
    "deploying to production..."
];

let index = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function typeEffect() {
    const typingElement = document.getElementById("typing");

    if (index >= textArray.length) index = 0;

    if (!isDeleting) {
        currentText = textArray[index].substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === textArray[index].length) {
            isDeleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }
    } else {
        currentText = textArray[index].substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
            isDeleting = false;
            index++;
        }
    }

    typingElement.textContent = currentText;
    setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();
