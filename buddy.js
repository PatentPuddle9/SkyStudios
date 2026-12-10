(() => {
  const form = document.getElementById("buddy-form");
  const input = document.getElementById("buddy-command");
  const output = document.getElementById("buddy-output");
  if (!form || !input || !output) return;

  const responses = {
    help: [
      "AVAILABLE COMMANDS:",
      "help     - display this list",
      "status   - display core service status",
      "modules  - list connected modules",
      "history  - display recent system events",
      "identity - display system identification"
    ],
    status: [
      "CORE SERVICE: ONLINE",
      "DETECTION NETWORK: LINKED",
      "DEFENSE RESPONSE: STANDBY",
      "DIRECTOR AUTHORITY: CONFIRMED",
      "ALL PRIMARY SERVICES REPORTING."
    ],
    modules: [
      "BUILDING CONDITION MONITOR ........ ONLINE",
      "ACCESS EVENT REGISTRY ............. ONLINE",
      "SECURITY ALERT COORDINATION ....... ONLINE",
      "RESPONSE DESK CONNECTION .......... STANDBY"
    ],
    history: [
      "08:00:04  B.U.D.D.Y. core initialized.",
      "08:00:07  Facility modules connected.",
      "08:00:11  Central node synchronization complete.",
      "08:01:02  Director authority confirmed.",
      "08:01:03  All instructions remain subject to director approval."
    ],
    identity: [
      "B.U.D.D.Y.",
      "BUILDING UTILITY FOR DETECTION & DEFENSE YIELD",
      "CENTRAL FACILITY NODE 01",
      "BUILD 0.8.7 / ESTABLISHED 1987"
    ]
  };

  const appendLine = (text, className = "") => {
    const line = document.createElement("p");
    if (className) line.className = className;
    line.textContent = text;
    output.appendChild(line);
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const command = input.value.trim().toLowerCase();
    if (!command) return;

    appendLine("BUDDY> " + command, "buddy-prompt");

    if (responses[command]) {
      responses[command].forEach((line) => appendLine(line));
    } else {
      appendLine("COMMAND NOT RECOGNIZED. Type help to view available commands.", "buddy-warning");
    }

    output.scrollTop = output.scrollHeight;
    input.value = "";
    input.focus();
  });
})();
