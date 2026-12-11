(function () {
  const items = [
    { name: "PM-KISAN", te: "పీఎం-కిసాన్", description: "Income support information for eligible farmer families.", descriptionTe: "అర్హులైన రైతు కుటుంబాలకు ఆదాయ సహాయ సమాచారం.", icon: "fa-wheat-awn", link: "pages/schemes.html" },
    { name: "PM Awas Yojana", te: "పీఎం ఆవాస్ యోజన", description: "Learn about affordable housing support for eligible families.", descriptionTe: "అర్హులైన కుటుంబాలకు గృహ సహాయం గురించి తెలుసుకోండి.", icon: "fa-house", link: "pages/schemes.html" },
    { name: "Ayushman Bharat", te: "ఆయుష్మాన్ భారత్", description: "Explore health assurance and public health services.", descriptionTe: "ఆరోగ్య భరోసా, ప్రజారోగ్య సేవల గురించి తెలుసుకోండి.", icon: "fa-heart-pulse", link: "pages/schemes.html" },
    { name: "Sukanya Samriddhi Yojana", te: "సుకన్య సమృద్ధి యోజన", description: "Small-savings information for a girl child’s future.", descriptionTe: "బాలిక భవిష్యత్తు కోసం పొదుపు పథకం సమాచారం.", icon: "fa-piggy-bank", link: "pages/schemes.html" },
    { name: "Jal Jeevan Mission", te: "జల్ జీవన్ మిషన్", description: "Information about rural household tap-water access.", descriptionTe: "గ్రామీణ గృహాలకు కుళాయి నీటి సదుపాయ సమాచారం.", icon: "fa-droplet", link: "pages/schemes.html" },
    { name: "National Scholarship Portal", te: "జాతీయ స్కాలర్‌షిప్ పోర్టల్", description: "Find scholarship information and application guidance.", descriptionTe: "స్కాలర్‌షిప్ వివరాలు, దరఖాస్తు మార్గదర్శకత్వం పొందండి.", icon: "fa-graduation-cap", link: "pages/schemes.html" },
    { name: "MGNREGA", te: "ఎంజీఎన్‌ఆర్‌ఈజీఏ", description: "Explore rural employment programme information.", descriptionTe: "గ్రామీణ ఉపాధి కార్యక్రమం గురించి తెలుసుకోండి.", icon: "fa-people-group", link: "pages/schemes.html" },
    { name: "Digital India Services", te: "డిజిటల్ ఇండియా సేవలు", description: "Access digital documents and citizen e-services.", descriptionTe: "డిజిటల్ పత్రాలు, పౌర సేవలను పొందండి.", icon: "fa-laptop", link: "pages/services.html" }
  ];

  const track = document.getElementById("schemeMarqueeTrack");
  if (!track) return;

  function createCard(item, language) {
    const link = document.createElement("a");
    link.className = "scheme-marquee-card";
    link.href = item.link;

    const icon = document.createElement("span");
    icon.className = "scheme-marquee-icon";
    icon.setAttribute("aria-hidden", "true");
    const glyph = document.createElement("i");
    glyph.className = `fa-solid ${item.icon}`;
    icon.append(glyph);

    const copy = document.createElement("span");
    copy.className = "scheme-marquee-copy";
    const title = document.createElement("strong");
    title.textContent = language === "te" ? item.te : item.name;
    const description = document.createElement("span");
    description.textContent = language === "te" ? item.descriptionTe : item.description;
    copy.append(title, description);

    const arrow = document.createElement("i");
    arrow.className = "fa-solid fa-arrow-up-right-from-square scheme-marquee-arrow";
    arrow.setAttribute("aria-hidden", "true");
    link.append(icon, copy, arrow);
    return link;
  }

  function render() {
    const language = window.getCurrentLanguage ? window.getCurrentLanguage() : "en";
    const primary = document.createElement("div");
    primary.className = "scheme-marquee-group";
    primary.setAttribute("role", "list");
    items.forEach(item => {
      const card = createCard(item, language);
      card.setAttribute("role", "listitem");
      primary.append(card);
    });

    const duplicate = primary.cloneNode(true);
    duplicate.setAttribute("aria-hidden", "true");
    duplicate.setAttribute("inert", "");
    track.replaceChildren(primary, duplicate);
  }

  render();
  window.addEventListener("pm-lang-change", render);
})();
