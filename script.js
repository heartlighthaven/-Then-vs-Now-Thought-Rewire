const beliefButtons = document.querySelectorAll(".belief-btn");
const thenText = document.getElementById("thenText");
const nowText = document.getElementById("nowText");
const newBelief = document.getElementById("newBelief");
const youngerSelf = document.getElementById("youngerSelf");
const previewContent = document.getElementById("previewContent");

const fillExampleBtn = document.getElementById("fillExampleBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");

const presets = {
  "I have to be perfect to be loved": {
    then: "I have to be perfect to be loved.",
    now: "Love, safety, and worth are not something I have to earn.",
    newBelief: "I am already worthy, even when I struggle.",
    younger: "You never had to be perfect to deserve love."
  },
  "My needs are too much for others": {
    then: "My needs are too much for other people.",
    now: "Healthy relationships make room for honesty, care, and mutual needs.",
    newBelief: "My needs matter, and I am allowed to express them.",
    younger: "You were never too much. You needed support."
  },
  "I have to keep everyone happy to be safe": {
    then: "I have to keep everyone happy to stay safe.",
    now: "Other people’s emotions are not mine to manage all the time.",
    newBelief: "I can be kind without abandoning myself.",
    younger: "You do not have to earn safety by carrying everyone else."
  },
  "I am only safe when I stay quiet": {
    then: "It is safer to stay quiet than to speak honestly.",
    now: "My voice can be used with care, boundaries, and self-respect.",
    newBelief: "I am allowed to speak clearly and still be safe.",
    younger: "Your voice matters, even if others could not hold it well."
  },
  "I have to do everything alone": {
    then: "I have to do everything alone.",
    now: "Support, connection, and asking for help are signs of strength.",
    newBelief: "I am allowed to lean on others and receive care.",
    younger: "You should not have had to carry it all by yourself."
  },
  "Rest means I am lazy or failing": {
    then: "Rest means I am lazy or failing.",
    now: "Rest is part of healing, balance, and being human.",
    newBelief: "Rest supports me; it does not diminish my worth.",
    younger: "You did not need to prove your worth by staying exhausted."
  }
};

function generateEmpowerment(newBeliefValue) {
  if (!newBeliefValue) {
    return "I am allowed to grow, heal, and choose a new way.";
  }

  const belief = newBeliefValue.toLowerCase();

  if (belief.includes("worthy") || belief.includes("worth")) {
    return "My worth is inherent. I do not have to earn it.";
  }
  if (belief.includes("rest")) {
    return "Rest is safe for me. I am allowed to slow down.";
  }
  if (belief.includes("needs")) {
    return "My needs are valid and deserve care.";
  }
  if (belief.includes("voice") || belief.includes("speak")) {
    return "My voice matters. I can express myself safely.";
  }
  if (belief.includes("alone") || belief.includes("support")) {
    return "I am supported, and I do not have to carry everything by myself.";
  }
  if (belief.includes("safe")) {
    return "I can create safety within myself, one gentle step at a time.";
  }
  if (belief.includes("kind")) {
    return "I can care for others without abandoning myself.";
  }

  return "I am allowed to choose beliefs that honor who I am becoming.";
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function updatePreview() {
  const thenValue = thenText.value.trim() || "—";
  const nowValue = nowText.value.trim() || "—";
  const newBeliefValue = newBelief.value.trim() || "—";
  const youngerValue = youngerSelf.value.trim() || "—";
  const empowerment = generateEmpowerment(newBelief.value.trim());

  previewContent.innerHTML = `
    <p><strong>What I learned then:</strong> ${escapeHtml(thenValue)}</p>
    <p><strong>What’s actually true now:</strong> ${escapeHtml(nowValue)}</p>
    <p><strong>New belief I choose:</strong> ${escapeHtml(newBeliefValue)}</p>
    <p><strong>Say this to your younger self:</strong> ${escapeHtml(youngerValue)}</p>
    <p><strong>Empowering truth:</strong> <span id="empowerText">${escapeHtml(empowerment)}</span></p>
  `;
}

function applyPreset(key) {
  const preset = presets[key];
  if (!preset) return;

  thenText.value = preset.then;
  nowText.value = preset.now;
  newBelief.value = preset.newBelief;
  youngerSelf.value = preset.younger;
  updatePreview();
}

function clearFields() {
  thenText.value = "";
  nowText.value = "";
  newBelief.value = "";
  youngerSelf.value = "";
  updatePreview();
}

function copyReflection() {
  const empowerment = generateEmpowerment(newBelief.value.trim());

  const text = `
Then vs Now Thought Rewire

What I learned then:
${thenText.value.trim() || "—"}

What’s actually true now:
${nowText.value.trim() || "—"}

New belief I choose:
${newBelief.value.trim() || "—"}

Say this to your younger self:
${youngerSelf.value.trim() || "—"}

Empowering truth:
${empowerment}
  `.trim();

  navigator.clipboard.writeText(text).then(() => {
    copyBtn.textContent = "Copied";
    setTimeout(() => {
      copyBtn.textContent = "Copy reflection";
    }, 1500);
  }).catch(() => {
    copyBtn.textContent = "Copy failed";
    setTimeout(() => {
      copyBtn.textContent = "Copy reflection";
    }, 1500);
  });
}

beliefButtons.forEach((button) => {
  button.addEventListener("click", () => {
    beliefButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    applyPreset(button.dataset.belief);
  });
});

[thenText, nowText, newBelief, youngerSelf].forEach((field) => {
  field.addEventListener("input", updatePreview);
});

fillExampleBtn.addEventListener("click", () => {
  const activeBtn = document.querySelector(".belief-btn.active");
  const selectedBelief = activeBtn?.dataset.belief || "I have to be perfect to be loved";
  applyPreset(selectedBelief);
});

clearBtn.addEventListener("click", clearFields);
copyBtn.addEventListener("click", copyReflection);

applyPreset("I have to be perfect to be loved");