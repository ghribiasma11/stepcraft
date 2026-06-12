(function () {
  const token = window.StepCraftToken;
  if (!token) return;

  const API_URL = window.StepCraftAPI || 'http://localhost:8000';

  let steps = [];
  let currentIndex = 0;
  let bubble = null;

  fetch(`${API_URL}/api/v1/embed/guide/${token}`)
    .then((res) => res.json())
    .then((data) => {
      steps = data.steps;
      if (steps.length > 0) showStep(0);
    })
    .catch((err) => console.error('[StepCraft] Erreur API:', err));

  function showStep(index) {
    removeBubble();

    const step = steps[index];
    if (!step) return;

    const target = document.querySelector(step.selector);
    if (!target) {
      console.warn(`[StepCraft] Élément introuvable: ${step.selector}`);
      return;
    }

    const rect = target.getBoundingClientRect();

    bubble = document.createElement('div');
    bubble.id = 'stepcraft-bubble';
    bubble.innerHTML = `
  <div style="
    position: absolute;
    top: ${rect.bottom + window.scrollY + 14}px;
    left: ${rect.left + window.scrollX}px;
    width: min(360px, calc(100vw - 24px));
    background: rgba(255, 255, 255, 0.96);
    color: #111827;
    padding: 18px;
    border-radius: 20px;
    border: 1px solid rgba(15, 23, 42, 0.08);
    box-shadow:
      0 24px 60px rgba(15, 23, 42, 0.18),
      0 2px 8px rgba(15, 23, 42, 0.06);
    backdrop-filter: blur(18px);
    font-family: Inter, ui-sans-serif, system-ui, sans-serif;
    z-index: 999999;
  ">
    <div style="
      display:flex;
      justify-content:space-between;
      align-items:flex-start;
      gap:12px;
      margin-bottom:14px;
    ">
      <div style="
        width:40px;
        height:40px;
        border-radius:14px;
        display:grid;
        place-items:center;
        background: linear-gradient(135deg, #22c55e, #0ea5e9);
        color:#fff;
        font-weight:700;
        flex:0 0 auto;
      ">
        ${index + 1}
      </div>

      <div style="flex:1;">
        <div style="
          font-size:12px;
          font-weight:700;
          letter-spacing:.08em;
          text-transform:uppercase;
          color:#64748b;
          margin-bottom:6px;
        ">
          Étape ${index + 1} / ${steps.length}
        </div>
        <div style="
          font-size:15px;
          line-height:1.6;
          color:#0f172a;
          font-weight:500;
        ">
          ${step.content}
        </div>
      </div>
    </div>

    <div style="
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:12px;
      margin-top:16px;
    ">
      <span style="
        font-size:12px;
        color:#64748b;
      ">
        ${index + 1} / ${steps.length}
      </span>

      ${
        index < steps.length - 1
          ? `<button id="sc-next" style="
              background: linear-gradient(135deg, #111827, #334155);
              color:#fff;
              border:none;
              padding:10px 16px;
              border-radius:12px;
              cursor:pointer;
              font-size:13px;
              font-weight:600;
              box-shadow: 0 10px 20px rgba(15, 23, 42, 0.14);
            ">Suivant →</button>`
          : `<button id="sc-close" style="
              background: linear-gradient(135deg, #16a34a, #22c55e);
              color:#fff;
              border:none;
              padding:10px 16px;
              border-radius:12px;
              cursor:pointer;
              font-size:13px;
              font-weight:700;
              box-shadow: 0 10px 20px rgba(34, 197, 94, 0.18);
            ">Terminer ✓</button>`
      }
    </div>
  </div>
`;

    document.body.appendChild(bubble);

    const btn = document.getElementById('sc-next') || document.getElementById('sc-close');
    if (btn) {
      btn.addEventListener('click', () => {
        if (index < steps.length - 1) {
          currentIndex++;
          showStep(currentIndex);
        } else {
          removeBubble();
        }
      });
    }
  }

  function removeBubble() {
    const old = document.getElementById('stepcraft-bubble');
    if (old) old.remove();
  }
})();