/* ============================================
   FEATURE 1: THE SWITCH
   flips the whole page between two worldviews
   ============================================ */

const theSwitch = document.getElementById("the-switch");
const switchNote = document.getElementById("switch-note");

const NOTES = {
  classical:
    "// currently viewing: CLASSICAL MODE. everything on this page is rigid, gridded, and planned.",
  embodied:
    "~ currently viewing: embodied mode. things lean, drift, and ease. the page has a body now."
};

theSwitch.addEventListener("click", () => {
  const goingEmbodied = document.body.classList.contains("classical");

  document.body.classList.toggle("classical", !goingEmbodied);
  document.body.classList.toggle("embodied", goingEmbodied);

  theSwitch.setAttribute("aria-pressed", String(goingEmbodied));
  switchNote.textContent = goingEmbodied ? NOTES.embodied : NOTES.classical;
});


/* ============================================
   FEATURE 2: TWO BUTTONS, TWO MINDS
   ============================================ */

/* ----- the classical button -----
   sense -> think -> act. slowly. with paperwork. */

const btnClassical = document.getElementById("btn-classical");
const statusClassical = document.getElementById("status-classical");

const PIPELINE = [
  ["> SENSING INPUT... click detected at peripheral device.", 700],
  ["> BUILDING INTERNAL MODEL OF WORLD... (this takes a while)", 1000],
  ["> PLANNING OPTIMAL RESPONSE... evaluating 1 option. selected.", 900],
  ["> EXECUTING ACTION...", 500]
];

let classicalBusy = false;

btnClassical.addEventListener("click", () => {
  if (classicalBusy) return;
  classicalBusy = true;
  btnClassical.disabled = true;

  const start = Date.now();
  let delay = 0;

  PIPELINE.forEach(([msg, wait]) => {
    delay += wait;
    setTimeout(() => {
      statusClassical.textContent = msg;
    }, delay - wait);
  });

  setTimeout(() => {
    const elapsed = Date.now() - start;
    statusClassical.textContent =
      "> HELLO. response complete in " + elapsed + "ms.\n> returning to idle.";
    btnClassical.disabled = false;
    classicalBusy = false;
  }, delay);
});


/* ----- the embodied button -----
   no pipeline. no model. it just reacts,
   because you and it are one loop. */

const btnEmbodied = document.getElementById("btn-embodied");
const statusEmbodied = document.getElementById("status-embodied");

function wakeUp() {
  btnEmbodied.classList.add("awake");
  statusEmbodied.textContent =
    "hello! (reacted in ~0ms. it felt you coming.)";
}

function calmDown() {
  btnEmbodied.classList.remove("awake");
  statusEmbodied.textContent = "resting. but paying attention.";
}

btnEmbodied.addEventListener("mouseenter", wakeUp);
btnEmbodied.addEventListener("mouseleave", calmDown);

/* touch devices don't hover, so touch = instant hello too */
btnEmbodied.addEventListener("touchstart", (e) => {
  wakeUp();
  setTimeout(calmDown, 1200);
}, { passive: true });

btnEmbodied.addEventListener("click", () => {
  statusEmbodied.textContent =
    "hello again. no plan was made. no model was built. we just... did it.";
});
