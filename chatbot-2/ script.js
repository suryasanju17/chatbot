const API_KEY = "AIzaSyAuZNpY2skC8LhU7_2snPfDxE76Oi9SxuI"; // 🔴 paste your key here

async function sendMessage() {
  const input = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");

  const userText = input.value;
  if (!userText) return;

  // Show user message
  chatBox.innerHTML += `<div class="message user">${userText}</div>`;
  input.value = "";

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: userText }]
          }]
        }),
      }
    );

    const data = await response.json();

    const botReply =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No response";

    chatBox.innerHTML += `<div class="message bot">${botReply}</div>`;
    chatBox.scrollTop = chatBox.scrollHeight;

  } catch (error) {
    chatBox.innerHTML += `<div class="message bot">Error: ${error.message}</div>`;
  }
}