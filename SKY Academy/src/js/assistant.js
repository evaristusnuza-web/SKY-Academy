const chatWindow = document.getElementById("chatWindow");
const chatInput = document.getElementById("chatInput");
const sendBtn = document.getElementById("sendBtn");

const replies = [
  "Try 20 minutes of past papers, then review common errors with the marking guide.",
  "Focus on key formulae and solve 5 mixed problems from your workbook today.",
  "Start with two high-priority tasks, schedule breaks, and end with a quick recap quiz.",
  "I recommend revising one past GCE paper daily and logging your scores in the dashboard.",
];

const sendMessage = () => {
  const text = chatInput.value.trim();
  if (!text) return;
  const userBubble = document.createElement("div");
  userBubble.className = "chat-bubble user";
  userBubble.textContent = text;
  chatWindow.appendChild(userBubble);

  const botBubble = document.createElement("div");
  botBubble.className = "chat-bubble bot";
  botBubble.textContent = replies[Math.floor(Math.random() * replies.length)];
  chatWindow.appendChild(botBubble);

  chatWindow.scrollTop = chatWindow.scrollHeight;
  chatInput.value = "";
};

sendBtn.addEventListener("click", sendMessage);
chatInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") sendMessage();
});
