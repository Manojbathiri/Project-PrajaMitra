/**
 * PrajaMitra – Government Scheme Calendar Store & Reminders
 * Merges live published Admin notifications (startDate / lastDate) with clearly marked Demo events.
 */
(function () {
  const REMINDERS_KEY = "pm-reminders";

  const EVENT_TYPES = {
    open: {
      en: "Application Open",
      te: "దరఖాస్తు ప్రారంభం",
      dotClass: "dot-open",
      badgeClass: "notif-badge-green",
      icon: "fa-door-open"
    },
    deadline: {
      en: "Deadline",
      te: "చివరి తేదీ",
      dotClass: "dot-deadline",
      badgeClass: "notif-badge-amber",
      icon: "fa-hourglass-end"
    },
    upcoming: {
      en: "Upcoming",
      te: "రాబోయే పథకం",
      dotClass: "dot-upcoming",
      badgeClass: "notif-badge-purple",
      icon: "fa-calendar-plus"
    },
    exam: {
      en: "Exam & Scholarship",
      te: "పరీక్ష & స్కాలర్‌షిప్",
      dotClass: "dot-exam",
      badgeClass: "notif-badge-blue",
      icon: "fa-graduation-cap"
    },
    announcement: {
      en: "Public Announcement",
      te: "ప్రజా ప్రకటన",
      dotClass: "dot-announcement",
      badgeClass: "notif-badge-red",
      icon: "fa-bullhorn"
    }
  };

  const GROUPS = [
    { key: "Farmers", en: "Farmers", te: "రైతులు" },
    { key: "Students", en: "Students", te: "విద్యార్థులు" },
    { key: "Women", en: "Women", te: "మహిళలు" },
    { key: "Senior citizens", en: "Senior Citizens", te: "వృద్ధులు" },
    { key: "Youth & Jobs", en: "Youth & Jobs", te: "యువత & ఉద్యోగాలు" },
    { key: "General citizens", en: "General Citizens", te: "అందరు పౌరులు" }
  ];

  // Demonstration calendar dates clearly flagged as Demo unless synced from verified notifications
  const defaultDemoEvents = [
    {
      id: "cal-demo-1",
      date: "2026-11-28",
      type: "open",
      group: "Farmers",
      title: "PM-KISAN e-KYC & Land Seeding Verification Drive",
      titleTe: "పీఎం-కిసాన్ e-KYC & భూమి సీడింగ్ తనిఖీ డ్రైవ్",
      desc: "Illustrative schedule: Farmers can verify Aadhaar e-KYC and NPCI bank seeding status ahead of upcoming installment cycles.",
      descTe: "నమూనా షెడ్యూల్: రాబోయే వాయిదాల ముందు రైతులు ఆధార్ e-KYC మరియు NPCI బ్యాంక్ సీడింగ్ స్థితిని నిర్ధారించుకోవచ్చు.",
      applicationStatus: "Ongoing (no fixed deadline)",
      url: "https://pmkisan.gov.in/",
      lastVerified: "2026-11-26",
      schemeId: "sch-1",
      isDemo: true
    },
    {
      id: "cal-demo-2",
      date: "2026-11-28",
      type: "deadline",
      group: "Senior citizens",
      title: "Annual Digital Life Certificate (Jeevan Pramaan) Submission Window",
      titleTe: "వార్షిక డిజిటల్ లైఫ్ సర్టిఫికెట్ (జీవన్ ప్రమాణ్) సమర్పణ గడువు",
      desc: "Illustrative deadline: Pensioners typically submit annual life certificates via UMANG Aadhaar FaceRD, bank branch, or doorstep post office service.",
      descTe: "నమూనా గడువు: పెన్షనర్లు ఉమంగ్ FaceRD, బ్యాంక్ శాఖ లేదా పోస్ట్ ఆఫీస్ ద్వారా జీవిత ధృవీకరణ పత్రం సమర్పించాలి.",
      applicationStatus: "Closing Soon",
      url: "https://jeevanpramaan.gov.in/",
      lastVerified: "2026-11-25",
      schemeId: "sch-5",
      isDemo: true
    },
    {
      id: "cal-demo-3",
      date: "2026-11-30",
      type: "exam",
      group: "Students",
      title: "SSC / Central Recruitment Exam Portal Calendar Notice",
      titleTe: "SSC / కేంద్ర నియామక పరీక్షల పోర్టల్ క్యాలెండర్ నోటీసు",
      desc: "Illustrative exam notice: Check Staff Selection Commission (SSC) & UPSC portals for verified notification dates, admit cards, and OTR instructions.",
      descTe: "నమూనా పరీక్ష నోటీసు: ధృవీకరించబడిన పరీక్ష తేదీలు, అడ్మిట్ కార్డులు & OTR కోసం SSC/UPSC అధికారిక పోర్టల్ చూడండి.",
      applicationStatus: "Open",
      url: "https://ssc.gov.in/",
      lastVerified: "2026-11-26",
      isDemo: true
    },
    {
      id: "cal-demo-4",
      date: "2026-12-01",
      type: "open",
      group: "General citizens",
      title: "PM Surya Ghar Rooftop Solar Subsidy Intake Review",
      titleTe: "పీఎం సూర్య ఘర్ రూఫ్‌టాప్ సోలార్ సబ్సిడీ దరఖాస్తుల సమీక్ష",
      desc: "Illustrative application open entry: Residential homeowners can apply online for up to 3 kW solar installation subsidy.",
      descTe: "నమూనా దరఖాస్తు ప్రారంభం: గృహ యజమానులు 3 kW వరకు రూఫ్‌టాప్ సోలార్ సబ్సిడీ కోసం ఆన్‌లైన్‌లో దరఖాస్తు చేయవచ్చు.",
      applicationStatus: "Open",
      url: "https://pmsuryaghar.gov.in/",
      lastVerified: "2026-11-26",
      schemeId: "sch-13",
      isDemo: true
    },
    {
      id: "cal-demo-5",
      date: "2026-12-05",
      type: "upcoming",
      group: "Women",
      title: "Mission Shakti SHG & Women Entrepreneurship Cycle",
      titleTe: "మిషన్ శక్తి స్వయం సహాయక & మహిళా పారిశ్రామిక సైకిల్",
      desc: "Illustrative upcoming announcement: Review women empowerment, Lakhpati Didi SHG training, and maternity support guidelines.",
      descTe: "నమూనా రాబోయే ప్రకటన: మహిళా సాధికారత, SHG శిక్షణ మరియు మాతృత్వ సహాయ మార్గదర్శకాలను పరిశీలించండి.",
      applicationStatus: "Upcoming",
      url: "https://wcd.gov.in/",
      lastVerified: "2026-11-25",
      schemeId: "sch-9",
      isDemo: true
    },
    {
      id: "cal-demo-6",
      date: "2026-12-10",
      type: "announcement",
      group: "General citizens",
      title: "Public Advisory: Cyber Safety & 1930 Fraud Reporting Awareness",
      titleTe: "ప్రజా ప్రకటన: సైబర్ భద్రత & 1930 మోసాల ఫిర్యాదు అవగాహన",
      desc: "Illustrative public announcement: Never share Aadhaar/UPI OTPs or install unknown APKs. Dial 1930 or visit cybercrime.gov.in for financial cyber fraud.",
      descTe: "నమూనా ప్రజా ప్రకటన: ఆధార్/UPI OTP లను పంచుకోవద్దు. సైబర్ ఆర్థిక మోసం జరిగితే వెంటనే 1930 కు కాల్ చేయండి.",
      applicationStatus: "Ongoing (no fixed deadline)",
      url: "https://cybercrime.gov.in/",
      lastVerified: "2026-11-27",
      isDemo: true
    },
    {
      id: "cal-demo-7",
      date: "2026-12-18",
      type: "exam",
      group: "Youth & Jobs",
      title: "Skill India & National Apprenticeship Mela Registration Window",
      titleTe: "స్కిల్ ఇండియా & జాతీయ అప్రెంటిస్‌షిప్ మేళా నమోదు గడువు",
      desc: "Illustrative scholarship/training window: Youth seeking certified vocational training and stipends can register via Skill India Digital Hub.",
      descTe: "నమూనా శిక్షణ గడువు: ధృవీకరించబడిన వృత్తి నైపుణ్య శిక్షణ కోసం యువత స్కిల్ ఇండియా డిజిటల్ హబ్‌లో నమోదు చేసుకోవచ్చు.",
      applicationStatus: "Open",
      url: "https://www.skillindiadigital.gov.in/",
      lastVerified: "2026-11-26",
      schemeId: "sch-4",
      isDemo: true
    },
    {
      id: "cal-demo-8",
      date: "2027-01-15",
      type: "upcoming",
      group: "General citizens",
      title: "PMAY Urban/Gramin Housing Survey Notice",
      titleTe: "పీఎం ఆవాస్ యోజన (PMAY) గృహ నిర్మాణ సర్వే తనిఖీ",
      desc: "Illustrative upcoming event: Check official PMAY portals or local municipal/Grama Sachivalayam notices for 2027 beneficiary lists.",
      descTe: "నమూనా రాబోయే ప్రకటన: 2027 లబ్ధిదారుల జాబితా కోసం అధికారిక PMAY పోర్టల్ లేదా స్థానిక సచివాలయాన్ని సంప్రదించండి.",
      applicationStatus: "Upcoming",
      url: "https://pmaymis.gov.in/",
      lastVerified: "2026-11-26",
      schemeId: "sch-11",
      isDemo: true
    }
  ];

  function inferGroupFromNotif(n) {
    const hay = `${n.title || ""} ${n.desc || ""} ${n.url || ""}`.toLowerCase();
    if (/kisan|pmfby|crop|farmer|agri/.test(hay)) return "Farmers";
    if (/scholarship|nsp|student|exam|ugc/.test(hay)) return "Students";
    if (/women|wcd|shakti|ujjwala|sukanya|maternity/.test(hay)) return "Women";
    if (/senior|pension|nsap|jeevan pramaan|70\+/.test(hay)) return "Senior citizens";
    if (/skill|shram|job|apprentice|employment|udyam|svanidhi/.test(hay)) return "Youth & Jobs";
    return "General citizens";
  }

  function mapNotificationToEvents(n) {
    const events = [];
    const group = inferGroupFromNotif(n);
    const locUrl = n.url || "https://www.india.gov.in/";
    const appSt = (window.PMNotifications && PMNotifications.getApplicationStatusInfo)
      ? PMNotifications.getApplicationStatusInfo(n).key
      : (n.applicationStatus || "Open");

    if (n.startDate) {
      let type = "open";
      if (n.category === "announcement") type = "announcement";
      else if (/scholarship|exam|nsp/i.test(`${n.title} ${n.url}`)) type = "exam";
      events.push({
        id: `notif-start-${n.id}`,
        date: n.startDate,
        type,
        group,
        title: n.title,
        titleTe: n.titleTe || n.title,
        desc: n.desc,
        descTe: n.descTe || n.desc,
        applicationStatus: appSt,
        url: locUrl,
        lastVerified: n.lastVerified || n.publishDate || "",
        sourceNotifId: n.id,
        isDemo: false
      });
    }

    if (n.lastDate) {
      events.push({
        id: `notif-end-${n.id}`,
        date: n.lastDate,
        type: /scholarship|exam|nsp/i.test(`${n.title} ${n.url}`) ? "exam" : "deadline",
        group,
        title: `${n.title} (Last Date)`,
        titleTe: `${n.titleTe || n.title} (చివరి తేదీ)`,
        desc: n.desc,
        descTe: n.descTe || n.desc,
        applicationStatus: appSt,
        url: locUrl,
        lastVerified: n.lastVerified || n.publishDate || "",
        sourceNotifId: n.id,
        isDemo: false
      });
    }

    if (!n.startDate && !n.lastDate && n.publishDate) {
      events.push({
        id: `notif-pub-${n.id}`,
        date: n.publishDate,
        type: n.category === "announcement" ? "announcement" : "upcoming",
        group,
        title: n.title,
        titleTe: n.titleTe || n.title,
        desc: n.desc,
        descTe: n.descTe || n.desc,
        applicationStatus: appSt,
        url: locUrl,
        lastVerified: n.lastVerified || n.publishDate,
        sourceNotifId: n.id,
        isDemo: false
      });
    }
    return events;
  }

  function getEvents() {
    const published = (window.PMNotifications && PMNotifications.getPublished)
      ? PMNotifications.getPublished()
      : [];
    const fromNotifs = published.flatMap(mapNotificationToEvents);
    const merged = [...fromNotifs, ...defaultDemoEvents];
    return merged.sort((a, b) => String(a.date).localeCompare(String(b.date)));
  }

  function getUserKey(customKey) {
    if (customKey) return String(customKey).toLowerCase();
    const session = window.PMAuth ? PMAuth.getSession() : null;
    return (session && session.email ? session.email : "guest").toLowerCase();
  }

  function getReminders(customKey) {
    const key = getUserKey(customKey);
    try {
      const raw = localStorage.getItem(REMINDERS_KEY);
      if (!raw) {
        const seed = { "citizen@prajamitra.in": ["notif-end-ntf-4", "notif-end-ntf-3"] };
        localStorage.setItem(REMINDERS_KEY, JSON.stringify(seed));
        return Array.isArray(seed[key]) ? seed[key] : [];
      }
      const map = JSON.parse(raw);
      return map && Array.isArray(map[key]) ? map[key] : [];
    } catch {
      return [];
    }
  }

  function isReminderSet(eventId, customKey) {
    return getReminders(customKey).includes(eventId);
  }

  function toggleReminder(eventId, customKey) {
    const key = getUserKey(customKey);
    let map = {};
    try {
      const raw = localStorage.getItem(REMINDERS_KEY);
      map = raw ? JSON.parse(raw) : { "citizen@prajamitra.in": ["notif-end-ntf-4", "notif-end-ntf-3"] };
      if (!map || typeof map !== "object") map = {};
    } catch {
      map = {};
    }
    const list = Array.isArray(map[key]) ? [...map[key]] : [];
    const idx = list.indexOf(eventId);
    let active = false;
    if (idx >= 0) {
      list.splice(idx, 1);
      active = false;
    } else {
      list.push(eventId);
      active = true;
    }
    map[key] = list;
    localStorage.setItem(REMINDERS_KEY, JSON.stringify(map));
    if (window.PMAuth && PMAuth.getSession()) {
      const s = PMAuth.getSession();
      PMAuth.logActivity(s.name, `${active ? "Set" : "Removed"} calendar reminder (${eventId})`, "system");
    }
    return { active, list };
  }

  function localizeEvent(ev, lang) {
    const te = lang === "te";
    return {
      ...ev,
      displayTitle: (te && ev.titleTe) ? ev.titleTe : ev.title,
      displayDesc: (te && ev.descTe) ? ev.descTe : ev.desc
    };
  }

  function getTypeInfo(typeKey) {
    return EVENT_TYPES[typeKey] || EVENT_TYPES.open;
  }

  function getGroupLabel(groupKey, lang) {
    const found = GROUPS.find(g => g.key.toLowerCase() === String(groupKey || "").toLowerCase());
    if (!found) return groupKey || "General Citizens";
    return lang === "te" ? found.te : found.en;
  }

  window.PMCalendar = {
    EVENT_TYPES,
    GROUPS,
    getEvents,
    getReminders,
    isReminderSet,
    toggleReminder,
    localizeEvent,
    getTypeInfo,
    getGroupLabel
  };
})();
