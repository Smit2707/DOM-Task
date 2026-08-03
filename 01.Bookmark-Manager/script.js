const titleInput = document.getElementById("title");
const urlInput = document.getElementById("url");
const saveBtn = document.getElementById("saveBtn");
const bookmarkList = document.getElementById("bookmarkList");

let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

renderBookmarks();

saveBtn.addEventListener("click", saveBookmark);

function saveBookmark() {

    const title = titleInput.value.trim();
    const url = urlInput.value.trim();

    // Validation
    if (title === "" || url === "") {
        alert("Please fill all fields.");
        return;
    }

    if (!url.startsWith("http")) {
        alert("URL should start with http or https.");
        return;
    }

    const bookmark = {
        title,
        url
    };

    bookmarks.push(bookmark);

    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

    renderBookmarks();

    titleInput.value = "";
    urlInput.value = "";
}

function renderBookmarks() {

    bookmarkList.innerHTML = "";

    bookmarks.forEach((bookmark) => {

        const li = document.createElement("li");

        li.className =
            "border p-3 rounded flex justify-between items-center";

        li.innerHTML = `
            <span>${bookmark.title}</span>

            <a
                href="${bookmark.url}"
                target="_blank"
                class="text-blue-600 underline"
            >
                Visit
            </a>
        `;

        bookmarkList.appendChild(li);

    });

}