const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const message = document.getElementById("message");

imageInput.addEventListener("change", function () {

    preview.innerHTML = "";
    message.textContent = "";

    console.log(imageInput.files[0])

    const file = imageInput.files[0];

    if (!file) {
        return;
    }

    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(file.type)) {
        message.textContent = "Only JPEG and PNG images are allowed.";
        imageInput.value = "";
        return;
    }

    if (file.size > 2 * 1024 * 1024) {
        message.textContent = "Image size must be under 2 MB.";
        imageInput.value = "";
        return;
    }
    console.log(URL)
    const imageURL = URL.createObjectURL(file);

    console.log(imageURL);

    const img = document.createElement("img");

    img.src = imageURL;
    img.className = "max-h-80 rounded";

    preview.appendChild(img);

});