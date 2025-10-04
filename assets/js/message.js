let messagecontainer = document.getElementById('message-container');
let messagearea = document.getElementById('message-area');

messagecontainer.addEventListener("click", function () {
    messagearea.style.display = messagearea.style.display === "block" ? "none" : "block";
});