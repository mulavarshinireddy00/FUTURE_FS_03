emailjs.init("9Fm0XWOd5GrXgRjD_");

function sendMail() {

    const btn = document.querySelector("button");
    btn.innerText = "Sending...";
    btn.disabled = true;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        alert("Please fill all fields");

        btn.innerText = "Send Message";
        btn.disabled = false;
        return;
    }

    const params = {
        from_name: name,
        from_email: email,
        message: message
    };

    emailjs.send(
        "service_7obhy46",
        "template_4i7853i",
        params
    )
    .then(() => {

        alert("Message Sent Successfully! ");

        // clear form
        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("message").value = "";

    })
    .catch((error) => {
        console.log(error);
        alert("Failed to Send Message ");
    })
    .finally(() => {
        btn.innerText = "Send Message";
        btn.disabled = false;
    });
}