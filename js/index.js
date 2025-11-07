const correctPassword = "Akademia";

const inputEl = document.getElementById("password-input");
const buttonEl = document.getElementById("check-button");
const messageEl = document.getElementById("message-display");

function checkPassword() {
  const entered = inputEl.value.trim();

  messageEl.classList.remove("success", "error", "warning");

  if (entered === correctPassword) {
    messageEl.textContent = "✅ Dostęp przyznany!";
    messageEl.classList.add("success");
  } else if (entered.length < 6) {
    messageEl.textContent = "⚠️ Hasło musi mieć co najmniej 6 znaków.";
    messageEl.classList.add("warning");
  } else {
    messageEl.textContent = "❌ Dostęp wzbroniony!";
    messageEl.classList.add("error");
  }
}

buttonEl.addEventListener("click", checkPassword);

inputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkPassword();
});