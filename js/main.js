const testButton = document.querySelector("#test-button");
const result = document.querySelector("#result");

testButton.addEventListener("click", () => {
    result.textContent = "The interaction works correctly!";
});