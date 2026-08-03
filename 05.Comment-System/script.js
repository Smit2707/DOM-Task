const commentInput = document.getElementById("commentInput");
const addCommentBtn = document.getElementById("addCommentBtn");
const commentList = document.getElementById("commentList");

const comments = [];

addCommentBtn.addEventListener("click", function () {

    const text = commentInput.value.trim();

    if (text === "") {
        alert("Enter a comment.");
        return;
    }

    comments.push({
        id: Date.now(),
        text: text,
        replies: []
    });

    commentInput.value = "";

    renderComments();

});

function renderComments() {

    commentList.innerHTML = "";

    comments.forEach(function (comment) {

        const div = document.createElement("div");

        div.className = "border p-4 rounded";

        let repliesHTML = "";

        comment.replies.forEach(function (reply) {

            repliesHTML += `
                <div class="ml-8 mt-2 border-l-2 pl-4 text-gray-700">
                    ${reply}
                </div>
            `;

        });

        div.innerHTML = `
            <p class="font-semibold">${comment.text}</p>

            <button
                class="replyBtn mt-3 bg-green-600 text-white px-3 py-1 rounded"
                data-id="${comment.id}"
            >
                Reply
            </button>

            <div
                id="replyBox-${comment.id}"
                class="mt-3"
            ></div>

            <div class="mt-3">
                ${repliesHTML}
            </div>
        `;

        commentList.appendChild(div);

    });

    document.querySelectorAll(".replyBtn").forEach(function (button) {

        button.addEventListener("click", function () {

            const id = Number(button.dataset.id);

            showReplyInput(id);

        });

    });

}

function showReplyInput(id) {

    const box = document.getElementById(`replyBox-${id}`);

    box.innerHTML = `
        <input
            id="replyInput-${id}"
            type="text"
            placeholder="Write a reply..."
            class="border p-2 rounded w-full mb-2"
        >

        <button
            onclick="addReply(${id})"
            class="bg-blue-600 text-white px-3 py-1 rounded"
        >
            Submit Reply
        </button>
    `;

}

function addReply(id) {

    const input = document.getElementById(`replyInput-${id}`);

    const text = input.value.trim();

    if (text === "") {
        alert("Enter a reply.");
        return;
    }

    const comment = comments.find(function (item) {

        return item.id === id;

    });

    comment.replies.push(text);

    renderComments();

}