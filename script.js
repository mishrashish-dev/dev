const typeLines = Array.from(document.querySelectorAll(".hero-stage__line")).map((line) => ({
  text: line.querySelector(".hero-stage__text"),
  cursor: line.querySelector(".hero-stage__cursor"),
}));

const wait = (delay) => new Promise((resolve) => window.setTimeout(resolve, delay));

const resetSequence = () => {
  for (const line of typeLines) {
    if (line.text) {
      line.text.textContent = "";
    }

    if (line.cursor) {
      line.cursor.classList.remove("is-active");
    }
  }
};

const typeLine = async (line, speed) => {
  const textValue = line.text?.dataset.text ?? "";

  if (!line.text || !line.cursor) {
    return;
  }

  for (const entry of typeLines) {
    entry.cursor?.classList.remove("is-active");
  }

  line.cursor.classList.add("is-active");

  for (let index = 1; index <= textValue.length; index += 1) {
    line.text.textContent = textValue.slice(0, index);
    await wait(speed);
  }
};

const runTypeSequence = async () => {
  while (true) {
    resetSequence();

    for (const line of typeLines) {
      await typeLine(line, 65);
      await wait(250);
    }

    await wait(3000);
  }
};

runTypeSequence();
