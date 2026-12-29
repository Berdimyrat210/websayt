const TELEGRAM_USER = "Sapardurdyyev";
const KEY_1_MONTH = "SG-1AY-2026";
const KEY_2_MONTH = "SG-2AY-2026";

const lang = typeof getLang === "function" ? getLang() : "tr";
const t = (typeof translations !== "undefined" && translations.tr) ? (lang === "en" ? translations.en : translations.tr) : {};

function el(tag, props, kids) {
    const n = document.createElement(tag);
    if (props) {
        Object.keys(props).forEach(k => {
            const v = props[k];
            if (k === "style") n.style.cssText = v;
            else if (k === "cls") n.className = v;
            else if (k === "txt") n.textContent = v;
            else if (k.startsWith("on")) n.addEventListener(k.slice(2).toLowerCase(), v);
            else n.setAttribute(k, v);
        });
    }
    if (kids) {
        kids.forEach(c => {
            if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
        });
    }
    return n;
}

document.head.appendChild(el("style", { txt: `
  *{box-sizing:border-box}
  .nav{background:#0f172a;border-bottom:1px solid #1e293b;padding:14px 24px;display:flex;justify-content:space-between;align-items:center}
  .in,.sel{width:100%;padding:11px;background:#1e293b;border:1px solid #334155;color:#fff;border-radius:9px;font-size:14px;margin-bottom:10px}
  .rng{width:100%;accent-color:#8b5cf6;margin-bottom:10px;cursor:pointer}
  .btn{padding:11px 16px;border:none;border-radius:9px;font-weight:700;font-size:14px;cursor:pointer}
  .grad{background:linear-gradient(135deg,#ec4899,#8b5cf6);color:#fff}
  .dark{background:#1e293b;color:#fff;border:1px solid #334155}
  .gold{background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff}
  .hide{display:none!important}
  .land{max-width:1100px;margin:36px auto;padding:0 20px;display:grid;grid-template-columns:1.1fr .9fr;gap:32px;align-items:center}
  @media(max-width:850px){.land{grid-template-columns:1fr}}
  .box{background:#0f172a;border:1px solid #1e293b;padding:26px;border-radius:18px}
  .wrap{max-width:1280px;margin:20px auto;padding:0 20px;display:grid;grid-template-columns:370px 1fr;gap:22px}
  @media(max-width:880px){.wrap{grid-template-columns:1fr}}
  .side{background:#0f172a;border:1px solid #1e293b;border-radius:16px;padding:18px;max-height:85vh;overflow-y:auto}
  .stage{background:#0f172a;border:1px solid #1e293b;border-radius:16px;padding:28px;min-height:540px;display:flex;justify-content:center;align-items:center;overflow:auto}
  .bg-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-bottom:12px}
  .dot-bg{height:28px;border-radius:6px;cursor:pointer;border:2px solid transparent}
  .dot-bg.act{border-color:#fff;transform:scale(1.08)}
  .modal{position:fixed;inset:0;background:rgba(0,0,0,.85);display:flex;justify-content:center;align-items:center;z-index:99;padding:16px}
  .m-card{background:#0f172a;border:1px solid #334155;border-radius:20px;max-width:600px;width:100%;padding:26px;text-align:center}
  .plans{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:18px 0}
  @media(max-width:580px){.plans{grid-template-columns:1fr}}
  .pro-item{transition:0.25s}
  .pro-locked{opacity:0.65}
` }));

let usersDB = JSON.parse(localStorage.getItem("sg_users_db") || "{}");
let currentEmail = localStorage.getItem("sg_active_user") || "";

function getUserPlan() {
    if (!currentEmail || !usersDB[currentEmail]) return "free";
    return usersDB[currentEmail].plan || "free";
}
function isPro() {
    const p = getUserPlan();
    return p === "1m" || p === "2m";
}
function saveUserPlan(p) {
    if (currentEmail && usersDB[currentEmail]) {
        usersDB[currentEmail].plan = p;
        localStorage.setItem("sg_users_db", JSON.stringify(usersDB));
    }
}

let n1 = Math.floor(Math.random() * 8) + 2;
let n2 = Math.floor(Math.random() * 8) + 1;

const userMailEl = el("span", { cls: "hide", style: "font-size:12px;color:#94a3b8;" });
const badgeEl = el("span", { cls: "hide", style: "font-size:13px;font-weight:700;color:#c4b5fd;background:#1e1b4b;padding:6px 12px;border-radius:8px;" });
const offerBtn = el("button", { cls: "btn gold hide", style: "padding:7px 12px;font-size:13px;", txt: t.offerBtn, onclick: () => modal.classList.remove("hide") });
const langSel = el("select", { cls: "sel", style: "width:auto;margin:0;padding:7px;", onchange: e => setLang(e.target.value) }, new Array(
    el("option", { value: "tr", txt: "🇹🇷 Türkçe" }),
    el("option", { value: "en", txt: "🇬🇧 English" })
));
langSel.value = lang;
const outBtn = el("button", { cls: "btn dark hide", style: "padding:7px 12px;font-size:13px;", txt: t.logout, onclick: () => { localStorage.removeItem("sg_active_user"); location.reload(); } });

const nav = el("nav", { cls: "nav" }, new Array(
    el("div", { style: "font-size:20px;font-weight:800;display:flex;align-items:center;gap:8px;" }, new Array(
        el("span", { cls: "grad", style: "padding:4px 10px;border-radius:8px;", txt: "✦" }),
        "Snap Glow B.S ",
        el("small", { style: "color:#a78bfa;font-size:12px;", txt: "PRO" })
    )),
    el("div", { style: "display:flex;gap:8px;align-items:center;flex-wrap:wrap;" }, new Array(userMailEl, badgeEl, offerBtn, langSel, outBtn))
));

const emailIn = el("input", { type: "email", cls: "in", placeholder: t.emailPlace });
const passIn = el("input", { type: "password", cls: "in", placeholder: t.passPlace });
const capIn = el("input", { type: "number", cls: "in", style: "width:80px;margin:0;text-align:center;", placeholder: "?" });

function validateForm() {
    const em = emailIn.value.trim().toLowerCase();
    const pw = passIn.value.trim();
    if (!em.includes("@") || !em.includes(".")) { alert(t.errEmail); return null; }
    if (pw.length < 6) { alert(t.errPass); return null; }
    if (parseInt(capIn.value) !== n1 + n2) { alert(t.errCap); return null; }
    return { em, pw };
}

function handleRegister() {
    const data = validateForm();
    if (!data) return;
    if (usersDB[data.em]) {
        alert(t.errExists);
        return;
    }
    usersDB[data.em] = { password: data.pw, plan: "free" };
    localStorage.setItem("sg_users_db", JSON.stringify(usersDB));
    currentEmail = data.em;
    localStorage.setItem("sg_active_user", currentEmail);
    startStudio(true);
}

function handleLogin() {
    const data = validateForm();
    if (!data) return;
    if (!usersDB[data.em]) {
        alert(t.errNotFound);
        return;
    }
    if (usersDB[data.em].password !== data.pw) {
        alert(t.errWrongPass);
        return;
    }
    currentEmail = data.em;
    localStorage.setItem("sg_active_user", currentEmail);
    startStudio(true);
}

const authBox = el("section", { cls: "land" }, new Array(
    el("div", {}, new Array(
        el("div", { style: "display:inline-block;background:#1e1b4b;color:#c4b5fd;padding:5px 14px;border-radius:99px;font-size:13px;margin-bottom:12px;", txt: t.badge }),
        el("h1", { style: "font-size:34px;margin:0 0 12px;", txt: t.title }),
        el("p", { style: "color:#94a3b8;font-size:15px;margin-bottom:20px;", txt: t.desc }),
        el("div", { style: "display:grid;grid-template-columns:1fr 1fr;gap:12px;background:#0f172a;padding:14px;border-radius:14px;border:1px solid #1e293b;" }, new Array(
            el("div", { style: "background:#1e293b;padding:12px;border-radius:10px;text-align:center;font-size:12px;color:#94a3b8;" }, new Array(
                el("div", { txt: t.before }),
                el("div", { style: "background:#060913;padding:10px;margin-top:8px;font-family:monospace;", txt: 'console.log("test");' })
            )),
            el("div", { cls: "grad", style: "padding:12px;border-radius:10px;text-align:center;font-size:12px;" }, new Array(
                el("div", { txt: t.after }),
                el("div", { style: "background:#060913;padding:10px;margin-top:8px;border-radius:8px;font-family:monospace;color:#38bdf8;", txt: 'console.log("viral! 🚀");' })
            ))
        )),
        el("div", { style: "margin-top:16px;background:linear-gradient(135deg,#1e1b4b,#312e81);border:1px solid #4f46e5;padding:14px;border-radius:14px;font-size:13px;color:#e0e7ff;" }, new Array(
            el("strong", { txt: t.whyTitle }),
            t.whyDesc
        ))
    )),
    el("div", { cls: "box" }, new Array(
        el("h2", { style: "margin-top:0;font-size:20px;", txt: t.authTitle }),
        emailIn,
        passIn,
        el("div", { style: "background:#1e293b;padding:10px;border-radius:9px;display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;" }, new Array(
            el("span", { style: "font-size:13px;font-weight:700;color:#38bdf8;", txt: "🤖 " + t.captcha + " " + n1 + " + " + n2 + " = ?" }),
            capIn
        )),
        el("div", { style: "display:flex;gap:10px;" }, new Array(
            el("button", { cls: "btn grad", style: "flex:1;", txt: t.loginBtn, onclick: handleLogin }),
            el("button", { cls: "btn dark", style: "flex:1;", txt: t.regBtn, onclick: handleRegister })
        ))
    ))
));

const imgEl = el("img", { style: "display:block;max-width:100%;max-height:390px;object-fit:contain;transition:.2s;" });
const barEl = el("div", { style: "padding:10px 14px;display:flex;gap:6px;background:#1e293b;" }, new Array(
    el("span", { style: "width:10px;height:10px;border-radius:50%;background:#ef4444;" }),
    el("span", { style: "width:10px;height:10px;border-radius:50%;background:#f59e0b;" }),
    el("span", { style: "width:10px;height:10px;border-radius:50%;background:#10b981;" })
));
const frameEl = el("div", { style: "overflow:hidden;border-radius:12px;box-shadow:0 20px 45px rgba(0,0,0,.55);background:#1e293b;transition:.2s;" }, new Array(barEl, imgEl));
const capTextEl = el("div", { style: "color:#fff;font-weight:700;font-size:15px;margin-top:10px;" });
const wmEl = el("div", { style: "position:absolute;bottom:10px;right:14px;font-size:12px;font-weight:700;color:rgba(255,255,255,.9);", txt: "⚡ Snap Glow B.S" });
const capBox = el("div", { style: "padding:40px;background:linear-gradient(135deg,#ec4899,#8b5cf6);border-radius:14px;position:relative;display:inline-flex;flex-direction:column;align-items:center;transition:.2s;" }, new Array(frameEl, capTextEl, wmEl));

const fileIn = el("input", { type: "file", accept: "image/*", cls: "hide", onchange: e => {
        const f = e.target.files.item(0);
        if (f) { const r = new FileReader(); r.onload = ev => imgEl.src = ev.target.result; r.readAsDataURL(f); }
    }});
const bgGrid = el("div", { cls: "bg-grid" });
const gradList = new Array(
    "linear-gradient(135deg,#ec4899,#8b5cf6)", "linear-gradient(135deg,#06b6d4,#3b82f6)",
    "linear-gradient(135deg,#10b981,#059669)", "linear-gradient(135deg,#1e293b,#0f172a)",
    "linear-gradient(135deg,#f59e0b,#ef4444)", "linear-gradient(135deg,#6366f1,#a855f7)",
    "linear-gradient(135deg,#f43f5e,#fb923c)", "linear-gradient(135deg,#14b8a6,#6366f1)",
    "linear-gradient(135deg,#d946ef,#ec4899)", "linear-gradient(135deg,#84cc16,#10b981)",
    "linear-gradient(135deg,#f97316,#eab308)", "linear-gradient(135deg,#e2e8f0,#94a3b8)"
);
gradList.forEach((g, i) => {
    const d = el("div", { cls: "dot-bg" + (i === 0 ? " act" : "") + (i >= 4 ? " pro-item" : ""), style: "background:" + g + ";", onclick: () => {
            if (i >= 4 && !isPro()) return modal.classList.remove("hide");
            bgGrid.querySelectorAll(".dot-bg").forEach(x => x.classList.remove("act"));
            d.classList.add("act");
            capBox.style.background = g;
        }});
    bgGrid.appendChild(d);
});
const frSel = el("select", { cls: "sel", onchange: () => {
        if ((frSel.value === "light" || frSel.value === "browser") && !isPro()) { frSel.value = "mac"; return modal.classList.remove("hide"); }
        barEl.style.display = frSel.value === "none" ? "none" : "flex";
        barEl.style.background = frSel.value === "mac" ? "#1e293b" : "#f1f5f9";
    }}, new Array(
    el("option", { value: "mac", txt: t.f3_mac }),
    el("option", { value: "none", txt: t.f3_none }),
    el("option", { value: "light", txt: t.f3_light }),
    el("option", { value: "browser", txt: t.f3_browser })
));
const padR = el("input", { type: "range", cls: "rng", min: "16", max: "80", value: "40", oninput: () => capBox.style.padding = padR.value + "px" });
const radR = el("input", { type: "range", cls: "rng", min: "0", max: "28", value: "12", oninput: () => frameEl.style.borderRadius = radR.value + "px" });
const outRadR = el("input", { type: "range", cls: "rng", min: "0", max: "36", value: "14", oninput: () => capBox.style.borderRadius = outRadR.value + "px" });
let rotDeg = 0;
const rotBtn = el("button", { cls: "btn dark", style: "width:100%;margin-bottom:10px;font-size:13px;", txt: t.f7, onclick: () => {
        rotDeg = (rotDeg + 90) % 360;
        imgEl.style.transform = "rotate(" + rotDeg + "deg)";
    }});
function lockCheck() {
    if (!isPro()) { modal.classList.remove("hide"); return false; }
    return true;
}
const tiltC = el("input", { type: "checkbox", onchange: () => {
        if (!lockCheck()) { tiltC.checked = false; return; }
        frameEl.style.transform = tiltC.checked ? "perspective(1000px) rotateY(-8deg) rotateX(4deg)" : "none";
    }});
const colIn = el("input", { type: "color", value: "#8b5cf6", style: "width:100%;height:34px;border:none;border-radius:8px;margin-bottom:10px;cursor:pointer;", oninput: () => {
        if (!lockCheck()) return;
        capBox.style.background = colIn.value;
    }});
const briR = el("input", { type: "range", cls: "rng", min: "60", max: "150", value: "100", oninput: () => {
        if (!lockCheck()) { briR.value = 100; return; }
        applyFilters();
    }});
const conR = el("input", { type: "range", cls: "rng", min: "60", max: "150", value: "100", oninput: () => {
        if (!lockCheck()) { conR.value = 100; return; }
        applyFilters();
    }});
const satR = el("input", { type: "range", cls: "rng", min: "0", max: "200", value: "100", oninput: () => {
        if (!lockCheck()) { satR.value = 100; return; }
        applyFilters();
    }});
const filSel = el("select", { cls: "sel", onchange: () => {
        if (!lockCheck()) { filSel.value = "none"; return; }
        applyFilters();
    }}, new Array(
    el("option", { value: "none", txt: t.p9_none }),
    el("option", { value: "grayscale(100%)", txt: t.p9_gray }),
    el("option", { value: "sepia(70%)", txt: t.p9_sepia }),
    el("option", { value: "invert(90%)", txt: t.p9_inv })
));
function applyFilters() {
    const extra = filSel.value === "none" ? "" : " " + filSel.value;
    imgEl.style.filter = "brightness(" + briR.value + "%) contrast(" + conR.value + "%) saturate(" + satR.value + "%)" + extra;
}
const txtIn = el("input", { type: "text", cls: "in", placeholder: t.capPlace, oninput: () => {
        if (!lockCheck()) { txtIn.value = ""; return; }
        capTextEl.textContent = txtIn.value;
    }});
const ratSel = el("select", { cls: "sel", onchange: () => {
        if (!lockCheck()) { ratSel.value = "auto"; return; }
        capBox.style.aspectRatio = ratSel.value;
    }}, new Array(
    el("option", { value: "auto", txt: t.p11_auto }),
    el("option", { value: "1/1", txt: t.p11_1x1 }),
    el("option", { value: "16/9", txt: t.p11_16x9 }),
    el("option", { value: "4/5", txt: t.p11_4x5 })
));
const texSel = el("select", { cls: "sel", onchange: () => {
        if (!lockCheck()) { texSel.value = "none"; return; }
        if (texSel.value === "dots") {
            capBox.style.backgroundImage = "radial-gradient(rgba(255,255,255,0.28) 1.5px, transparent 1.5px)";
            capBox.style.backgroundSize = "18px 18px";
        } else if (texSel.value === "grid") {
            capBox.style.backgroundImage = "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)";
            capBox.style.backgroundSize = "24px 24px";
        } else {
            capBox.style.backgroundImage = "none";
        }
    }}, new Array(
    el("option", { value: "none", txt: t.p12_none }),
    el("option", { value: "dots", txt: t.p12_dots }),
    el("option", { value: "grid", txt: t.p12_grid })
));
const glowC = el("input", { type: "checkbox", onchange: () => {
        if (!lockCheck()) { glowC.checked = false; return; }
        frameEl.style.boxShadow = glowC.checked ? "0 0 35px rgba(236,72,153,0.95), 0 0 60px rgba(139,92,246,0.75)" : "0 20px 45px rgba(0,0,0,0.55)";
    }});
const glassC = el("input", { type: "checkbox", onchange: () => {
        if (!lockCheck()) { glassC.checked = false; return; }
        frameEl.style.border = glassC.checked ? "4px solid rgba(255,255,255,0.6)" : "none";
    }});
const hdC = el("input", { type: "checkbox", onchange: () => {
        if (!lockCheck()) { hdC.checked = false; return; }
    }});
const proListTitle = el("div", { style: "background:#451a03;color:#fbbf24;padding:9px;border-radius:8px;font-size:12px;font-weight:800;margin:14px 0 10px;", txt: t.proSecLocked });
const proSectionBox = el("div", { cls: "pro-item" }, new Array(
    el("div", { style: "font-size:11px;color:#fbbf24;margin-bottom:8px;", txt: t.pTopInfo }),
    el("label", { style: "display:flex;gap:8px;align-items:center;color:#fbbf24;font-size:13px;margin-bottom:8px;cursor:pointer;" }, new Array(tiltC, t.p4)),
    el("div", { style: "font-size:12px;color:#94a3b8;margin-bottom:4px;", txt: t.p5 }),
    colIn,
    el("div", { style: "font-size:12px;color:#94a3b8;", txt: t.p6 }),
    briR,
    el("div", { style: "font-size:12px;color:#94a3b8;", txt: t.p7 }),
    conR,
    el("div", { style: "font-size:12px;color:#94a3b8;", txt: t.p8 }),
    satR,
    filSel,
    el("div", { style: "font-size:12px;color:#94a3b8;margin-bottom:4px;", txt: t.p10 }),
    txtIn,
    ratSel,
    texSel,
    el("label", { style: "display:flex;gap:8px;align-items:center;color:#fbbf24;font-size:13px;margin-bottom:8px;cursor:pointer;" }, new Array(glowC, t.p13)),
    el("label", { style: "display:flex;gap:8px;align-items:center;color:#fbbf24;font-size:13px;margin-bottom:8px;cursor:pointer;" }, new Array(glassC, t.p14)),
    el("label", { style: "display:flex;gap:8px;align-items:center;color:#fbbf24;font-size:13px;margin-bottom:14px;cursor:pointer;" }, new Array(hdC, t.p15))
));
const studioBox = el("section", { cls: "wrap hide" }, new Array(
    el("div", { cls: "side" }, new Array(
        el("div", { style: "background:#064e3b;color:#34d399;padding:9px;border-radius:8px;font-size:12px;font-weight:800;margin-bottom:10px;", txt: t.freeSec }),
        fileIn,
        el("button", { cls: "btn dark", style: "width:100%;margin-bottom:10px;", txt: t.f1, onclick: () => fileIn.click() }),
        el("div", { style: "font-size:12px;color:#94a3b8;margin-bottom:4px;", txt: t.f2 }),
        bgGrid,
        frSel,
        el("div", { style: "font-size:12px;color:#94a3b8;", txt: t.f4 }),
        padR,
        el("div", { style: "font-size:12px;color:#94a3b8;", txt: t.f5 }),
        radR,
        el("div", { style: "font-size:12px;color:#94a3b8;", txt: t.f6 }),
        outRadR,
        rotBtn,
        proListTitle,
        proSectionBox,
        el("button", { cls: "btn grad", style: "width:100%;", txt: t.dlBtn, onclick: downloadPNG })
    )),
    el("div", { cls: "stage" }, new Array(capBox))
));
const keyIn = el("input", { type: "text", cls: "in", style: "margin:0;", placeholder: t.keyPlace });
function goBuy(m) {
    const pr = m === 1 ? "9$" : "16$";
    const msg = encodeURIComponent("Hello, I want to buy Snap Glow B.S " + m + " Month Pro (" + pr + "). Account: " + currentEmail);
    window.open("t.me" + TELEGRAM_USER + "?text=" + msg, "_blank");
}
const modal = el("div", { cls: "modal hide" }, new Array(
    el("div", { cls: "m-card" }, new Array(
        el("div", { style: "display:inline-block;background:#451a03;color:#fbbf24;padding:4px 12px;border-radius:99px;font-size:12px;font-weight:700;", txt: "👑 SNAP GLOW B.S PRO" }),
        el("h2", { style: "margin:8px 0;font-size:22px;", txt: t.mTitle }),
        el("p", { style: "color:#94a3b8;font-size:14px;margin:0;", txt: t.mDesc }),
        el("div", { cls: "plans" }, new Array(
            el("div", { style: "background:#1e293b;padding:18px;border-radius:14px;border:1px solid #334155;" }, new Array(
                el("div", { style: "font-weight:700;", txt: t.p1Title }),
                el("div", { style: "font-size:32px;font-weight:800;margin:6px 0;", txt: t.p1Price }),
                el("div", { style: "font-size:12px;color:#94a3b8;margin-bottom:12px;", txt: t.p1Sub }),
                el("button", { cls: "btn dark", style: "width:100%;", txt: t.buyBtn + " ($9)", onclick: () => goBuy(1) })
            )),
            el("div", { style: "background:#1e293b;padding:18px;border-radius:14px;border:2px solid #f59e0b;" }, new Array(
                el("div", { style: "font-weight:800;color:#fbbf24;", txt: "🔥 " + t.p2Title }),
                el("div", { style: "font-size:32px;font-weight:800;margin:6px 0;", txt: t.p2Price }),
                el("div", { style: "font-size:12px;color:#fde68a;margin-bottom:12px;", txt: t.p2Sub }),
                el("button", { cls: "btn gold", style: "width:100%;", txt: t.buyBtn + " ($16)", onclick: () => goBuy(2) })
            ))
        )),
        el("div", { style: "display:flex;gap:8px;max-width:360px;margin:0 auto 12px;" }, new Array(
            keyIn,
            el("button", { cls: "btn grad", txt: t.actBtn, onclick: () => {
                    const k = keyIn.value.trim();
                    if (k === KEY_1_MONTH) { saveUserPlan("1m"); alert(t.ok1); refreshUI(); modal.classList.add("hide"); }
                    else if (k === KEY_2_MONTH) { saveUserPlan("2m"); alert(t.ok2); refreshUI(); modal.classList.add("hide"); }
                    else alert(t.badKey);
                }})
        )),
        el("button", { style: "background:transparent;border:none;color:#94a3b8;font-size:13px;cursor:pointer;text-decoration:underline;", txt: t.closeBtn, onclick: () => modal.classList.add("hide") })
    ))
));
document.getElementById("app").append(nav, authBox, studioBox, modal);
function refreshUI() {
    const p = getUserPlan();
    userMailEl.textContent = currentEmail;
    if (p === "1m") {
        badgeEl.textContent = t.pro1Plan;
        wmEl.style.display = "none";
        proListTitle.textContent = t.proSecActive;
        proSectionBox.classList.remove("pro-locked");
    } else if (p === "2m") {
        badgeEl.textContent = t.pro2Plan;
        wmEl.style.display = "none";
        proListTitle.textContent = t.proSecActive;
        proSectionBox.classList.remove("pro-locked");
    } else {
        badgeEl.textContent = t.freePlan;
        wmEl.style.display = "block";
        proListTitle.textContent = t.proSecLocked;
        proSectionBox.classList.add("pro-locked");
    }
}
function startStudio(showPop) {
    if (!currentEmail || !usersDB[currentEmail]) return;
    authBox.classList.add("hide");
    studioBox.classList.remove("hide");
    outBtn.classList.remove("hide");
    badgeEl.classList.remove("hide");
    userMailEl.classList.remove("hide");
    offerBtn.classList.remove("hide");
    refreshUI();
    if (showPop && !isPro()) setTimeout(() => modal.classList.remove("hide"), 400);
}
const sc = document.createElement("canvas");
sc.width = 640; sc.height = 340;
const sctx = sc.getContext("2d");
sctx.fillStyle = "#060913"; sctx.fillRect(0, 0, 640, 340);
sctx.fillStyle = "#38bdf8"; sctx.font = "bold 24px monospace";
sctx.fillText("const studio = new SnapGlowBS('PRO');", 45, 135);
sctx.fillStyle = "#c4b5fd"; sctx.font = "19px sans-serif";
sctx.fillText(t.canvasHint, 45, 195);
imgEl.src = sc.toDataURL();
window.addEventListener("paste", e => {
    const items = e.clipboardData.items;
    for (let i = 0; i < items.length; i++) {
        const it = items.item(i);
        if (it && it.type.includes("image")) {
            const r = new FileReader();
            r.onload = ev => imgEl.src = ev.target.result;
            r.readAsDataURL(it.getAsFile());
        }
    }
});
function downloadPNG() {
    const sc2 = (isPro() && hdC.checked) ? 2 : 1;
    const pad = parseInt(padR.value) * sc2;
    const rad = parseInt(radR.value) * sc2;
    const fr = frSel.value;
    const bh = (fr === "none" ? 0 : 34) * sc2;
    const w = (imgEl.naturalWidth || 640) * sc2;
    const h = (imgEl.naturalHeight || 340) * sc2;
    const ct = capTextEl.textContent;
    const ch = ct ? 36 * sc2 : 0;
    const cv = document.createElement("canvas");
    cv.width = w + pad * 2; cv.height = h + bh + ch + pad * 2;
    const cx = cv.getContext("2d");
    const rx = new RegExp("#[a-fA-F0-9]{6}", "g");
    const cols = capBox.style.background.match(rx) || new Array("#ec4899", "#8b5cf6");
    const gr = cx.createLinearGradient(0, 0, cv.width, cv.height);
    gr.addColorStop(0, cols.at(0) || "#ec4899");
    gr.addColorStop(1, cols.at(1) || cols.at(0) || "#8b5cf6");
    cx.fillStyle = gr; cx.fillRect(0, 0, cv.width, cv.height);
    cx.save();
    cx.shadowColor = "rgba(0,0,0,.5)"; cx.shadowBlur = 30 * sc2; cx.shadowOffsetY = 12 * sc2;
    cx.beginPath(); cx.roundRect(pad, pad, w, h + bh, rad);
    cx.fillStyle = fr === "mac" ? "#1e293b" : "#fff"; cx.fill();
    cx.restore();
    cx.save();
    cx.beginPath(); cx.roundRect(pad, pad, w, h + bh, rad); cx.clip();
    if (fr !== "none") {
        cx.fillStyle = fr === "mac" ? "#1e293b" : "#f1f5f9";
        cx.fillRect(pad, pad, w, bh);
        new Array("#ef4444", "#f59e0b", "#10b981").forEach((c, i) => {
            cx.beginPath(); cx.arc(pad + (18 + i * 18) * sc2, pad + bh / 2, 5.5 * sc2, 0, Math.PI * 2);
            cx.fillStyle = c; cx.fill();
        });
    }
    cx.filter = imgEl.style.filter || "none";
    cx.drawImage(imgEl, pad, pad + bh, w, h);
    cx.restore();
    if (ct) {
        cx.fillStyle = "#fff"; cx.font = "bold " + (16 * sc2) + "px sans-serif";
        cx.textAlign = "center"; cx.fillText(ct, cv.width / 2, pad + bh + h + 26 * sc2);
    }
    if (!isPro()) {
        cx.fillStyle = "rgba(255,255,255,.9)"; cx.font = "bold " + (13 * sc2) + "px sans-serif";
        cx.textAlign = "right"; cx.fillText("⚡ Snap Glow B.S", cv.width - 16 * sc2, cv.height - 12 * sc2);
    }
    const a = document.createElement("a");
    a.download = isPro() ? "SnapGlowBS-Pro.png" : "SnapGlowBS.png";
    a.href = cv.toDataURL("image/png");
    a.click();
}
startStudio(false);