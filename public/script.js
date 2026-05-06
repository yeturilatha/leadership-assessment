function createQuestions(containerId, name) {
  const container = document.getElementById(containerId);

  for (let i = 1; i <= 3; i++) {
    const div = document.createElement("div");
    div.className = "question";

    div.innerHTML = `
      <p>${name} Q${i}</p>
      <div class="options">
        ${[1,2,3,4,5].map(n => `
          <label>
            <input type="radio" name="${name}${i}" value="${n}" required> ${n}
          </label>
        `).join("")}
      </div>
    `;

    container.appendChild(div);
  }
}

createQuestions("q1", "decision");
createQuestions("q2", "communication");
createQuestions("q3", "strategy");

function calculateBand(score) {
  if (score <= 7) return "Low";
  if (score <= 11) return "Medium";
  return "High";
}

const form = document.getElementById("form");
const btn = form.querySelector("button");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // 🚫 prevent double submit
  if (btn.disabled) return;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  // ✅ stronger email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email");
    return;
  }

  btn.disabled = true;
  btn.innerText = "Sending...";

  const getScore = (prefix) => {
    let total = 0;
    let answers = [];

    for (let i = 1; i <= 3; i++) {
      const selected = document.querySelector(`input[name="${prefix}${i}"]:checked`);
      if (!selected) return null;
      const value = Number(selected.value);
      total += value;
      answers.push(value);
    }

    return { total, answers };
  };

  const decision = getScore("decision");
  const communication = getScore("communication");
  const strategy = getScore("strategy");

  if (!decision || !communication || !strategy) {
    alert("Please answer all questions");
    btn.disabled = false;
    btn.innerText = "Submit";
    return;
  }

  const scores = {
    decision: decision.total,
    communication: communication.total,
    strategy: strategy.total
  };

  const rawAnswers = {
    decision: decision.answers,
    communication: communication.answers,
    strategy: strategy.answers
  };

  const overall =
    scores.decision +
    scores.communication +
    scores.strategy;

  const bands = {
    decision: calculateBand(scores.decision),
    communication: calculateBand(scores.communication),
    strategy: calculateBand(scores.strategy)
  };

  // summary for UI
  let summary = "";
  if (overall >= 36) {
    summary = "Strong leadership capabilities.";
  } else if (overall >= 24) {
    summary = "Solid leadership potential with room to improve.";
  } else {
    summary = "You should focus on developing leadership skills.";
  }

  try {
    const res = await fetch("/api/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        email,
        scores,
        bands,
        overall,
        rawAnswers
      })
    });

    const data = await res.json();

    if (data.success) {
      document.getElementById("result").innerHTML = `
        <h3 class="success">Email sent successfully!</h3>
        <p><b>Decision:</b> ${scores.decision} (${bands.decision})</p>
        <p><b>Communication:</b> ${scores.communication} (${bands.communication})</p>
        <p><b>Strategy:</b> ${scores.strategy} (${bands.strategy})</p>
        <p><b>Overall Score:</b> ${overall}</p>
        <p><b>Summary:</b> ${summary}</p>
        <p>Check your inbox (and spam folder)</p>
      `;
    } else {
      document.getElementById("result").innerHTML =
        `<p class="error">${data.error}</p>`;
    }

  } catch (err) {
    document.getElementById("result").innerHTML =
      `<p class="error">Something went wrong</p>`;
  }

  btn.disabled = false;
  btn.innerText = "Submit";
});