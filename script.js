const sendBtn = document.getElementById('send-btn');
const messageInput = document.getElementById('message-input');
const chatBox = document.getElementById('chat-box');

sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
  const message = messageInput.value.trim();
  if (message === '') return;

  const msgElement = document.createElement('div');
  msgElement.textContent = 'You: ' + message;
  msgElement.style.margin = '5px 0';
  chatBox.appendChild(msgElement);

  messageInput.value = '';
  chatBox.scrollTop = chatBox.scrollHeight;
}
