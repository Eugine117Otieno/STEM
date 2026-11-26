
/* =========================================
   STEM PATHWAY WEBSITE
   COMPLETE JAVASCRIPT
========================================= */


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("show");

        // Change menu icon
        if (navLinks.classList.contains("show")) {
            menuToggle.innerHTML = "✕";
        } else {
            menuToggle.innerHTML = "☰";
        }
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("show");
            menuToggle.innerHTML = "☰";
        });
    });
}


/* =========================================
   ACTIVE NAVIGATION LINK
========================================= */

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-links a").forEach(link => {

    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    }

});


/* =========================================
   STEM QUIZ
========================================= */

const quizQuestions = document.querySelectorAll(".quiz-question");
const submitQuiz = document.getElementById("submitQuiz");
const quizResult = document.getElementById("quizResult");

let quizSubmitted = false;


/* Select quiz answers */

quizQuestions.forEach(question => {

    const options = question.querySelectorAll(".quiz-option");

    options.forEach(option => {

        option.addEventListener("click", () => {

            if (quizSubmitted) return;

            // Remove previous selection
            options.forEach(button => {
                button.classList.remove("selected");
            });

            // Select current option
            option.classList.add("selected");

            // Save selected answer
            question.dataset.selected = option.dataset.correct === "true"
                ? "correct"
                : "incorrect";

        });

    });

});


/* Submit quiz */

if (submitQuiz && quizResult) {

    submitQuiz.addEventListener("click", () => {

        if (quizSubmitted) return;

        // Check whether all questions have been answered
        const unanswered = [...quizQuestions].filter(question => {
            return !question.dataset.selected;
        });

        if (unanswered.length > 0) {

            quizResult.style.display = "block";

            quizResult.innerHTML = `
                <h3>⚠️ Almost there!</h3>
                <p>Please answer all the questions before submitting.</p>
            `;

            return;
        }

        quizSubmitted = true;

        // Calculate score
        let score = 0;

        quizQuestions.forEach(question => {

            if (question.dataset.selected === "correct") {
                score++;
            }

        });

        const totalQuestions = quizQuestions.length;
        const percentage = Math.round((score / totalQuestions) * 100);

        // Display result
        quizResult.style.display = "block";

        if (percentage >= 80) {

            quizResult.innerHTML = `
                <h3>🏆 Excellent Work!</h3>
                <p>You scored ${score} out of ${totalQuestions}.</p>
                <p>You have a strong understanding of STEM!</p>
                <p>Keep exploring and building your future.</p>
            `;

        } else if (percentage >= 50) {

            quizResult.innerHTML = `
                <h3>🌟 Good Job!</h3>
                <p>You scored ${score} out of ${totalQuestions}.</p>
                <p>You are making progress. Keep learning and improving!</p>
            `;

        } else {

            quizResult.innerHTML = `
                <h3>💪 Keep Trying!</h3>
                <p>You scored ${score} out of ${totalQuestions}.</p>
                <p>Don't give up. Learning STEM takes curiosity and practice.</p>
            `;

        }

        // Disable quiz options after submission
        document.querySelectorAll(".quiz-option").forEach(option => {
            option.disabled = true;
        });

        submitQuiz.textContent = "Quiz Completed";

        // Scroll to result
        quizResult.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

}


/* =========================================
   SCROLL ANIMATION
========================================= */

const animatedElements = document.querySelectorAll(
    ".stem-card, .career-card, .path-step, .about-box"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    animatedElements.forEach(element => {

        element.style.opacity = "0";
        element.style.transform = "translateY(25px)";
        element.style.transition = "opacity 0.6s ease, transform 0.6s ease";

        observer.observe(element);

    });

}


/* =========================================
   BACK TO TOP BUTTON
========================================= */

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =========================================
   FOOTER YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =========================================
   WELCOME MESSAGE
========================================= */

console.log("🚀 STEM Pathway website loaded successfully!");
console.log("💡 Dream big. Learn STEM. Build the future.");
