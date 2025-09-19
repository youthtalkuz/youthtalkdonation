function copyNumber() {
    const numberText = document.getElementById("ecocash-number").innerText;
    navigator.clipboard.writeText(numberText).then(() => {
        const message = document.getElementById("copy-message");
        message.style.display = "block";
        setTimeout(() => {
            message.style.display = "none";
        }, 2000);
    });
}


