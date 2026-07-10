/* Caderno de Vendas — Tomás Jamba Wehunga
   App standalone (vanilla JS) — persiste em localStorage do dispositivo. */

const CATEGORIES = [
  { id: "roupas", label: "Roupas", swatch: "#3B6E5E", icon: "shirt" },
  { id: "calcados", label: "Calçados", swatch: "#A8432F", icon: "footprints" },
  { id: "outros", label: "Outros", swatch: "#7A6A4F", icon: "package" },
];

const ICONS = {
  shirt: '<svg class="ic" width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3l3 3-3 9H8L5 6l3-3 1 2a3 3 0 0 0 6 0z"/></svg>',
  footprints: '<svg class="ic" width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 16c1.5 0 2-1 2-2.5S8.5 10 7 10s-3 1-3 3 1.5 3 3 3z"/><path d="M16 21c1.5 0 2-1 2-2.5S16.5 15 15 15s-3 1-3 3 1.5 3 3 3z"/><path d="M6 10c0-2 1-4 1-5" /><path d="M15 15c0-2 1-4 1-5"/></svg>',
  package: '<svg class="ic" width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/></svg>',
  trendingUp: '<svg class="ic" width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',
  trendingDown: '<svg class="ic" width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l6 6 4-4 8 8"/><path d="M15 17h6v-6"/></svg>',
  wallet: '<svg class="ic" width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/><circle cx="16" cy="14.5" r="1.2" fill="{c}" stroke="none"/></svg>',
  piggy: '<svg class="ic" width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 9a2 2 0 1 1 0 4"/><path d="M3 10c0-3 3-5 7-5 4 0 6 2 7 3h1a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-1c-.4 1-1 2-2 2.6V17a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-.5a8 8 0 0 1-2 0V17a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-2.4C2.8 13.7 2 12.5 2 11c0-.4 0-.7.1-1"/><path d="M6 8V6"/></svg>',
  target: '<svg class="ic" width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill="{c}" stroke="none"/></svg>',
  download: '<svg class="ic" width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 19h16"/></svg>',
  plus: '<svg class="ic" width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16"/><path d="M4 12h16"/></svg>',
  trash: '<svg class="ic" width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13"/></svg>',
};

function icon(name, size, color) {
  return (ICONS[name] || "").replaceAll("{s}", size).replaceAll("{c}", color);
}

function swatchFor(cat) {
  return (CATEGORIES.find((c) => c.id === cat) || {}).swatch || "#7A6A4F";
}

function catLabel(cat) {
  return (CATEGORIES.find((c) => c.id === cat) || {}).label || cat;
}

function fmt(n) {
  try {
    return new Intl.NumberFormat("pt-AO", { style: "currency", currency: "AOA" })
      .format(n || 0)
      .replace("AOA", "Kz");
  } catch (e) {
    return "Kz " + (n || 0).toFixed(2);
  }
}

function todayISO() {
  const d = new Date();
  const tz = d.getTimezoneOffset() * 60000;
  return new Date(d - tz).toISOString().slice(0, 10);
}

function currentMonthKey() {
  return todayISO().slice(0, 7);
}

function monthLabel(key) {
  const [y, m] = key.split("-");
  const d = new Date(Number(y), Number(m) - 1, 1);
  const label = d.toLocaleDateString("pt-AO", { month: "long", year: "numeric" });
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/* ---------- State ---------- */
const STORAGE_KEYS = { entries: "cv_entries", goal: "cv_goal", debts: "cv_debts" };

const state = {
  entries: JSON.parse(localStorage.getItem(STORAGE_KEYS.entries) || "[]"),
  goal: parseFloat(localStorage.getItem(STORAGE_KEYS.goal) || "0") || 0,
  debts: JSON.parse(localStorage.getItem(STORAGE_KEYS.debts) || "[]"),
  filter: "todos",
  type: "entrada",
  category: "roupas",
  editingGoal: false,
};

function persist() {
  localStorage.setItem(STORAGE_KEYS.entries, JSON.stringify(state.entries));
  localStorage.setItem(STORAGE_KEYS.goal, String(state.goal));
  localStorage.setItem(STORAGE_KEYS.debts, JSON.stringify(state.debts));
}

/* ---------- Derived data ---------- */
function computeTotals() {
  const inSum = state.entries.filter((e) => e.type === "entrada").reduce((a, b) => a + b.amount, 0);
  const outSum = state.entries.filter((e) => e.type === "saida").reduce((a, b) => a + b.amount, 0);
  const profit = state.entries
    .filter((e) => e.type === "entrada")
    .reduce((a, b) => a + (b.amount - (b.cost || 0)), 0);
  return { inSum, outSum, balance: inSum - outSum, profit };
}

function computeByCategory() {
  return CATEGORIES.map((c) => {
    const inSum = state.entries
      .filter((e) => e.category === c.id && e.type === "entrada")
      .reduce((a, b) => a + b.amount, 0);
    const outSum = state.entries
      .filter((e) => e.category === c.id && e.type === "saida")
      .reduce((a, b) => a + b.amount, 0);
    return { ...c, inSum, outSum, net: inSum - outSum };
  });
}

function computeMonthly() {
  const map = {};
  state.entries.forEach((e) => {
    const key = e.date.slice(0, 7);
    if (!map[key]) map[key] = { key, inSum: 0, outSum: 0 };
    if (e.type === "entrada") map[key].inSum += e.amount;
    else map[key].outSum += e.amount;
  });
  return Object.values(map).sort((a, b) => (a.key < b.key ? 1 : -1));
}

function computeCurrentMonthIn() {
  const key = currentMonthKey();
  return state.entries
    .filter((e) => e.type === "entrada" && e.date.slice(0, 7) === key)
    .reduce((a, b) => a + b.amount, 0);
}

function computeDebtsOpenTotal() {
  return state.debts.filter((d) => !d.paid).reduce((a, b) => a + b.amount, 0);
}

/* ---------- Actions ---------- */
function addEntry(formData) {
  const val = parseFloat(String(formData.amount).replace(",", "."));
  if (!formData.desc.trim() || isNaN(val) || val <= 0) return;
  const costVal = parseFloat(String(formData.cost || "").replace(",", "."));
  const entry = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    type: formData.type,
    category: formData.category,
    desc: formData.desc.trim(),
    amount: val,
    cost: formData.type === "entrada" && !isNaN(costVal) && costVal > 0 ? costVal : 0,
    date: formData.date,
  };
  state.entries.unshift(entry);
  persist();
  render();
}

function removeEntry(id) {
  state.entries = state.entries.filter((e) => e.id !== id);
  persist();
  render();
}

function saveGoal(val) {
  const n = parseFloat(String(val).replace(",", "."));
  if (!isNaN(n) && n >= 0) state.goal = n;
  state.editingGoal = false;
  persist();
  render();
}

function addDebt(name, amount) {
  const val = parseFloat(String(amount).replace(",", "."));
  if (!name.trim() || isNaN(val) || val <= 0) return;
  state.debts.unshift({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    name: name.trim(),
    amount: val,
    paid: false,
  });
  persist();
  render();
}

function toggleDebtPaid(id) {
  state.debts = state.debts.map((d) => (d.id === id ? { ...d, paid: !d.paid } : d));
  persist();
  render();
}

function removeDebt(id) {
  state.debts = state.debts.filter((d) => d.id !== id);
  persist();
  render();
}

function exportExcel() {
  const totals = computeTotals();
  const monthly = computeMonthly();

  const rows = [...state.entries]
    .sort((a, b) => (a.date < b.date ? -1 : 1))
    .map((e) => ({
      Data: new Date(e.date + "T00:00:00").toLocaleDateString("pt-AO"),
      Tipo: e.type === "entrada" ? "Entrada" : "Saída",
      Categoria: catLabel(e.category),
      Descrição: e.desc,
      Valor: e.amount,
      "Custo de compra": e.type === "entrada" ? e.cost || 0 : "",
      Lucro: e.type === "entrada" ? e.amount - (e.cost || 0) : "",
    }));

  const wb = XLSX.utils.book_new();
  const wsEntries = XLSX.utils.json_to_sheet(rows);
  wsEntries["!cols"] = [{ wch: 12 }, { wch: 10 }, { wch: 12 }, { wch: 36 }, { wch: 14 }, { wch: 16 }, { wch: 14 }];
  XLSX.utils.book_append_sheet(wb, wsEntries, "Lançamentos");

  const summaryRows = [
    { Indicador: "Entradas", Valor: totals.inSum },
    { Indicador: "Saídas", Valor: totals.outSum },
    { Indicador: "Saldo", Valor: totals.balance },
    { Indicador: "Lucro (vendas)", Valor: totals.profit },
    {},
    ...monthly.map((m) => ({
      Indicador: monthLabel(m.key),
      Entradas: m.inSum,
      Saídas: m.outSum,
      Saldo: m.inSum - m.outSum,
    })),
  ];
  const wsSummary = XLSX.utils.json_to_sheet(summaryRows);
  wsSummary["!cols"] = [{ wch: 22 }, { wch: 14 }, { wch: 14 }, { wch: 14 }];
  XLSX.utils.book_append_sheet(wb, wsSummary, "Resumo");

  if (state.debts.length > 0) {
    const debtRows = state.debts.map((d) => ({
      Nome: d.name,
      Valor: d.amount,
      Situação: d.paid ? "Paga" : "Em aberto",
    }));
    const wsDebts = XLSX.utils.json_to_sheet(debtRows);
    wsDebts["!cols"] = [{ wch: 28 }, { wch: 14 }, { wch: 12 }];
    XLSX.utils.book_append_sheet(wb, wsDebts, "Dívidas");
  }

  XLSX.writeFile(wb, `vendas-${currentMonthKey()}.xlsx`);
}

/* ---------- Rendering ---------- */
function render() {
  const totals = computeTotals();
  const byCategory = computeByCategory();
  const monthly = computeMonthly();
  const currentMonthIn = computeCurrentMonthIn();
  const goalProgress = state.goal > 0 ? Math.min(100, (currentMonthIn / state.goal) * 100) : 0;
  const debtsOpenTotal = computeDebtsOpenTotal();
  const maxAbs = Math.max(1, ...byCategory.map((c) => Math.max(c.inSum, c.outSum)));

  const visible = (state.filter === "todos"
    ? state.entries
    : state.entries.filter((e) => e.type === state.filter || e.category === state.filter)
  ).slice().sort((a, b) => (a.date < b.date ? 1 : -1));

  const html = `
    <div class="wrap">
      <header class="card">
        <p class="eyebrow">Caderno de vendas</p>
        <h1 class="title">Caderno de vendas de Tomás Jamba Wehunga</h1>

        <div class="stats">
          ${statCard("Entradas", fmt(totals.inSum), "trendingUp", "#3B6E5E")}
          ${statCard("Saídas", fmt(totals.outSum), "trendingDown", "#A8432F")}
          ${statCard("Saldo", fmt(totals.balance), "wallet", "#C89B3C", true)}
          ${statCard("Lucro (vendas)", fmt(totals.profit), "piggy", "#4C7A9E")}
        </div>

        <div class="goal-box">
          <div class="goal-head">
            <div class="goal-head-label">${icon("target", 14, "#C89B3C")} Meta de faturamento — ${monthLabel(currentMonthKey())}</div>
            ${
              state.editingGoal
                ? `<form id="goal-form" class="goal-form">
                     <input id="goal-input" class="goal-input" inputmode="decimal" placeholder="Ex: 5000" value="${state.goal ? state.goal : ""}" autofocus />
                     <button type="submit" class="goal-save-btn">Salvar</button>
                   </form>`
                : `<button id="goal-edit-btn" class="goal-link-btn">${state.goal > 0 ? "Editar meta" : "Definir meta"}</button>`
            }
          </div>
          ${
            state.goal > 0
              ? `<div class="goal-bar-track"><div class="goal-bar-fill" style="width:${goalProgress}%"></div></div>
                 <div class="goal-caption">${fmt(currentMonthIn)} de ${fmt(state.goal)} (${goalProgress.toFixed(0)}%)</div>`
              : ""
          }
        </div>
      </header>

      <!-- Formulário de lançamento -->
      <form id="entry-form" class="card">
        <div class="field">
          <label>Tipo</label>
          <select id="f-type">
            <option value="entrada" ${state.type === "entrada" ? "selected" : ""}>Entrada (venda)</option>
            <option value="saida" ${state.type === "saida" ? "selected" : ""}>Saída (custo)</option>
          </select>
        </div>
        <div class="field">
          <label>Categoria</label>
          <select id="f-category">
            ${CATEGORIES.map((c) => `<option value="${c.id}" ${state.category === c.id ? "selected" : ""}>${c.label}</option>`).join("")}
          </select>
        </div>
        <div class="field grow">
          <label>Descrição</label>
          <input id="f-desc" placeholder="Ex: Tênis modelo X, tamanho 40" />
        </div>
        <div class="field">
          <label>Valor (Kz)</label>
          <input id="f-amount" class="mono-input" inputmode="decimal" placeholder="0,00" />
        </div>
        ${
          state.type === "entrada"
            ? `<div class="field">
                 <label>Custo de compra (Kz)</label>
                 <input id="f-cost" class="mono-input" inputmode="decimal" placeholder="0,00" />
               </div>`
            : ""
        }
        <div class="field">
          <label>Data</label>
          <input id="f-date" type="date" value="${todayISO()}" />
        </div>
        <button type="submit" class="btn-primary">${icon("plus", 16, "#F6F1E7")} Lançar</button>
      </form>

      <!-- Por categoria -->
      <section class="section">
        <h2 class="section-title">Por categoria</h2>
        ${byCategory
          .map(
            (c) => `
          <div class="cat-card">
            <div class="cat-card-top">
              <div class="cat-card-name">${icon(c.icon, 16, c.swatch)} ${c.label}</div>
              <span class="cat-net" style="color:${c.net >= 0 ? "#3B6E5E" : "#A8432F"}">${fmt(c.net)}</span>
            </div>
            <div class="cat-bar-track">
              <div style="width:${(c.inSum / maxAbs) * 50}%; background:#3B6E5E;"></div>
              <div style="width:${(c.outSum / maxAbs) * 50}%; background:#A8432F; margin-left:auto;"></div>
            </div>
          </div>`
          )
          .join("")}
      </section>

      <!-- Relatório mensal -->
      ${
        monthly.length > 0
          ? `<section class="section">
              <div class="section-head">
                <h2 class="section-title">Relatório mensal</h2>
                <button id="export-btn" class="btn-secondary">${icon("download", 14, "#241F1B")} Exportar para Excel</button>
              </div>
              <div class="table-wrap">
                <table class="report">
                  <thead><tr><th>Mês</th><th style="text-align:right">Entradas</th><th style="text-align:right">Saídas</th><th style="text-align:right">Saldo</th></tr></thead>
                  <tbody>
                    ${monthly
                      .map(
                        (m) => `<tr>
                          <td>${monthLabel(m.key)}</td>
                          <td style="text-align:right;color:#3B6E5E;font-family:'IBM Plex Mono',monospace">${fmt(m.inSum)}</td>
                          <td style="text-align:right;color:#A8432F;font-family:'IBM Plex Mono',monospace">${fmt(m.outSum)}</td>
                          <td style="text-align:right;font-weight:600;font-family:'IBM Plex Mono',monospace">${fmt(m.inSum - m.outSum)}</td>
                        </tr>`
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
            </section>`
          : ""
      }

      <!-- Dívidas -->
      <section class="section">
        <div class="section-head">
          <h2 class="section-title">Dívidas</h2>
          <span class="debt-total" style="color:${debtsOpenTotal > 0 ? "#A8432F" : "#3B6E5E"}">Em aberto: ${fmt(debtsOpenTotal)}</span>
        </div>

        <form id="debt-form" class="card compact">
          <div class="field grow">
            <label>Nome</label>
            <input id="d-name" placeholder="Ex: Fornecedor João / Cliente Maria" />
          </div>
          <div class="field">
            <label>Valor (Kz)</label>
            <input id="d-amount" class="mono-input" inputmode="decimal" placeholder="0,00" />
          </div>
          <button type="submit" class="btn-primary">${icon("plus", 16, "#F6F1E7")} Registar</button>
        </form>

        ${
          state.debts.length === 0
            ? `<div class="empty">Nenhuma dívida registada.</div>`
            : state.debts
                .map(
                  (d) => `
              <div class="debt-row ${d.paid ? "paid" : ""}">
                <div class="tag-left">
                  <input type="checkbox" class="checkbox debt-toggle" data-id="${d.id}" ${d.paid ? "checked" : ""} aria-label="${d.paid ? "Marcar como em aberto" : "Marcar como paga"}" />
                  <div>
                    <div class="debt-name ${d.paid ? "paid" : ""}">${escapeHtml(d.name)}</div>
                    <div class="debt-status">${d.paid ? "Paga" : "Em aberto"}</div>
                  </div>
                </div>
                <div class="tag-right">
                  <span class="debt-amount">${fmt(d.amount)}</span>
                  <button class="icon-btn debt-remove" data-id="${d.id}" aria-label="Excluir dívida">${icon("trash", 16, "#B8AC94")}</button>
                </div>
              </div>`
                )
                .join("")
        }
      </section>

      <!-- Filtros -->
      <div class="filters">
        ${[
          { id: "todos", label: "Todos" },
          { id: "entrada", label: "Entradas" },
          { id: "saida", label: "Saídas" },
          ...CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
        ]
          .map(
            (f) => `<button class="filter-btn ${state.filter === f.id ? "active" : ""}" data-filter="${f.id}">${f.label}</button>`
          )
          .join("")}
      </div>

      <!-- Lançamentos -->
      <section>
        <h2 class="section-title">Lançamentos (${visible.length})</h2>
        ${
          visible.length === 0
            ? `<div class="empty">Nenhum lançamento ainda. Adicione sua primeira venda ou custo acima.</div>`
            : visible
                .map(
                  (e) => `
            <div class="tag">
              <div class="tag-hole"></div>
              <div class="tag-left">
                <span class="tag-swatch" style="background:${swatchFor(e.category)}"></span>
                <div>
                  <div class="tag-desc">${escapeHtml(e.desc)}</div>
                  <div class="tag-meta">
                    ${new Date(e.date + "T00:00:00").toLocaleDateString("pt-AO")} · ${catLabel(e.category)}
                    ${e.type === "entrada" && e.cost > 0 ? ` · custo ${fmt(e.cost)} · lucro ${fmt(e.amount - e.cost)}` : ""}
                  </div>
                </div>
              </div>
              <div class="tag-right">
                <span class="tag-amount" style="color:${e.type === "entrada" ? "#3B6E5E" : "#A8432F"}">${e.type === "entrada" ? "+" : "−"} ${fmt(e.amount)}</span>
                <button class="icon-btn entry-remove" data-id="${e.id}" aria-label="Excluir lançamento">${icon("trash", 16, "#B8AC94")}</button>
              </div>
            </div>`
                )
                .join("")
        }
      </section>
    </div>
  `;

  document.getElementById("app").innerHTML = html;
  attachEvents();
}

function statCard(label, value, iconName, tone, emphasize) {
  return `
    <div class="stat ${emphasize ? "emphasize" : ""}">
      <div class="stat-label">${icon(iconName, 14, tone)} ${label}</div>
      <div class="stat-value">${value}</div>
    </div>`;
}

function attachEvents() {
  const entryForm = document.getElementById("entry-form");
  if (entryForm) {
    document.getElementById("f-type").addEventListener("change", (e) => {
      state.type = e.target.value;
      render();
    });
    document.getElementById("f-category").addEventListener("change", (e) => {
      state.category = e.target.value;
    });
    entryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      addEntry({
        type: document.getElementById("f-type").value,
        category: document.getElementById("f-category").value,
        desc: document.getElementById("f-desc").value,
        amount: document.getElementById("f-amount").value,
        cost: document.getElementById("f-cost") ? document.getElementById("f-cost").value : "",
        date: document.getElementById("f-date").value || todayISO(),
      });
    });
  }

  const goalEditBtn = document.getElementById("goal-edit-btn");
  if (goalEditBtn) {
    goalEditBtn.addEventListener("click", () => {
      state.editingGoal = true;
      render();
    });
  }
  const goalForm = document.getElementById("goal-form");
  if (goalForm) {
    goalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      saveGoal(document.getElementById("goal-input").value);
    });
  }

  const exportBtn = document.getElementById("export-btn");
  if (exportBtn) exportBtn.addEventListener("click", exportExcel);

  const debtForm = document.getElementById("debt-form");
  if (debtForm) {
    debtForm.addEventListener("submit", (e) => {
      e.preventDefault();
      addDebt(document.getElementById("d-name").value, document.getElementById("d-amount").value);
    });
  }

  document.querySelectorAll(".debt-toggle").forEach((el) => {
    el.addEventListener("change", () => toggleDebtPaid(el.dataset.id));
  });
  document.querySelectorAll(".debt-remove").forEach((el) => {
    el.addEventListener("click", () => removeDebt(el.dataset.id));
  });
  document.querySelectorAll(".entry-remove").forEach((el) => {
    el.addEventListener("click", () => removeEntry(el.dataset.id));
  });
  document.querySelectorAll(".filter-btn").forEach((el) => {
    el.addEventListener("click", () => {
      state.filter = el.dataset.filter;
      render();
    });
  });
}

render();

/* ---------- PWA service worker ---------- */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
