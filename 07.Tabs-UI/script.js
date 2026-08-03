const tabButtons = document.querySelectorAll(".tabBtn");
const content = document.getElementById("content");

const tabContent = {
    about: `
        <h2 class="text-2xl font-bold mb-2">About</h2>
        <p>This is the About section.</p>
    `,
    projects: `
        <h2 class="text-2xl font-bold mb-2">Projects</h2>
        <p>This is the Projects section.</p>
    `,
    contact: `
        <h2 class="text-2xl font-bold mb-2">Contact</h2>
        <p>This is the Contact section.</p>
    `
};

showContent("about");

tabButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        tabButtons.forEach(function (btn) {

            btn.classList.remove("bg-blue-600", "text-white");
            btn.classList.add("bg-gray-300");

        });

        button.classList.remove("bg-gray-300");
        button.classList.add("bg-blue-600", "text-white");

        const tab = button.dataset.tab;

        showContent(tab);

    });

});

function showContent(tab) {

    content.innerHTML = tabContent[tab];

}