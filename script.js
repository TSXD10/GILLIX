async function askGILLIX() {
  let input = document.getElementById("userInput").value;
  let responseBox = document.getElementById("response");

  if (input === "") {
    responseBox.innerHTML = "⚠️ Please type something.";
    return;
  }

  responseBox.innerHTML = "🤖 GILLIX is thinking...";

  const res = await fetch("http://localhost:3000/ask", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ message: input })
  });

  const data = await res.json();
  responseBox.innerHTML = "<b>GILLIX:</b><br><br>" + data.reply;
}