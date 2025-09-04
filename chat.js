const socket = io("http://localhost:5000");
let room = "";
const username = localStorage.getItem("username");

function joinRoom() {
  room = document.getElementById("room").value;
  socket.emit("joinRoom", { room, username });
}

function sendMessage() {
  const msg = document.getElementById("msg").value;
  socket.emit("chatMessage", { room, username, msg });
  document.getElementById("msg").value = "";
}

socket.on("message", (data) => {
  const chatDiv = document.getElementById("chat");
  const p = document.createElement("p");
  p.innerText = `${data.username}: ${data.msg}`;
  chatDiv.appendChild(p);
});
