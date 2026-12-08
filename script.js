const $ = selector => document.querySelector(selector);
const form = $("#leave-form"), list = $("#requests-list"), count = $("#request-count");
const key = "attendx:leave-requests:26100111003", message = $("#leave-message");
const now = new Date(); $(".today-card strong").textContent = Intl.DateTimeFormat("en", { weekday: "short", month: "short", day: "numeric", year: "numeric" }).format(now); $("#leave-date").min = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
function render() { const requests = JSON.parse(localStorage.getItem(key) || "[]"); if (!Array.isArray(requests)) throw new Error("Invalid saved requests.");
  list.replaceChildren(...requests.map(r => { const item = document.createElement("article"); item.className = "request-item"; item.textContent = `${r.type} · ${r.subject} · ${r.date} · ${r.reason} · Pending review`; return item; }));
  count.textContent = `${requests.length} ${requests.length === 1 ? "request" : "requests"}`;
}
try { render(); } catch { message.textContent = "Could not load saved requests. Check browser storage."; }
form.addEventListener("submit", event => { event.preventDefault(); const reason = $("#reason").value.trim(); if (!reason) { message.textContent = "Please enter a reason."; $("#reason").focus(); return; } try { const requests = JSON.parse(localStorage.getItem(key) || "[]"); if (!Array.isArray(requests)) throw new Error("Invalid saved requests."); requests.unshift({ type: $("#leave-type").value, subject: $("#subject").selectedOptions[0].textContent, date: $("#leave-date").value, reason }); localStorage.setItem(key, JSON.stringify(requests)); render(); form.reset(); message.textContent = "Request submitted and saved."; } catch { message.textContent = "Could not save request. Check browser storage."; } });
