const pageHeader = document.querySelector(".page__header");
const sections = document.querySelectorAll("[data-nav]");
const navbarMenu = document.querySelector(".navbar__menu");
const navbarList = document.getElementById("navbar__list");

/*
 * Creates the main page header and sets up navigation.
 * It builds the menu from the existing sections, adds smooth scrolling,
 * and makes the navbar work nicely on smaller screens with a toggle button.
 */
function createPageHeader() {
    const menuToggle = document.createElement("button");
    menuToggle.innerHTML = "&#9776";
    menuToggle.classList.add("menu-toggle");
    navbarMenu.appendChild(menuToggle);

    sections.forEach((section) => {
        let dataNav = section.dataset.nav;
        let aTag = document.createElement("a");
        let liTag = document.createElement("li");
        let sectionName = document.createTextNode(dataNav);

        aTag.setAttribute("href", `#${section.id}`);
        aTag.classList.add("menu__link");
        aTag.appendChild(sectionName);

        liTag.appendChild(aTag);

        navbarList.appendChild(liTag);

        aTag.addEventListener("click", function (aTag) {
            aTag.preventDefault();
            section.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    });

    const menuLinks = document.querySelectorAll(".menu__link");

    menuToggle.addEventListener("click", () => {
        navbarList.classList.toggle("full-screen-menu");
        menuLinks.forEach((menuLink) => {
            menuLink.classList.add("full-screen-menu");
            menuLink.addEventListener("click", function () {
                navbarList.classList.remove("full-screen-menu");
            });
        });
    });
};

createPageHeader();

/*
 * Listens to scroll events and figures out which section is currently in view.
 * The one in view gets an 'active' class.
 */
document.addEventListener("scroll", function () {
    sections.forEach((section) => {

        function sectionPosition(section) {
            const sectionTop = section.getBoundingClientRect().top;
            const sectionBottom = section.getBoundingClientRect().bottom;
            return [sectionTop, sectionBottom];
        }

        function isInViewport([sectionTop, sectionBottom]) {
            if (sectionBottom > 0 && sectionTop < window.innerHeight) {
                return true;
            } else {
                return false;
            }
        }

        function switchActiveClass(isInViewport) {
            if (isInViewport) {
                section.classList.add("active");
            } else {
                section.classList.remove("active");
            }
        }

        let positionArr = sectionPosition(section);
        let isVisible = isInViewport(positionArr);
        switchActiveClass(isVisible);
    })

});

const commentsChannel = document.getElementById("comments__channel")
const nameInput = document.getElementById("comments__input-name");
const emailInput = document.getElementById("comments__input-email");
const commentInput = document.getElementById("comments__textarea-text");
const submitButton = document.querySelector("#comments__form button[type=\"submit\"]");


/*
 * Takes user input from the form and creates a styled comment element.
 * The new comment appears instantly at the top of the comments channel.
 * Input fields get cleared after the comment is added.
 */
function createComment() {
    const comment = document.createElement("div");
    comment.classList.add("comment");

    const userInfo = document.createElement("div");
    userInfo.classList.add("comment__user-info");

    const userName = document.createElement("p");
    userName.classList.add("comment__user-name");
    userName.textContent = nameInput.value;

    const userEmail = document.createElement("p");
    userEmail.classList.add("comment__user-email");
    userEmail.textContent = emailInput.value;

    const commentBody = document.createElement("div");
    commentBody.classList.add("comment__body");

    const commentText = document.createElement("p");
    commentText.classList.add("comment__text");
    commentText.textContent = commentInput.value;

    userInfo.appendChild(userName);
    userInfo.appendChild(userEmail);

    commentBody.appendChild(commentText);

    comment.appendChild(userInfo);
    comment.appendChild(commentBody);

    commentsChannel.insertAdjacentElement("afterbegin", comment);

    nameInput.value = "";
    emailInput.value = "";
    commentInput.value = "";
}

submitButton.addEventListener("click", function (event) {
    event.preventDefault();
    if (nameInput.value === "") {
        alert("Please enter your name.");
        return;
    } else if (emailInput.value === "") {
        alert("Plaese enter your email.");
        return;
    } else if (commentInput.value === "") {
        alert("Please enter your comment.");
        return;
    }

    if (!emailInput.value.includes("@")) {
        alert("Your email address must include an '@' symbol.");
        emailInput.value = "";
        return;
    } else if (!emailInput.value.includes(".com")) {
        alert("Your email address must end with '.com'.")
        emailInput.value = "";
        return;
    };

    createComment();
});

const mainHero = document.querySelector(".main__hero");
const scrollToTopBtn = document.getElementById("scroll-to-top");

/*
 * Shows or hides the scroll-to-top button depending on how far the user has scrolled.
 * Also scrolls smoothly back to the top section when the button is clicked.
 */
function HandleScrollToTopBtn() {
    if (
        mainHero.getBoundingClientRect().bottom > 0 &&
        mainHero.getBoundingClientRect().top < window.innerHeight
    ) {
        scrollToTopBtn.classList.add("hidden");
        scrollToTopBtn.classList.remove("visible");
    } else {
        scrollToTopBtn.classList.add("visible");
        scrollToTopBtn.classList.remove("hidden");
    }
    
    scrollToTopBtn.addEventListener("click", function () {
        mainHero.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
};

document.addEventListener("scroll", HandleScrollToTopBtn);
