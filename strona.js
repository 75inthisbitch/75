(function () {
  "use strict";
  var K = window.KONFIG || {}, el = function (id) { return document.getElementById(id); };
  var telefon = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  var linki = document.querySelectorAll("[data-plik]");

  // adres plików: pusty = folder download/ obok strony
  var baza = (K.adresPobierania || "download/").replace(/\/*$/, "/");
  linki.forEach(function (a) { a.href = baza + a.getAttribute("href").split("/").pop(); });

  // ---------- wersja ----------
  function rozmiar(b) { return (b / 1048576).toLocaleString("en-US", { maximumFractionDigits: 1 }) + " MB"; }
  function data(d) {
    var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(d || "");
    return m ? new Date(+m[1], m[2] - 1, +m[3]).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" }) : "";
  }
  function wylacz(a) { a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); a.setAttribute("role", "link"); a.textContent = "Coming soon"; }
  function brak() {
    el("wydanie").textContent = "Coming soon for Windows 11, 64-bit (x64).";
    linki.forEach(wylacz);
    el("stan").textContent = "The download will appear here.";
  }
  function pokaz(v) {
    if (!v || !v.wersja || !Array.isArray(v.pliki) || !v.pliki.length) return brak();
    el("wydanie").textContent = ["Version " + v.wersja, data(v.data), v.system || "Windows 11, 64-bit (x64)"].filter(Boolean).join(" · ");
    document.querySelectorAll("[data-wariant]").forEach(function (k) {
      var w = k.dataset.wariant, p = v.pliki.filter(function (x) { return x.wariant === w; })[0];
      var a = document.querySelectorAll('[data-plik="' + w + '"]');
      if (!p || !p.nazwa) { a.forEach(wylacz); return; }
      a.forEach(function (x) { x.href = baza + encodeURIComponent(p.nazwa); });
      k.querySelector("[data-nazwa]").textContent = p.nazwa;
      if (p.rozmiar > 0) k.querySelector("[data-rozmiar]").textContent = rozmiar(p.rozmiar);
      if (/^[0-9a-f]{64}$/i.test(p.sha256 || "")) {
        var s = k.querySelector("[data-suma]"); s.hidden = false; s.querySelector("code").textContent = p.sha256;
      }
      if (w === "User") el("stan").textContent = "Version " + v.wersja + (p.rozmiar > 0 ? ", " + rozmiar(p.rozmiar) : "") + ". Free, no admin rights needed.";
    });
    if (v.pliki.every(function (p) { return p.podpisany === true; })) el("podpis").hidden = true;
  }
  fetch("version.json", { cache: "no-cache" }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(pokaz).catch(brak).then(naTelefonie);

  // ---------- telefon: link na komputer ----------
  function naTelefonie() {
    if (!telefon) return;
    var g = el("glowny"), s = el("stan");
    el("wyslij").hidden = false; g.hidden = true;
    s.textContent = "75 installs on a PC. ";
    if (g.hasAttribute("href")) {
      var a = document.createElement("a"); a.href = g.href; a.textContent = "Download the file anyway"; s.appendChild(a);
    } else s.textContent += "Coming soon.";
  }
  var adres = K.adresStrony || location.href.split(/[?#]/)[0];
  function powiedz(t) { el("komunikat").textContent = t; }
  function skopiowano() { powiedz("Link copied. Paste it in a message to yourself."); }
  // przeglądarka TikToka bywa bez share i bez schowka: wtedy pole z zaznaczonym adresem
  function recznie() {
    var i = el("adres"), ok = false; el("kopia").hidden = false; i.value = adres; i.focus(); i.setSelectionRange(0, adres.length);
    try { ok = document.execCommand("copy"); } catch (e) { }
    if (ok) skopiowano();
  }
  function kopiuj() {
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(adres).then(skopiowano, recznie); else recznie();
  }
  el("wyslij").addEventListener("click", function () {
    powiedz("");
    if (!navigator.share) return kopiuj();
    navigator.share({ title: "75 for Windows 11", url: adres }).catch(function (e) { if (!e || e.name !== "AbortError") kopiuj(); });
  });

  // ---------- wydawca i kontakt ----------
  if (K.wydawca) { el("wydawca").textContent = "Publisher: " + K.wydawca; el("wydawca").hidden = false; }
  if (K.kontakt) {
    var k = el("kontakt"), c = K.kontakt, mail = /^[^\s@]+@[^\s@]+$/.test(c);
    k.textContent = "Contact: ";
    if (mail || /^https:\/\//.test(c)) { var l = document.createElement("a"); l.href = (mail ? "mailto:" : "") + c; l.textContent = c.replace(/^https:\/\//, ""); k.appendChild(l); }
    else k.textContent += c;
    k.hidden = false;
  }
})();
