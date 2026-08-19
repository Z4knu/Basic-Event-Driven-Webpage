// Select HTML elements using querySelector()
const pageContainer = document.querySelector("#pageContainer");
const mainHeading = document.querySelector("#mainHeading");
const nameInput = document.querySelector("#nameInput");
const greetingButton = document.querySelector("#greetingButton");
const backgroundButton = document.querySelector("#backgroundButton");
const resetButton = document.querySelector("#resetButton");
const messageArea = document.querySelector("#messageArea");

// Store the original webpage appearance
const originalHeading = "Welcome to My Event-Driven Webpage";
const originalBackground = "white";

// Event Handler: Greeting button click
function handleGreetingClick() {
    const name = nameInput.value.trim();

    if (name === "") {
        mainHeading.textContent = "Please enter your name.";
        messageArea.textContent = "Name input cannot be empty.";
        console.log("Greeting button clicked with empty input.");
    } else {
        mainHeading.textContent = `Hello, ${name}!`;
        messageArea.textContent = `Welcome, ${name}!`;
        console.log(`Greeting displayed for ${name}.`);
    }
}

// Event Handler: Background button click
function handleBackgroundClick() {
    pageContainer.style.backgroundColor = "#d9f0ff";
    document.body.style.backgroundColor = "#87ceeb";

    messageArea.textContent = "The background color has been changed.";
    console.log("Background color changed.");
}

// Event Handler: Reset button click
function handleResetClick() {
    mainHeading.textContent = originalHeading;
    nameInput.value = "";
    document.body.style.backgroundColor = originalBackground;
    pageContainer.style.backgroundColor = originalBackground;
    messageArea.textContent = "";

    console.log("Webpage has been reset.");
}

// Event Handler: Input event
function handleInput() {
    const currentText = nameInput.value;

    if (currentText === "") {
        messageArea.textContent = "";
    } else {
        messageArea.textContent = `You are typing: ${currentText}`;
    }

    console.log(`Input event: ${currentText}`);
}

// Event Handler: Mouseover event
function handleMouseover(event) {
    console.log(`The mouse is over the ${event.target.textContent} button.`);
}


// Event Listener: Greeting button
greetingButton.addEventListener("click", handleGreetingClick);

// Event Listener: Background button
backgroundButton.addEventListener("click", handleBackgroundClick);

// Event Listener: Reset button
resetButton.addEventListener("click", handleResetClick);

// Event Listener: Input field
nameInput.addEventListener("input", handleInput);

// Event Listener: Mouseover for buttons
greetingButton.addEventListener("mouseover", handleMouseover);
backgroundButton.addEventListener("mouseover", handleMouseover);
resetButton.addEventListener("mouseover", handleMouseover);