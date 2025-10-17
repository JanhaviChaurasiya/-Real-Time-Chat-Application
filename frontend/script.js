const socket = io();
const input = document.getElementById("message");
const sendBtn = document.getElementById("send");
const chatBox = document.getElementById("chat-box");

sendBtn.addEventListener("click", sendMessage);
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

function sendMessage() {
  const msg = input.value.trim();
  if (msg === "") return;
  socket.emit("chat message", msg);
  input.value = "";
}

socket.on("chat message", (msg) => {
  const div = document.createElement("div");
  div.textContent = msg;
  div.style.margin = "5px 0";
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
});
