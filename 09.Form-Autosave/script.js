const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const bioInput = document.getElementById("bio");

const savedData = JSON.parse(localStorage.getItem("formData"));

if (savedData) {

    nameInput.value = savedData.name;
    emailInput.value = savedData.email;
    bioInput.value = savedData.bio;

}

let timer;

[nameInput, emailInput, bioInput].forEach(function (input) {

    input.addEventListener("input", function () {

        clearTimeout(timer);

        timer = setTimeout(function () {

            const formData = {
                name: nameInput.value,
                email: emailInput.value,
                bio: bioInput.value
            };

            localStorage.setItem(
                "formData",
                JSON.stringify(formData)
            );

        }, 500);

    });

});