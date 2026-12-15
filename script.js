
const adviceText = document.querySelector("#advice-text");
const adviceId = document.querySelector("#advice-id");
const newAdviceButton = document.querySelector("#new-advice");
const statusMessage = document.querySelector("#status-message");

async function getAdvice() {
  newAdviceButton.disabled = true;
  statusMessage.textContent = "Loading...";

  try {
    const response = await fetch(
      "https://api.adviceslip.com/advice",
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error("Advice could not be loaded.");
    }

    const data = await response.json();

    adviceId.textContent = `#${data.slip.id}`;
    adviceText.textContent = `“${data.slip.advice}”`;
    statusMessage.textContent = "";

  } catch (error) {
    adviceText.textContent = "Sorry, something went wrong.";
    statusMessage.textContent = "Could not connect to the advice service.";
    console.error("API error:", error);

  } finally {
    newAdviceButton.disabled = false;
  }
}

newAdviceButton.addEventListener("click", getAdvice);

getAdvice();
