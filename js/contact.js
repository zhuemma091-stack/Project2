const themeBtn = document.querySelector('#themeBtn');

themeBtn.addEventListener('click', function () {
    const root = document.documentElement;
    const isLight = root.getAttribute('data-bs-theme') === 'light';

    if (isLight) {
        root.setAttribute('data-bs-theme', 'dark');
        themeBtn.textContent = "Light mode";
        themeBtn.setAttribute('aria-pressed', true)

    } else {
        root.setAttribute('data-bs-theme', 'light');
        themeBtn.textContent = "Dark mode";
        themeBtn.setAttribute('aria-pressed', false)
    }


})


const form = document.querySelector("#contactForm");

function showError(input, message) {
    input.classList.add("is-invalid");
    document.querySelector(`#${input.id}Feedback`).textContent = message;
}

function clearError(input) {
    input.classList.remove("is-invalid");
    document.querySelector(`#${input.id}Feedback`).textContent = "";
}

function checkField(input) {
    clearError(input);


    if (input.type == "select-one" && input.value == "Choose one…") {
        showError(input, "Select a valid topic");
        return false;
    }

    if (input.validity.valueMissing) {
        showError(input, input.type === "checkbox" ? "Please ticvaluek this box." : "This field is required.");
        return false;
    }
    if (input.validity.typeMismatch) {
        showError(input, "Enter a valid email address.");
        return false;
    }
    if (input.validity.tooShort) {
        showError(input, `Please write at least ${input.minLength} characters.`);
        return false;
    }
    return true;
}

form.addEventListener("submit", event => {
    event.preventDefault();
    let allGood = true;
    form.querySelectorAll("[required]").forEach(field => {
        if (!checkField(field)) allGood = false;
    });
    if (!allGood) {
        form.querySelector(".is-invalid").focus();
        return;
    } else {
        const confirmBox = document.querySelector("#confirmBox")
        confirmBox.classList.toggle("d-none");
        confirmBox.textContent = "Submited Successfully"
        console.log("success")
    }
});

form.addEventListener("input", event => {
    if (event.target.classList.contains("is-invalid")) {
        checkField(event.target);
    }
});

const messageField = document.querySelector("#message")
const counter = document.querySelector("#counter")

messageField.addEventListener('input', event => {
    console.log(messageField.value.length)
    const currentLength = messageField.value.length;
    counter.textContent = "Char Count: " + currentLength;

})


