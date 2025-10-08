const button = document.querySelector("button");
const messageParagraph = document.getElementById("message");

button.addEventListener("click", function () {
    messageParagraph.textContent = "🎉 You clicked the button!";
    messageParagraph.style.color = "#007bff";
    messageParagraph.style.fontWeight = "bold";
});