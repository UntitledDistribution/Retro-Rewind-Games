const form = document.getElementById("theForm");
const dialog = document.getElementById("submitted-dialog");

// Dialog Info

var note = document.getElementById("recordedInfo");

// Main

form.addEventListener("submit", event => {

    event.preventDefault(); // Stops window from automatically refreshing upon clicking submit.

    var data = Array.from(new FormData(form).values());

    note.textContent = "Recorded:\n" + data
    dialog.showModal();
});