const defaultServiceData = [
  { id: "svc-1", title: "Aadhaar services", category: "Identity", desc: "Find official information about Aadhaar updates, enrolment, PVC card and support.", url: "https://uidai.gov.in/", status: "Published", updatedAt: "2026-11-10" },
  { id: "svc-2", title: "PAN card services", category: "Identity", desc: "Learn about PAN application, e-PAN download, corrections and Aadhaar linking.", url: "https://www.incometax.gov.in/", status: "Published", updatedAt: "2026-11-12" },
  { id: "svc-3", title: "Income certificate", category: "Certificates", desc: "Understand the usual purpose, required documents and application process for income certificates.", url: "https://www.ap.gov.in/", status: "Published", updatedAt: "2026-11-08" },
  { id: "svc-4", title: "Caste & residence certificate", category: "Certificates", desc: "Find official state information about caste, community and residence certificate services.", url: "https://www.ap.gov.in/", status: "Published", updatedAt: "2026-11-08" },
  { id: "svc-5", title: "Voter ID services", category: "Identity", desc: "Register as a new voter, check electoral roll status and update address details.", url: "https://voters.eci.gov.in/", status: "Published", updatedAt: "2026-11-16" },
  { id: "svc-6", title: "Passport Seva", category: "Identity", desc: "Check document checklists, fee calculators and appointment booking for Indian passports.", url: "https://www.passportindia.gov.in/", status: "Published", updatedAt: "2026-11-14" },
  { id: "svc-7", title: "Farmer services", category: "Agriculture", desc: "Explore agriculture resources, soil health cards and farmer support information.", url: "https://agricoop.nic.in/", status: "Published", updatedAt: "2026-11-15" },
  { id: "svc-8", title: "Scholarships", category: "Education", desc: "Find national scholarship information, eligibility timelines and application guidance.", url: "https://scholarships.gov.in/", status: "Published", updatedAt: "2026-11-14" },
  { id: "svc-9", title: "DigiLocker", category: "Digital services", desc: "Access the official cloud platform for verified digital documents and certificates.", url: "https://www.digilocker.gov.in/", status: "Published", updatedAt: "2026-11-18" },
  { id: "svc-10", title: "UMANG citizen portal", category: "Digital services", desc: "Unified platform to access central and state e-governance services in one place.", url: "https://web.umang.gov.in/", status: "Published", updatedAt: "2026-11-19" },
  { id: "svc-11", title: "Driving licence & Parivahan", category: "Transport", desc: "Learner licence, driving licence renewal and vehicle registration services.", url: "https://parivahan.gov.in/", status: "Published", updatedAt: "2026-11-17" },
  { id: "svc-12", title: "Ration card & NFSA", category: "Food security", desc: "Check ration card details, fair price shop portals and portability information.", url: "https://nfsa.gov.in/", status: "Published", updatedAt: "2026-11-13" },
  { id: "svc-13", title: "Ayushman Bharat ABHA", category: "Healthcare", desc: "Create a digital health ID and explore verified hospital and health record portals.", url: "https://abdm.gov.in/", status: "Published", updatedAt: "2026-11-20" },
  { id: "svc-14", title: "Pension information", category: "Senior citizens", desc: "Find official pension, old-age support and social security information.", url: "https://nsap.nic.in/", status: "Published", updatedAt: "2026-11-05" },
  { id: "svc-15", title: "EPFO & PF Passbook", category: "Employment", desc: "Check UAN activation, EPF passbook balance, KYC updates and withdrawal rules.", url: "https://www.epfindia.gov.in/", status: "Published", updatedAt: "2026-11-22" },
  { id: "svc-16", title: "e-Shram Worker Portal", category: "Employment", desc: "National database registration and social security benefits for unorganised workers.", url: "https://eshram.gov.in/", status: "Published", updatedAt: "2026-11-22" },
  { id: "svc-17", title: "Land Records (Meebhoomi)", category: "Land & Property", desc: "View Adangal, 1B records, village maps and land ownership details in Andhra Pradesh.", url: "https://meebhoomi.ap.gov.in/", status: "Published", updatedAt: "2026-11-21" },
  { id: "svc-18", title: "Birth & Death Certificates", category: "Certificates", desc: "Civil Registration System (CRS) guidance for birth and death certificate registration.", url: "https://dc.crsorgi.gov.in/", status: "Published", updatedAt: "2026-11-19" },
  { id: "svc-19", title: "MSME Udyam Registration", category: "Business", desc: "Official free portal for micro, small and medium enterprise registration certificates.", url: "https://udyamregistration.gov.in/", status: "Published", updatedAt: "2026-11-23" },
  { id: "svc-20", title: "CPGRAMS Public Grievance", category: "Citizen Rights", desc: "Lodge and track public grievances with central and state government departments.", url: "https://pgportal.gov.in/", status: "Published", updatedAt: "2026-11-24" },
  { id: "svc-21", title: "RTI Online Portal", category: "Citizen Rights", desc: "Submit Right to Information requests and first appeals to central public authorities.", url: "https://rtionline.gov.in/", status: "Published", updatedAt: "2026-11-24" },
  { id: "svc-22", title: "LPG PAHAL & Ujjwala Info", category: "Utilities", desc: "Check LPG subsidy status, Aadhaar seeding and domestic gas connection resources.", url: "https://www.pmuy.gov.in/", status: "Published", updatedAt: "2026-11-21" }
];

const defaultSchemeData = [
  { id: "sch-1", title: "PM-KISAN", group: "Farmers", desc: "Central sector income-support scheme for eligible landholding farmer families. Check current eligibility and status on the official portal.", url: "https://pmkisan.gov.in/", status: "Verified", verifiedAt: "2026-11-20" },
  { id: "sch-2", title: "Pradhan Mantri Fasal Bima Yojana", group: "Farmers", desc: "Crop insurance support protecting farmers against natural calamities, pests and yield loss.", url: "https://pmfby.gov.in/", status: "Verified", verifiedAt: "2026-11-19" },
  { id: "sch-3", title: "National Scholarship Portal", group: "Students", desc: "A single platform for discovering and applying for participating central and state scholarship schemes.", url: "https://scholarships.gov.in/", status: "Verified", verifiedAt: "2026-11-18" },
  { id: "sch-4", title: "Skill India Digital Hub", group: "Youth & Jobs", desc: "Free and certified vocational courses, apprenticeships and career opportunities for youth.", url: "https://www.skillindiadigital.gov.in/", status: "Verified", verifiedAt: "2026-11-18" },
  { id: "sch-5", title: "National Social Assistance Programme", group: "Senior citizens", desc: "Central assistance framework that includes eligible old-age, widow and disability pension components.", url: "https://nsap.nic.in/", status: "Verified", verifiedAt: "2026-11-15" },
  { id: "sch-6", title: "Atal Pension Yojana", group: "Senior citizens", desc: "Voluntary pension scheme focused on unorganised sector workers for guaranteed monthly retirement pension.", url: "https://www.npscra.nsdl.co.in/", status: "Verified", verifiedAt: "2026-11-16" },
  { id: "sch-7", title: "Pradhan Mantri Jan-Dhan Yojana", group: "All citizens", desc: "Financial inclusion programme offering basic bank accounts, RuPay debit cards and insurance access.", url: "https://pmjdy.gov.in/", status: "Verified", verifiedAt: "2026-11-11" },
  { id: "sch-8", title: "Ayushman Bharat (PM-JAY)", group: "Healthcare", desc: "Health assurance scheme providing cashless hospitalisation cover for eligible vulnerable families.", url: "https://pmjay.gov.in/", status: "Verified", verifiedAt: "2026-11-21" },
  { id: "sch-9", title: "Mission Shakti", group: "Women", desc: "Government of India umbrella programme for women's safety, security and empowerment information.", url: "https://wcd.gov.in/", status: "Verified", verifiedAt: "2026-11-14" },
  { id: "sch-10", title: "Sukanya Samriddhi Yojana", group: "Women", desc: "Small-savings scheme designed to support the education and future financial security of a girl child.", url: "https://www.nsiindia.gov.in/", status: "Verified", verifiedAt: "2026-11-17" },
  { id: "sch-11", title: "PMAY (Housing for All)", group: "Housing", desc: "Urban and rural affordable housing programme information. Check current eligibility rules on the official portal.", url: "https://pmaymis.gov.in/", status: "Review Needed", verifiedAt: "2026-10-28" },
  { id: "sch-12", title: "Pradhan Mantri MUDRA Yojana", group: "Small Business", desc: "Collateral-free micro-credit support for small traders, artisans and self-employed entrepreneurs.", url: "https://www.mudra.org.in/", status: "Verified", verifiedAt: "2026-11-20" },
  { id: "sch-13", title: "PM Surya Ghar: Muft Bijli Yojana", group: "Housing", desc: "Rooftop solar subsidy scheme helping eligible households generate clean electricity and reduce power bills.", url: "https://pmsuryaghar.gov.in/", status: "Verified", verifiedAt: "2026-11-25" },
  { id: "sch-14", title: "PM Vishwakarma Yojana", group: "Artisans", desc: "End-to-end recognition, toolkit support, skill training and credit assistance for traditional craftspeople.", url: "https://pmvishwakarma.gov.in/", status: "Verified", verifiedAt: "2026-11-24" },
  { id: "sch-15", title: "Pradhan Mantri Ujjwala Yojana", group: "Women", desc: "Clean cooking fuel (LPG) connection support for eligible rural and economically weaker households.", url: "https://www.pmuy.gov.in/", status: "Verified", verifiedAt: "2026-11-22" },
  { id: "sch-16", title: "PM SVANidhi (Street Vendors)", group: "Small Business", desc: "Affordable working-capital micro-loan scheme empowering urban street vendors to restart and grow livelihoods.", url: "https://pmsvanidhi.mohua.gov.in/", status: "Verified", verifiedAt: "2026-11-23" },
  { id: "sch-17", title: "Stand-Up India Scheme", group: "Small Business", desc: "Bank credit facilitation for greenfield enterprises led by women, SC and ST entrepreneurs.", url: "https://www.standupmitra.in/", status: "Verified", verifiedAt: "2026-11-21" },
  { id: "sch-18", title: "PM Jeevan Jyoti Bima (PMJJBY)", group: "All citizens", desc: "Low-cost annual renewable life insurance cover accessible through participating bank and post office accounts.", url: "https://jansuraksha.gov.in/", status: "Verified", verifiedAt: "2026-11-22" },
  { id: "sch-19", title: "PM Suraksha Bima (PMSBY)", group: "All citizens", desc: "Affordable accidental death and disability insurance protection for bank account holders aged 18–70.", url: "https://jansuraksha.gov.in/", status: "Verified", verifiedAt: "2026-11-22" },
  { id: "sch-20", title: "e-Shram Social Security", group: "Youth & Jobs", desc: "Registration portal for unorganised workers enabling access to welfare schemes and accidental insurance.", url: "https://eshram.gov.in/", status: "Verified", verifiedAt: "2026-11-23" }
];

const DATA_VERSION_KEY = "pm-data-version";
const CURRENT_DATA_VERSION = "v3";

function mergeNewDefaults() {
  try {
    if (localStorage.getItem(DATA_VERSION_KEY) === CURRENT_DATA_VERSION) return;
    const mergeList = (key, defaults) => {
      const raw = localStorage.getItem(key);
      if (!raw) {
        localStorage.setItem(key, JSON.stringify(defaults));
        return;
      }
      const existing = JSON.parse(raw);
      if (!Array.isArray(existing)) {
        localStorage.setItem(key, JSON.stringify(defaults));
        return;
      }
      const existingIds = new Set(existing.map(x => x.id));
      const additions = defaults.filter(d => !existingIds.has(d.id));
      if (additions.length) {
        localStorage.setItem(key, JSON.stringify([...existing, ...additions]));
      }
    };
    mergeList("pm-services", defaultServiceData);
    mergeList("pm-schemes", defaultSchemeData);
    localStorage.setItem(DATA_VERSION_KEY, CURRENT_DATA_VERSION);
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

mergeNewDefaults();

function loadStoredList(storageKey, fallback) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) {
      localStorage.setItem(storageKey, JSON.stringify(fallback));
      return fallback.map(item => ({ ...item }));
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback.map(item => ({ ...item }));
  } catch {
    return fallback.map(item => ({ ...item }));
  }
}

function getServices() {
  return loadStoredList("pm-services", defaultServiceData);
}

function saveServices(list) {
  localStorage.setItem("pm-services", JSON.stringify(list));
}

function getSchemes() {
  return loadStoredList("pm-schemes", defaultSchemeData);
}

function saveSchemes(list) {
  localStorage.setItem("pm-schemes", JSON.stringify(list));
}

const defaultGuideUpdates = [
  {
    id: "gui-upd-1",
    targetId: "aadhaar",
    title: "myAadhaar Online Document Update",
    category: "IDENTITY",
    summary: "Keep Proof of Identity and Address updated via myAadhaar before applying for bank-seeded DBT schemes.",
    steps: [
      "Verify mobile number is linked to Aadhaar",
      "Upload clear PDF/JPG of valid address proof",
      "Save the Service Request Number (SRN) to track status"
    ],
    url: "https://myaadhaar.uidai.gov.in/",
    updatedAt: "2026-11-26"
  }
];

function getGuideUpdates() {
  return loadStoredList("pm-guides", defaultGuideUpdates);
}

function saveGuideUpdates(list) {
  localStorage.setItem("pm-guides", JSON.stringify(list));
}

function resetDirectoryData() {
  saveServices(defaultServiceData);
  saveSchemes(defaultSchemeData);
  saveGuideUpdates(defaultGuideUpdates);
  localStorage.setItem(DATA_VERSION_KEY, CURRENT_DATA_VERSION);
}

const serviceData = getServices();
const schemeData = getSchemes();
