(function () {
  "use strict";

  var WA = "5543991503695";

  // Conversão "Clique WhatsApp" do Google Ads (tag AW-18623762458 no <head>).
  function reportWhatsAppConversion() {
    if (typeof gtag === "function") {
      gtag("event", "conversion", {
        send_to: "AW-18623762458/wEGNCPiRgskdEJqgwLBF"
      });
    }
  }

  // Conversão "Clique Ligar no site" do Google Ads (botões tel:).
  function reportPhoneConversion() {
    if (typeof gtag === "function") {
      gtag("event", "conversion", {
        send_to: "AW-18623762458/jkuACKi0jNAdEJqgwLBF"
      });
    }
  }

  // Cliques de contato: as conversões de WhatsApp e ligação vão direto para o Google Ads (gtag acima);
  // os eventos "whatsapp_click" e "phone_click" ficam no dataLayer para o Tag Manager usar, se precisar.
  function contactLocation(link) {
    if (link.classList.contains("wa-float") || link.closest(".wa-float")) return "flutuante";
    var sec = link.closest("section, header, footer, [id]");
    return sec ? (sec.id || sec.classList[0] || sec.tagName.toLowerCase()) : "pagina";
  }
  document.addEventListener("click", function (e) {
    if (!e.target.closest) return;
    var wa = e.target.closest('a[href*="wa.me"]');
    var tel = e.target.closest('a[href^="tel:"]');
    window.dataLayer = window.dataLayer || [];
    if (wa) {
      window.dataLayer.push({ event: "whatsapp_click", whatsapp_location: contactLocation(wa) });
      reportWhatsAppConversion();
    } else if (tel) {
      window.dataLayer.push({ event: "phone_click", phone_location: contactLocation(tel) });
      reportPhoneConversion();
    }
  });

  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();

  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.querySelector(".ph").className = open ? "ph ph-x" : "ph ph-list";
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.querySelector(".ph").className = "ph ph-list";
      }
    });
  }

  var form = document.getElementById("waForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nome = (document.getElementById("nome").value || "").trim();
      var bairro = (document.getElementById("bairro").value || "").trim();
      var servico = document.getElementById("servico").value || "";
      var msg = (document.getElementById("msg").value || "").trim();
      var texto = "Olá, HS Desentope! Meu nome é " + nome + "." +
        (bairro ? "\nBairro: " + bairro : "") +
        "\nServiço: " + servico +
        (msg ? "\n" + msg : "");
      // Conversão do formulário: o GTM escuta o evento "whatsapp_click" (sem dados pessoais).
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "whatsapp_click", whatsapp_location: "formulario" });
      reportWhatsAppConversion();
      window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(texto), "_blank", "noopener");
    });
  }

  // FAQ: uma pergunta aberta por vez
  var faqs = document.querySelectorAll(".faq details");
  faqs.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (d.open) faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var els = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    els.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }
})();
