const btns = document.querySelectorAll("[data-targeet]");
const close_modals = document.querySelectorAll(".close-modal");
const overlay = document.getElementById("overlay");
// for opening popup
btns.forEach((btn) => {
    btn.addEventListener("click", () => {
        document.querySelector(btn.dataset.target).classList.add("active");
   overlay.classList.add("active");
    });
});
//for closing popup using "X" sign
close_modals.forEach((btn) => {
    btn.addEventListener("click", () => { const modal = btn.closest(".modal");
    
    modal.classList.remove("active");
    overlay.classList.remove("active");
});
});

//after opening popup, if you click outside the popup, it will close.
window.onclick = (event) => {
    if (event.target == overlay) {
const modals = document.querySelectorAll(".modal");
modals.forEach((modal) => modal.classList.remove("active"));
overlay.classList.remove("active"); 
}
};

//contact form validation
function validate() {
    var name = document.getElementById("name").value;
    var subject = document.getElementById("subject").value;
    var phone = document.getElementById("phone").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;
    var error_message = document.getElementById("error_message").value;
error_message.style.padding = "10px";

}