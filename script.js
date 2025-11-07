const blob = document.getElementById("blob");

document.body.onpointermove = (event) => {
  const { clientX, clientY } = event;

  blob.animate(
    {
      left: `${clientX}px`,
      top: `${clientY}px`,
    },
    { duration: 2000, fill: "forwards" }
  );
};

const letters = "aBcdeFGhiJklMnOpQrstuVWxyZ";
document.querySelector("h1").onmouseover = (event) => {
  let iterations = 0;
  const interval = setInterval(() => {
    event.target.innerText = event.target.innerText
      .split("")
      .map((letter, index) => {
        if (index < iterations) {
          return event.target.dataset.value[index];
        }
        return letters[Math.floor(Math.random() * 26)];
      })
      .join("");
    if (iterations > event.target.dataset.value.length) {
      clearInterval(interval);
    }
    iterations += 1;
  }, 100);
};

window.onmousemove = (e) => {
  const precent = e.clientY / window.innerHeight,
    y = precent * navigator.offsetHeight * -1;
  navigator.animate(
    {
      transform: `translateY(${y}px)`,
    },
    {
      fill: "forwards",
      duration: 4000,
    }
  );
};

function viewResume() {
  window.location = "pdf.php";
}
