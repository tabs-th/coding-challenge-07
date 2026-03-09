const headlineInput = document.getElementById('headline-input');
const updateButton = document.getElementById('update-button');
const ctaHeadline = document.getElementById('cta-headline');

updateButton.addEventListener('click', function() {
    const newText = headlineInput.value;

    if (newText !== "") {
        ctaHeadline.textContent = newText;
        headlineInput.value = "";
    } else {
        alert("Please enter some text first!");
    }
});