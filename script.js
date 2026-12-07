let messages = [
    "Initializing hacking",
    "Reading your files",
    "Password files detected",
    "Sending all passwords and personal files to server",
    "Cleaning up"
];

let container = document.getElementById("terminal");

async function randomDelay() {
    return new Promise((resolve) => {
        let time = 1000 + Math.random() * 6000;
        setTimeout(resolve, time);
    });
}

async function startHacking() {

    for (let message of messages) {

        let p = document.createElement("p");

        p.innerHTML = message + "<span class='dots'>...</span>";

        container.appendChild(p);

        await randomDelay();
    }

    container.innerHTML += "<p>Process completed!</p>";
}

startHacking();