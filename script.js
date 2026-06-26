const inputText = document.getElementById("inputText");
const removeText = document.getElementById("removeText");
const outputText = document.getElementById("outputText");

const words = document.getElementById("words");
const chars = document.getElementById("chars");
const removed = document.getElementById("removed");

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.innerText = message;
  toast.style.display = "block";

  setTimeout(() => {
    toast.style.display = "none";
  }, 1800);
}

document
  .getElementById("removeBtn")
  .addEventListener("click", () => {
    const text = inputText.value;
    const remove = removeText.value.trim();

    if (!text || !remove) {
      showToast(
        "Paste text and enter text to remove."
      );
      return;
    }

    const count =
      text.split(remove).length - 1;

    const cleaned =
      text.split(remove).join("");

    outputText.value = cleaned;

    removed.textContent = count;

    words.textContent =
      cleaned.trim()
        ? cleaned.trim().split(/\s+/).length
        : 0;

    chars.textContent = cleaned.length;

    showToast(
      "Text cleaned successfully!"
    );
  });

document
  .getElementById("copyBtn")
  .addEventListener("click", async () => {
    if (!outputText.value) return;

    await navigator.clipboard.writeText(
      outputText.value
    );

    showToast("Copied!");
  });

document
  .getElementById("clearBtn")
  .addEventListener("click", () => {
    inputText.value = "";
    removeText.value = "";
    outputText.value = "";

    words.textContent = 0;
    chars.textContent = 0;
    removed.textContent = 0;

    showToast("Cleared!");
  });

document
  .getElementById("themeBtn")
  .addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });