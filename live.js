// Says how old the page is, and copies commands. Without this script the date alone stands there, and commands are copied by hand.
const read = document.getElementById("read"), ago = document.getElementById("ago");
const tell = () => {
  const minutes = Math.max(0, Math.round((Date.now() - Date.parse(read.dataset.at)) / 60000)), hours = Math.floor(minutes / 60);
  const text = minutes < 2 ? "That was just now." : hours < 1 ? `That was ${minutes} minutes ago.` : hours < 48 ? `That was ${hours} ${hours === 1 ? "hour" : "hours"} ago.` : `That was ${Math.floor(hours / 24)} days ago.`;
  ago.textContent = hours < 6 ? text : text + " Our program that builds this page stands still.";
  read.classList.toggle("old", hours >= 6);
};
tell();
setInterval(tell, 60000);
for (const lines of document.querySelectorAll("details pre, .command")) {
  const button = Object.assign(document.createElement("button"), { type: "button", className: "copy", textContent: "Copy" });
  button.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(lines.textContent); button.textContent = "Copied"; } catch { getSelection().selectAllChildren(lines); button.textContent = "Marked, now copy it"; }
    setTimeout(() => { button.textContent = "Copy"; }, 3000);
  });
  lines.after(button);
}
