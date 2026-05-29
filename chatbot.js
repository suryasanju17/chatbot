// Get DOM elements
const API_KEY = "AIzaSyAuZNpY2skC8LhU7_2snPfDxE76Oi9SxuI";
const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

/* 
   Function to add a message to the chat UI
   sender = "user" or "bot"
*/
function addMessage(text, sender) {
    const messageDiv = document.createElement("div");

    // Add classes for styling
    messageDiv.classList.add("message", sender);

    // Insert text
    messageDiv.innerText = text;

    // Append to chat box
    chatBox.appendChild(messageDiv);

    // Auto scroll to bottom
    chatBox.scrollTop = chatBox.scrollHeight;
}

/*
   Bot response logic (simple rules)
*/
function getBotResponse(input) {
    input = input.toLowerCase();

    if (input.includes("hello") || input.includes("hi")) {
        return "Hi there! How can I help you?";
    } 
    else if (input.includes("how are you")) {
        return "I'm just code, but I'm doing great!";
    } 
    else if (input.includes("bye")) {
        return "Goodbye! Have a nice day 😊";
    }
    else if(input.includes("who is neelima")){
         return "neelima is  😊";
    }
    else {
        return "Sorry, I didn't understand that.";
    }
}

/*
   Handle sending message
*/
function handleSend() {
    const text = userInput.value.trim();

    if (text === "") return;

    // Show user message
    addMessage(text, "user");

    // Clear input
    userInput.value = "";

    // Show typing indicator
    const typingDiv = document.createElement("div");
    typingDiv.classList.add("message", "bot");
    typingDiv.innerText = "Typing...";
    chatBox.appendChild(typingDiv);

    chatBox.scrollTop = chatBox.scrollHeight;

    // Simulate delay
    setTimeout(() => {
        // Remove typing indicator
        chatBox.removeChild(typingDiv);

        // Get bot reply
        const response = getBotResponse(text);

        // Show bot response
        addMessage(response, "bot");
    }, 1000);
}

/*
   Event Listeners
*/

// Button click
sendBtn.addEventListener("click", handleSend);

// Enter key press
userInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        handleSend();
    }
});