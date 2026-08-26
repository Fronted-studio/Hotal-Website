/* ================= MOBILE NAV ================= */

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {

    nav.classList.toggle("open");

    const icon = menuBtn.querySelector("i");

    if (nav.classList.contains("open")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


/* CLOSE NAV */

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* ================= DARK MODE ================= */

const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon =
    themeBtn.querySelector("i");

    if (document.body.classList.contains("dark")) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

        localStorage.setItem("hotelTheme", "dark");

    } else {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

        localStorage.setItem("hotelTheme", "light");

    }

});


/* LOAD THEME */

if (
    localStorage.getItem("hotelTheme")
    === "dark"
) {

    document.body.classList.add("dark");

    const icon =
    themeBtn.querySelector("i");

    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");

}


/* ================= FAVORITES ================= */

document.querySelectorAll(".favorite")
.forEach(button => {

    button.addEventListener("click", () => {

        button.classList.toggle("liked");

        if (
            button.classList.contains("liked")
        ) {

            button.textContent = "♥";

        } else {

            button.textContent = "♡";

        }

    });

});


/* ================= BOOKING MODAL ================= */

const modal =
document.getElementById("modal");

const closeModal =
document.getElementById("closeModal");

const selectedRoom =
document.getElementById("selectedRoom");

const selectedPrice =
document.getElementById("selectedPrice");


document.querySelectorAll(".room-btn")
.forEach(button => {

    button.addEventListener("click", () => {

        const room =
        button.getAttribute("data-room");

        const price =
        button.getAttribute("data-price");

        selectedRoom.textContent = room;

        selectedPrice.textContent =
        "$" + price;

        modal.classList.add("show");

    });

});


closeModal.addEventListener("click", () => {

    modal.classList.remove("show");

});


modal.addEventListener("click", event => {

    if (event.target === modal) {

        modal.classList.remove("show");

    }

});


/* ================= SET MINIMUM DATE ================= */

const today =
new Date().toISOString().split("T")[0];

document.getElementById("checkIn").min =
today;

document.getElementById("checkOut").min =
today;

document.getElementById("modalCheckIn").min =
today;

document.getElementById("modalCheckOut").min =
today;


/* ================= CHECKOUT DATE ================= */

document.getElementById("checkIn")
.addEventListener("change", event => {

    document.getElementById("checkOut").min =
    event.target.value;

});


document.getElementById("modalCheckIn")
.addEventListener("change", event => {

    document.getElementById("modalCheckOut").min =
    event.target.value;

});


/* ================= SEARCH AVAILABILITY ================= */

document.getElementById("searchBtn")
.addEventListener("click", () => {

    const checkIn =
    document.getElementById("checkIn").value;

    const checkOut =
    document.getElementById("checkOut").value;

    if (!checkIn || !checkOut) {

        showToast(
            "Please select check-in and check-out dates."
        );

        return;

    }

    if (checkOut <= checkIn) {

        showToast(
            "Check-out must be after check-in."
        );

        return;

    }

    const room =
    document.getElementById("roomType");

    const roomName =
    room.options[room.selectedIndex].text;

    selectedRoom.textContent = roomName;

    modal.classList.add("show");

    document.getElementById("modalCheckIn")
    .value = checkIn;

    document.getElementById("modalCheckOut")
    .value = checkOut;

});


/* ================= BOOKING FORM ================= */

document.getElementById("bookingForm")
.addEventListener("submit", event => {

    event.preventDefault();

    modal.classList.remove("show");

    showToast(
        "Reservation request submitted successfully!"
    );

    event.target.reset();

});


/* ================= CONTACT FORM ================= */

document.getElementById("contactForm")
.addEventListener("submit", event => {

    event.preventDefault();

    showToast(
        "Thank you! Your message has been sent."
    );

    event.target.reset();

});


/* ================= TOAST ================= */

function showToast(message) {

    const toast =
    document.getElementById("toast");

    toast.querySelector("span")
    .textContent = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}


/* ================= GALLERY ================= */

document.querySelectorAll(".gallery-item")
.forEach(item => {

    item.addEventListener("click", () => {

        const image =
        item.querySelector("img");

        const viewer =
        document.createElement("div");

        viewer.className =
        "image-viewer";

        viewer.innerHTML = `

            <button class="viewer-close">
                <i class="fa-solid fa-xmark"></i>
            </button>

            <img src="${image.src}"
            alt="Gallery image">

        `;

        document.body.appendChild(viewer);

        setTimeout(() => {

            viewer.classList.add("active");

        }, 10);

        viewer.addEventListener("click", event => {

            if (
                event.target === viewer ||
                event.target.closest(".viewer-close")
            ) {

                viewer.classList.remove("active");

                setTimeout(() => {
                    viewer.remove();
                }, 300);

            }

        });

    });

});


/* ================= ACTIVE NAV ================= */

const sections =
document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top =
        section.offsetTop - 180;

        if (window.scrollY >= top) {

            current =
            section.getAttribute("id");

        }

    });

    document.querySelectorAll("nav a")
    .forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href")
            === "#" + current
        ) {

            link.classList.add("active");

        }

    });

});


/* ================= ADD GALLERY VIEWER CSS ================= */

const viewerStyle =
document.createElement("style");

viewerStyle.textContent = `

.image-viewer {

    position: fixed;

    inset: 0;

    z-index: 6000;

    background: rgba(0,0,0,.92);

    display: flex;

    align-items: center;

    justify-content: center;

    padding: 30px;

    opacity: 0;

    transition: .3s ease;

}

.image-viewer.active {

    opacity: 1;

}

.image-viewer img {

    max-width: 900px;

    max-height: 85vh;

    width: auto;

    object-fit: contain;

}

.viewer-close {

    position: absolute;

    top: 25px;

    right: 30px;

    width: 42px;

    height: 42px;

    border: 1px solid rgba(255,255,255,.3);

    border-radius: 50%;

    background: transparent;

    color: white;

    font-size: 18px;

}

`;

document.head.appendChild(viewerStyle);