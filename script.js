// Refs
const gridButton = document.getElementById("grid-size-button");
const gridInput = document.getElementById("grid-size-input");
const hoverModeSelect = document.getElementById("hover-mode");

// DL Button
const downloadButton = document.getElementById("download-button");

// Create a Grid
gridButton.addEventListener("click", () => {
  const size = Number(gridInput.value);

  // Skip Invalids
  if (size < 1 || size > 100 || isNaN(size)) {
    return;
  }

  createGrid(size);
});

// Download Button
downloadButton.addEventListener("click", () => {
  const container = document.getElementById("container");

  // Use html2canvas to render the container
  html2canvas(container).then((canvas) => {
    // Convert canvas to data URL
    const image = canvas.toDataURL("image/png");

    // Create a temporary link element
    const link = document.createElement("a");
    link.href = image;
    link.download = "etch-a-sketch.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
});

function createGrid(size) {
  // Get Refs, Clear
  const container = document.getElementById("container");
  container.innerHTML = "";

  // Update CSS via JS
  container.style.setProperty("--grid-size", size);

  // Get Size and For Loop
  const totalSquares = size * size;
  for (let i = 0; i < totalSquares; i++) {
    const square = document.createElement("div");
    square.classList.add("square");

    // Hover with Increasing Darkness
    square.dataset.darkness = "0";

    square.addEventListener("mouseenter", function (e) {
      const mode = hoverModeSelect.value;

      // LMB held down override: always full black
      if (e.buttons === 1) {
        square.dataset.darkness = "100";
        square.style.backgroundColor = "rgb(0,0,0)";
        return;
      }

      switch (mode) {
        case "basic":
          square.dataset.darkness = "100";
          square.style.backgroundColor = "rgb(0,0,0)";
          break;

        case "gradual":
          let darkness = Number(square.dataset.darkness);
          if (darkness < 100) {
            darkness += 5;
            square.dataset.darkness = darkness;
            const shade = 255 - (255 * darkness) / 100;
            square.style.backgroundColor = `rgb(${shade}, ${shade}, ${shade})`;
          }
          break;

        case "random":
          const randomColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
          square.style.backgroundColor = randomColor;
          break;

        default:
          // fallback just in case
          square.style.backgroundColor = "black";
          break;
      }
    });
    container.appendChild(square);
  }
}

createGrid(16);
