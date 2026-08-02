const scriptURL = "https://script.google.com/macros/s/AKfycbz4NFwR86-yo4QRf25Mz4H0GerFqtfipMr1e0K7Z6aTQFd4mwZX12ALoERCPeBseJz8/exec";

const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const btn = form.querySelector("button");

    btn.disabled = true;
    btn.textContent = "Sending...";

    fetch(scriptURL, {
        method: "POST",
        body: new FormData(form)
    })
    .then(() => {

        alert("Message Sent Successfully!");

        form.reset();

    })
    .catch((err) => {

        console.error(err);

        alert("Something went wrong!");

    })
    .finally(() => {

        btn.disabled = false;

        btn.textContent = "Send Message";

    });

});