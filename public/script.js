// const form = document.getElementById('chat-form');
// const input = document.getElementById('user-input');
// const chatBox = document.getElementById('chat-box');

// form.addEventListener('submit', function (e) {
//   e.preventDefault();

//   const userMessage = input.value.trim();
//   if (!userMessage) return;

//   appendMessage('user', userMessage);
//   input.value = '';

//   // Simulasi dummy balasan bot (placeholder)
//   setTimeout(() => {
//     appendMessage('bot', 'Gemini is thinking... (this is dummy response)');
//   }, 1000);
// });

// function appendMessage(sender, text) {
//   const msg = document.createElement('div');
//   msg.classList.add('message', sender);
//   msg.textContent = text;
//   chatBox.appendChild(msg);
//   chatBox.scrollTop = chatBox.scrollHeight;
// }

// ! penyesuaian pertama
// const chatForm = document.getElementById("chat-form");
// const userInput = document.getElementById("user-input");
// const chatBox = document.getElementById("chat-box");

// // Add message to chat UI
// function addMessage(text, sender) {
//   const msg = document.createElement("div");
//   msg.className = sender === "user" ? "user-message" : "bot-message";
//   msg.textContent = text;
//   chatBox.appendChild(msg);

//   // Scroll to bottom automatically
//   chatBox.scrollTop = chatBox.scrollHeight;

//   return msg; // return reference for updating "Thinking..." later
// }

// chatForm.addEventListener("submit", async (e) => {
//   e.preventDefault();

//   const message = userInput.value.trim();
//   if (!message) return;

//   // Show user message
//   addMessage(message, "user");

//   // Clear input field
//   userInput.value = "";

//   // Placeholder bot message
//   const thinkingMsg = addMessage("Thinking...", "bot");

//   try {
//     const response = await fetch("/api/chat", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         conversation: [
//           { role: "user", text: message }
//         ]
//       })
//     });

//     if (!response.ok) {
//       thinkingMsg.textContent = "Failed to get response from server.";
//       return;
//     }

//     const data = await response.json();

//     if (!data.result) {
//       thinkingMsg.textContent = "Sorry, no response received.";
//       return;
//     }

//     // Replace Thinking with AI response
//     thinkingMsg.textContent = data.result;

//   } catch (error) {
//     console.error("Fetch error:", error);
//     thinkingMsg.textContent = "Failed to process request.";
//   }
// });

// ! penyesuaian kedua + css (di file style.css)

// const chatForm = document.getElementById("chat-form");
// const userInput = document.getElementById("user-input");
// const chatBox = document.getElementById("chat-box");

// // Add message to chat UI
// function addMessage(text, sender) {
//   const msg = document.createElement("div");
//   msg.className = sender === "user" ? "chat-bubble user" : "chat-bubble bot";
//   msg.textContent = text;
//   chatBox.appendChild(msg);

//   chatBox.scrollTop = chatBox.scrollHeight;
//   return msg;
// }

// // Create animated loading bubble
// function addThinkingBubble() {
//   const bubble = document.createElement("div");
//   bubble.className = "chat-bubble bot thinking";
//   bubble.innerHTML = `
//     <span class="typing-dot"></span>
//     <span class="typing-dot"></span>
//     <span class="typing-dot"></span>
//   `;
//   chatBox.appendChild(bubble);
//   chatBox.scrollTop = chatBox.scrollHeight;
//   return bubble;
// }

// chatForm.addEventListener("submit", async (e) => {
//   e.preventDefault();
//   const message = userInput.value.trim();
//   if (!message) return;

//   addMessage(message, "user");
//   userInput.value = "";

//   const thinkingMsg = addThinkingBubble();

//   try {
//     const response = await fetch("/api/chat", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         conversation: [{ role: "user", text: message }]
//       })
//     });

//     const data = await response.json();

//     if (!response.ok || !data.result) {
//       thinkingMsg.classList.remove("thinking");
//       thinkingMsg.textContent = "Failed to get response.";
//       return;
//     }

//     thinkingMsg.classList.remove("thinking");
//     thinkingMsg.textContent = data.result;

//   } catch (error) {
//     console.error(error);
//     thinkingMsg.classList.remove("thinking");
//     thinkingMsg.textContent = "Error connecting to server.";
//   }
// });

// ! penyesuaian ketiga dnegan + html + css
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

// Add message to UI
function addMessage(text, sender) {
  const bubble = document.createElement("div");
  bubble.className = sender === "user" ? "chat-bubble user" : "chat-bubble bot";
  bubble.textContent = text;
  chatBox.appendChild(bubble);
  chatBox.scrollTop = chatBox.scrollHeight;
  return bubble;
}

// Add thinking bubble animation
function addThinkingBubble() {
  const bubble = document.createElement("div");
  bubble.className = "chat-bubble bot thinking";
  bubble.innerHTML = `
    <span class="typing-dot"></span>
    <span class="typing-dot"></span>
    <span class="typing-dot"></span>
  `;
  chatBox.appendChild(bubble);
  chatBox.scrollTop = chatBox.scrollHeight;
  return bubble;
}

// Submit event
chatForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const message = userInput.value.trim();
  if (!message) return;

  addMessage(message, "user");
  userInput.value = "";

  const thinkingMsg = addThinkingBubble();

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        conversation: [{ role: "user", text: message }]
      })
    });

    const data = await response.json();

    thinkingMsg.classList.remove("thinking");
    if (!response.ok || !data.result) {
      thinkingMsg.textContent = "Failed to get response.";
      return;
    }

    thinkingMsg.textContent = data.result;

  } catch (error) {
    thinkingMsg.classList.remove("thinking");
    thinkingMsg.textContent = "Error connecting to server.";
  }
});

