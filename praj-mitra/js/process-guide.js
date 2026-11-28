/**
 * Interactive Step-by-Step Process, Eligibility Criteria & Visual Flow
 * for every Service and Government Scheme on PrajaMitra.
 */
(function () {
  const esc = str =>
    String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const commonPrecautions = [
    "PrajaMitra is an independent guide — never enter Aadhaar numbers, bank passwords, or OTPs on unofficial sites.",
    "Verify the destination URL ends with .gov.in or .nic.in before submitting personal details."
  ];

  const serviceGuides = {
    farmers: {
      title: "Farmers & Agriculture Services",
      category: "Agriculture",
      url: "https://agricoop.nic.in/",
      portalLabel: "Ministry of Agriculture",
      eligibility: [
        "Cultivating farmers, tenant farmers, or agricultural landholders depending on the specific state/central service.",
        "Active Aadhaar-seeded bank account for Direct Benefit Transfer (DBT) support.",
        "Updated land records (RoR / Adangal / 1B) where landholding verification is required."
      ],
      documents: [
        "Aadhaar card with active linked mobile number",
        "Land ownership passbook / cultivation record",
        "Bank passbook (account number & IFSC)",
        "Registered mobile number for SMS alerts"
      ],
      steps: [
        { icon: "fa-list-check", label: "Verify Records", detail: "Ensure your name on Aadhaar matches your land record and bank passbook." },
        { icon: "fa-folder-open", label: "Gather Docs", detail: "Keep land passbook, Aadhaar, and bank details ready before starting." },
        { icon: "fa-laptop", label: "Visit Portal / CSC", detail: "Open the official agriculture portal or visit your local Rythu Bharosa Kendra / CSC." },
        { icon: "fa-fingerprint", label: "Complete e-KYC", detail: "Verify identity via Aadhaar OTP or biometric authentication at an authorised centre." },
        { icon: "fa-circle-check", label: "Track Status", detail: "Save your acknowledgement receipt and monitor beneficiary status online." }
      ],
      precautions: [
        "Never pay middlemen to 'unlock' PM-KISAN or crop insurance payouts; check status directly on official portals.",
        "Complete e-KYC only on official portals or authorised centres."
      ]
    },
    students: {
      title: "Students & Education Services",
      category: "Education",
      url: "https://scholarships.gov.in/",
      portalLabel: "National Scholarship Portal",
      eligibility: [
        "Indian students enrolled in recognised schools, colleges, ITIs, or universities.",
        "Meet scheme-specific attendance, merit percentage, and family annual income ceilings.",
        "Hold an Aadhaar-linked bank account in the student's own name (or as specified by the scheme)."
      ],
      documents: [
        "Aadhaar card & student mobile/email ID",
        "Previous academic year marksheet & bonafide certificate",
        "Valid Income & Caste certificate (if applying under reserved/income categories)",
        "Student bank passbook & fee receipt"
      ],
      steps: [
        { icon: "fa-user-plus", label: "OTR Registration", detail: "Complete One-Time Registration (OTR) on the official scholarship portal." },
        { icon: "fa-magnifying-glass", label: "Check Schemes", detail: "Browse eligible central/state scholarships and check closing dates." },
        { icon: "fa-file-arrow-up", label: "Fill & Upload", detail: "Enter academic details accurately and upload clear PDF scans within size limits." },
        { icon: "fa-school", label: "Institute Check", detail: "Submit the printed copy/ID to your school or college nodal officer for verification." },
        { icon: "fa-indian-rupee-sign", label: "DBT Credit", detail: "Track verification and PFMS disbursement status directly on the portal." }
      ],
      precautions: [
        "Apply well before the deadline — incomplete institute verification causes rejection.",
        "Never share your NSP password or OTP with cyber-cafe operators after submission."
      ]
    },
    women: {
      title: "Women & Welfare Services",
      category: "Women & Child",
      url: "https://wcd.gov.in/",
      portalLabel: "Ministry of Women & Child Development",
      eligibility: [
        "Eligibility varies by programme (maternity support, SHG loans, safety helplines, or skill grants).",
        "Emergency helplines (181) and One Stop Centres are open to all women in need without paperwork.",
        "Welfare grants typically require residency proof and a bank account in the applicant's name."
      ],
      documents: [
        "Identity & residence proof (Aadhaar / Voter ID)",
        "Bank passbook in the woman applicant's name",
        "MCP card / birth record (for maternity schemes like PMMVY)",
        "SHG membership ID (for livelihood/credit schemes)"
      ],
      steps: [
        { icon: "fa-compass", label: "Select Support", detail: "Identify whether you need welfare benefits, SHG credit, skill training, or helpline help." },
        { icon: "fa-file-lines", label: "Prepare Proofs", detail: "Keep identity, residence, and bank passbook copies ready." },
        { icon: "fa-building-user", label: "Apply / Visit", detail: "Apply via the official portal or nearest Anganwadi / Grama Sachivalayam / One Stop Centre." },
        { icon: "fa-user-check", label: "Field Verification", detail: "Local welfare officer verifies documents and eligibility criteria." },
        { icon: "fa-hand-holding-heart", label: "Receive Support", detail: "Benefits are delivered via DBT or local centre services." }
      ],
      precautions: [
        "For immediate safety emergencies, dial 181 (Women Helpline) or 112 directly.",
        "Verify SHG or loan offers with your bank or Mandal Mahila Samakhya before sharing documents."
      ]
    },
    senior: {
      title: "Senior Citizens & Pension Services",
      category: "Senior Citizens",
      url: "https://nsap.nic.in/",
      portalLabel: "National Social Assistance Programme",
      eligibility: [
        "Old-age pension applicants generally aged 60+ (or per state threshold) meeting BPL/income rules.",
        "Widow or disability pension applicants meeting relevant certificate & income norms.",
        "Existing pensioners submitting annual Digital Life Certificate (Jeevan Pramaan)."
      ],
      documents: [
        "Age proof (Aadhaar, Birth Certificate, or Voter ID)",
        "Income / BPL / Ration card proof",
        "Bank or Post Office passbook",
        "PPO number (for existing pensioners submitting Jeevan Pramaan)"
      ],
      steps: [
        { icon: "fa-id-card", label: "Confirm Age & Norms", detail: "Check state/central age and income criteria before applying." },
        { icon: "fa-folder", label: "Collect Proofs", detail: "Gather age, residence, BPL/income, and bank account details." },
        { icon: "fa-laptop-file", label: "Submit Application", detail: "Apply through your state welfare portal, UMANG, or Grama/Ward Sachivalayam." },
        { icon: "fa-user-shield", label: "Verification", detail: "Local revenue/welfare authority verifies eligibility." },
        { icon: "fa-calendar-check", label: "Annual Life Check", detail: "Receive monthly pension and renew annual Life Certificate on time." }
      ],
      precautions: [
        "Never pay anyone to submit a Jeevan Pramaan Life Certificate — use authorised banks, post offices, or official FaceAuth app.",
        "For senior citizen assistance or abuse reporting, call Elderline at 14567."
      ]
    },
    identity: {
      title: "Aadhaar, PAN & Certificate Services",
      category: "Identity",
      url: "https://uidai.gov.in/",
      portalLabel: "UIDAI Official Website",
      eligibility: [
        "Residents of India for Aadhaar enrolment or updates; Indian citizens/taxpayers for PAN.",
        "State residents for Income, Caste, and Residence certificates.",
        "Supporting proof must match the requested name, address, or date-of-birth change."
      ],
      documents: [
        "Proof of Identity (Passport, Voter ID, Driving Licence, or PAN)",
        "Proof of Address (Utility bill, Ration card, Bank statement, or Passport)",
        "Date of Birth proof (Birth certificate or Class 10 marksheet)"
      ],
      steps: [
        { icon: "fa-list-check", label: "Pick Service", detail: "Decide between online self-service (address update / e-PAN) or centre visit (biometrics)." },
        { icon: "fa-file-shield", label: "Match Spellings", detail: "Confirm your name and DOB match across supporting documents." },
        { icon: "fa-calendar-day", label: "Book / Apply", detail: "Submit request on myAadhaar / Income Tax / State portal or book an appointment." },
        { icon: "fa-fingerprint", label: "Biometric / e-KYC", detail: "Verify via OTP or visit an authorised Seva Kendra with originals." },
        { icon: "fa-download", label: "Download Card", detail: "Track your URN / acknowledgement number and download the updated e-card." }
      ],
      precautions: [
        "Never share your Aadhaar OTP, VID, or full masked/unmasked PDF on unknown WhatsApp groups.",
        "Pay only official government fees listed on UIDAI / Protean / State portals."
      ]
    },
    voter: {
      title: "Voter ID & Electoral Roll Services",
      category: "Elections",
      url: "https://voters.eci.gov.in/",
      portalLabel: "Election Commission Voters Portal",
      eligibility: [
        "Citizen of India aged 18 years or above on the qualifying date.",
        "Ordinary resident of the constituency where applying to register.",
        "Not disqualified under law from voting."
      ],
      documents: [
        "Recent passport-size colour photograph",
        "Age proof (Birth certificate, Class 10 marksheet, Aadhaar, or PAN)",
        "Address proof (Aadhaar, utility bill, bank passbook, or rent agreement)"
      ],
      steps: [
        { icon: "fa-magnifying-glass", label: "Search Roll", detail: "First check if your name already exists in the electoral roll." },
        { icon: "fa-user-plus", label: "Sign In", detail: "Log in on the Voters Service Portal using your mobile number." },
        { icon: "fa-pen-to-square", label: "Fill Form 6 / 8", detail: "Use Form 6 for a new Voter ID or Form 8 for address/name corrections." },
        { icon: "fa-house-user", label: "BLO Verification", detail: "Your Booth Level Officer (BLO) verifies residence details." },
        { icon: "fa-id-badge", label: "Download e-EPIC", detail: "Track Reference ID and download your digital e-EPIC card." }
      ],
      precautions: [
        "Do not submit duplicate Form 6 applications; use Form 8 to shift constituencies.",
        "Voter registration is completely free on official ECI portals."
      ]
    },
    passport: {
      title: "Passport Seva Services",
      category: "Travel & ID",
      url: "https://www.passportindia.gov.in/",
      portalLabel: "Passport Seva Portal",
      eligibility: [
        "Citizens of India applying for a fresh passport or re-issue (expiry, damage, or page exhaustion).",
        "Minors require parental consent documents; ECNR status depends on education/age criteria."
      ],
      documents: [
        "Address proof (Aadhaar, Electricity/Water bill, Bank passbook, or Voter ID)",
        "Date of Birth proof (Birth certificate, PAN, or Class 10 certificate)",
        "Educational certificate for ECNR (Class 10 or higher)",
        "Old passport (for Re-issue)"
      ],
      steps: [
        { icon: "fa-clipboard-list", label: "Check Advisor", detail: "Run the official Document Advisor on Passport Seva before starting." },
        { icon: "fa-file-pen", label: "Apply Online", detail: "Register on Passport Seva and fill out the Fresh or Re-issue form." },
        { icon: "fa-calendar-check", label: "Pay & Book PSK", detail: "Pay the official fee online and schedule your PSK/POPSK appointment." },
        { icon: "fa-building", label: "PSK Visit", detail: "Visit the Passport Seva Kendra on time with original documents + photocopies." },
        { icon: "fa-shield-halved", label: "Police Check & Post", detail: "Complete police verification at your address and receive your passport by Speed Post." }
      ],
      precautions: [
        "Only use passportindia.gov.in — avoid unofficial websites charging inflated 'processing fees'.",
        "Ensure your current address matches your physical residence for smooth police verification."
      ]
    },
    digilocker: {
      title: "DigiLocker & UMANG Digital Portals",
      category: "E-Governance",
      url: "https://www.digilocker.gov.in/",
      portalLabel: "DigiLocker Official Portal",
      eligibility: [
        "Any citizen with an active Indian mobile number or Aadhaar number.",
        "Issuer documents (CBSE, UIDAI, Parivahan) require matching name/DOB/roll details."
      ],
      documents: [
        "Active mobile number (linked with Aadhaar for full document fetch)",
        "Aadhaar number (for Aadhaar-based issuer fetching)",
        "Roll number / Registration ID (for board marksheets or Driving Licence)"
      ],
      steps: [
        { icon: "fa-mobile-screen", label: "Create Account", detail: "Sign up on DigiLocker or UMANG using your mobile number and OTP." },
        { icon: "fa-lock", label: "Set 6-Digit PIN", detail: "Create a strong 6-digit security PIN you do not share." },
        { icon: "fa-magnifying-glass", label: "Search Issuer", detail: "Pick the issuing agency (UIDAI, MoRTH/Parivahan, CBSE, State Board)." },
        { icon: "fa-cloud-arrow-down", label: "Fetch Document", detail: "Enter required ID/consent to pull your verified digital document." },
        { icon: "fa-share-nodes", label: "Use Anywhere", detail: "Present fetched documents from 'Issued Documents' (legally valid under IT Act)." }
      ],
      precautions: [
        "Always sign out of DigiLocker/UMANG on shared or cyber-cafe computers.",
        "Never share your 6-digit DigiLocker PIN or login OTP."
      ]
    },
    health: {
      title: "Ayushman Bharat (ABHA) & Healthcare",
      category: "Healthcare",
      url: "https://abdm.gov.in/",
      portalLabel: "Ayushman Bharat Digital Mission",
      eligibility: [
        "ABHA Health ID is voluntary and open to every resident of India.",
        "Free cashless treatment under PM-JAY applies to eligible families listed in SECC / state health databases.",
        "eSanjeevani tele-consultation is available free to all citizens."
      ],
      documents: [
        "Aadhaar card or Driving Licence (for ABHA creation)",
        "Ration card / PM-JAY letter (for checking PM-JAY family coverage)",
        "Active mobile number for OTP verification"
      ],
      steps: [
        { icon: "fa-heart-pulse", label: "Check Coverage", detail: "Check PM-JAY eligibility or opt to create a free 14-digit ABHA Health ID." },
        { icon: "fa-mobile-button", label: "Verify Identity", detail: "Verify via Aadhaar OTP or Driving Licence on the official ABDM portal." },
        { icon: "fa-id-card-clip", label: "Create ABHA ID", detail: "Set your ABHA address and download your digital ABHA health card." },
        { icon: "fa-hospital", label: "Link Records", detail: "Share your ABHA address at participating clinics/labs with your consent." },
        { icon: "fa-user-doctor", label: "Use Care", detail: "Access empanelled hospitals or book free eSanjeevani doctor tele-consultations." }
      ],
      precautions: [
        "Health records are only shared with your explicit OTP/consent — never share ABHA login OTPs.",
        "PM-JAY eligibility is determined strictly by official government lists, not private agents."
      ]
    },
    transport: {
      title: "Driving Licence & Parivahan Services",
      category: "Transport",
      url: "https://parivahan.gov.in/",
      portalLabel: "Parivahan Sewa Portal",
      eligibility: [
        "Minimum age 18 for geared/car licences (16 with parental consent for gearless <50cc).",
        "Valid Learner Licence held for at least 30 days (within 180 days) before permanent DL test.",
        "Form 1A medical certificate required for applicants aged 40+ or transport/commercial classes."
      ],
      documents: [
        "Age proof (Birth certificate, PAN, Passport, or Class 10 certificate)",
        "Address proof (Aadhaar, Voter ID, Passport, or utility bill)",
        "Passport photo & signature scan",
        "Medical Form 1 / Form 1A (where applicable)"
      ],
      steps: [
        { icon: "fa-map-pin", label: "Select State/RTO", detail: "Open Sarathi Parivahan and choose your state and nearest RTO." },
        { icon: "fa-laptop", label: "Apply for LL", detail: "Fill Learner Licence form, upload documents, and pay the official fee." },
        { icon: "fa-traffic-light", label: "Pass LL Test", detail: "Complete the road-signs & safety test online or at the RTO." },
        { icon: "fa-car-side", label: "Book DL Slot", detail: "After 30 days with your Learner Licence, book a permanent Driving Licence test slot." },
        { icon: "fa-id-card", label: "Receive DL", detail: "Pass the driving test and fetch your digital DL in DigiLocker/mParivahan." }
      ],
      precautions: [
        "Do not trust touts promising a Driving Licence without taking the official test.",
        "Pay fees only through the official parivahan.gov.in payment gateway."
      ]
    },
    ration: {
      title: "Ration Card & Food Security Services",
      category: "Civil Supplies",
      url: "https://nfsa.gov.in/",
      portalLabel: "National Food Security Portal",
      eligibility: [
        "Resident families meeting state Priority Household (PHH) or Antyodaya (AAY) income criteria.",
        "All listed family members should complete Aadhaar seeding and e-KYC for uninterrupted ration."
      ],
      documents: [
        "Aadhaar cards of head of family and all family members",
        "Address & household proof",
        "Income certificate / family details (for new card applications)",
        "Birth or marriage certificate (when adding new members)"
      ],
      steps: [
        { icon: "fa-users", label: "Check Family Data", detail: "Review existing member names and Aadhaar seeding status on your state food portal." },
        { icon: "fa-file-circle-plus", label: "Submit Request", detail: "Apply for new card, member addition, or transfer via state portal / Sachivalayam." },
        { icon: "fa-fingerprint", label: "Biometric e-KYC", detail: "Complete Aadhaar biometric e-KYC at your Fair Price Shop." },
        { icon: "fa-clipboard-check", label: "Verification", detail: "Civil Supplies official verifies household eligibility." },
        { icon: "fa-basket-shopping", label: "Use ONORC", detail: "Collect monthly entitlements anywhere in India under One Nation One Ration Card." }
      ],
      precautions: [
        "Complete e-KYC only at authorised Fair Price Shops or official state centres.",
        "Always check your printed/SMS ration receipt after collection."
      ]
    },
    jobs: {
      title: "Jobs, Career & Skill Training (NCS)",
      category: "Employment",
      url: "https://www.ncs.gov.in/",
      portalLabel: "National Career Service",
      eligibility: [
        "Open free of cost to Indian job seekers, students, freshers, and skilled workers.",
        "Skill India Digital courses are open to learners across education levels."
      ],
      documents: [
        "Active mobile number & email ID",
        "Aadhaar / PAN / Voter ID (for verified profile)",
        "Education certificates & updated resume/CV"
      ],
      steps: [
        { icon: "fa-user-plus", label: "Register Free", detail: "Sign up as a Jobseeker on NCS or Skill India Digital." },
        { icon: "fa-address-card", label: "Build Profile", detail: "Enter education, location preferences, and skills accurately." },
        { icon: "fa-book-open", label: "Upskill", detail: "Enrol in free certified vocational or digital courses if needed." },
        { icon: "fa-briefcase", label: "Apply to Jobs", detail: "Search verified private/government vacancies and job fairs." },
        { icon: "fa-handshake", label: "Attend Interview", detail: "Track interview invites directly from your NCS dashboard." }
      ],
      precautions: [
        "Genuine employers on NCS NEVER ask job seekers for a 'security deposit' or 'registration fee'.",
        "Verify interview letters before travelling or sharing bank details."
      ]
    },
    epfo: {
      title: "EPFO & e-Shram Worker Services",
      category: "Workers & PF",
      url: "https://www.epfindia.gov.in/",
      portalLabel: "EPFO Official Portal",
      eligibility: [
        "Salaried employees contributing to EPF (with an active UAN) for EPFO passbook/claims.",
        "Unorganised workers aged 16–59 (not EPFO/ESIC members) for e-Shram registration."
      ],
      documents: [
        "Universal Account Number (UAN) & Aadhaar-linked mobile number",
        "Bank account & IFSC seeded in EPFO KYC",
        "PAN card (for tax compliance on PF withdrawals)"
      ],
      steps: [
        { icon: "fa-key", label: "Activate UAN", detail: "Activate your UAN on the EPFO Member e-Sewa portal using Aadhaar OTP." },
        { icon: "fa-link", label: "Seed KYC", detail: "Verify Aadhaar, PAN, and bank account details under 'Manage > KYC'." },
        { icon: "fa-file-invoice-dollar", label: "View Passbook", detail: "Check monthly employer/employee contributions on the EPFO Passbook portal." },
        { icon: "fa-paper-plane", label: "Submit Claim", detail: "Apply online for PF transfer (Form 13) or advance/final settlement." },
        { icon: "fa-clock-rotate-left", label: "Track Claim", detail: "Monitor claim approval and bank credit status online." }
      ],
      precautions: [
        "Never share your UAN password or Aadhaar OTP with unverified 'PF agents'.",
        "Ensure bank IFSC and name match your Aadhaar before raising any claim."
      ]
    },
    land: {
      title: "Land Records & Property (Meebhoomi)",
      category: "Land & Property",
      url: "https://meebhoomi.ap.gov.in/",
      portalLabel: "AP Meebhoomi Portal",
      eligibility: [
        "Open to landowners, farmers, and citizens verifying agricultural land records (Adangal / 1B / FMB).",
        "Corrections or mutation requests must be submitted by the recorded owner/legal heir."
      ],
      documents: [
        "District, Mandal, and Village details",
        "Survey Number or Khata Number",
        "Aadhaar number (for owner-specific lookup / seeding)",
        "Registered sale deed / passbook (for correction requests)"
      ],
      steps: [
        { icon: "fa-map", label: "Open Portal", detail: "Visit Meebhoomi (or your state Bhulekh portal)." },
        { icon: "fa-location-dot", label: "Select Location", detail: "Choose District, Mandal, and Village name carefully." },
        { icon: "fa-magnifying-glass", label: "Enter Survey/Khata", detail: "Search Adangal / Pahani or 1B record using Survey or Khata number." },
        { icon: "fa-eye", label: "Inspect Details", detail: "Verify owner name, extent, crop details, and Aadhaar seeding status." },
        { icon: "fa-print", label: "Print / Escalate", detail: "Print informational copy or apply at Tahsildar/Sachivalayam for certified copies or corrections." }
      ],
      precautions: [
        "Online portal printouts are for information; obtain digitally signed certified copies for legal/bank use.",
        "Verify land boundaries and encumbrances (EC) through official Sub-Registrar portals before any property transaction."
      ]
    },
    birth: {
      title: "Birth & Death Certificate Services",
      category: "Civil Registration",
      url: "https://dc.crsorgi.gov.in/",
      portalLabel: "Civil Registration System",
      eligibility: [
        "Every birth or death occurring in India must be registered within 21 days at the local Registrar.",
        "Delayed registrations (>21 days / >1 year) follow state-specific affidavit/order procedures."
      ],
      documents: [
        "Hospital birth report or medical cause-of-death certificate",
        "Parents' Aadhaar / identity & address proofs",
        "Informant details and exact date/place of event"
      ],
      steps: [
        { icon: "fa-hospital-user", label: "Collect Hospital Slip", detail: "Obtain the birth or death reporting slip from the hospital or local informant." },
        { icon: "fa-pen", label: "Verify Spelling", detail: "Double-check child name, parent names, and date before registration." },
        { icon: "fa-building", label: "Submit to Registrar", detail: "Register via hospital CRS desk, Municipality, or Grama Sachivalayam within 21 days." },
        { icon: "fa-qrcode", label: "Get Reg. Number", detail: "Note the CRS registration reference number." },
        { icon: "fa-file-arrow-down", label: "Download Copy", detail: "Download the QR-verified certificate from the CRS or state portal." }
      ],
      precautions: [
        "Verify spelling of parent names carefully — corrections later require supporting affidavits and visits.",
        "Registration within 21 days is free under the Registration of Births and Deaths Act."
      ]
    },
    msme: {
      title: "MSME Udyam Business Registration",
      category: "Small Business",
      url: "https://udyamregistration.gov.in/",
      portalLabel: "Udyam Registration Portal",
      eligibility: [
        "Micro, Small, and Medium Enterprises in manufacturing or services meeting investment/turnover thresholds.",
        "Proprietorships, partnerships, companies, and SHGs/cooperatives are eligible."
      ],
      documents: [
        "Proprietor / Authorised Signatory Aadhaar number (linked to mobile)",
        "PAN card & GSTIN (if applicable)",
        "Business bank account number & IFSC",
        "NIC activity code & investment/employee count"
      ],
      steps: [
        { icon: "fa-fingerprint", label: "Aadhaar OTP", detail: "Enter Aadhaar number and validate via OTP on udyamregistration.gov.in." },
        { icon: "fa-id-card", label: "Verify PAN", detail: "Validate PAN details (automatically checked with Income Tax database)." },
        { icon: "fa-store", label: "Business Info", detail: "Fill enterprise name, address, bank details, and NIC business activity code." },
        { icon: "fa-paper-plane", label: "Final Submit", detail: "Submit with final OTP — no physical paper upload is needed." },
        { icon: "fa-certificate", label: "Get Certificate", detail: "Download your lifetime Udyam Registration Certificate with QR code." }
      ],
      precautions: [
        "Official Udyam Registration on udyamregistration.gov.in is 100% FREE — beware of paid lookalike websites.",
        "Never pay third-party portals claiming to charge ₹1,500–₹3,000 for Udyam registration."
      ]
    },
    utilities: {
      title: "LPG Subsidy, Solar & Household Utilities",
      category: "Household Utilities",
      url: "https://pmsuryaghar.gov.in/",
      portalLabel: "PM Surya Ghar Portal",
      eligibility: [
        "Indian residential households with a valid electricity connection (for PM Surya Ghar solar subsidy).",
        "Domestic LPG consumers with Aadhaar-seeded bank accounts (for PAHAL subsidy / Ujjwala)."
      ],
      documents: [
        "Latest electricity consumer bill & DISCOM account number",
        "Aadhaar card & Aadhaar-seeded bank passbook",
        "LPG Consumer ID / 17-digit LPG ID (for gas subsidy)",
        "Ownership proof of roof (for rooftop solar)"
      ],
      steps: [
        { icon: "fa-bolt", label: "Check Connection", detail: "Keep your electricity consumer number or LPG ID ready." },
        { icon: "fa-laptop", label: "Register Online", detail: "Register on pmsuryaghar.gov.in or your gas distributor's official portal." },
        { icon: "fa-check-double", label: "Feasibility Check", detail: "Await DISCOM feasibility approval (for solar) or KYC verification (for LPG)." },
        { icon: "fa-solar-panel", label: "Install / Link", detail: "Install via an empanelled vendor and apply for net-metering." },
        { icon: "fa-indian-rupee-sign", label: "Receive Subsidy", detail: "Subsidy is credited directly to your bank account after inspection." }
      ],
      precautions: [
        "Only select empanelled solar vendors listed inside the official PM Surya Ghar portal.",
        "Never share your netbanking credentials or OTP for 'electricity disconnection' scam calls."
      ]
    },
    grievance: {
      title: "Public Grievance (CPGRAMS) & RTI",
      category: "Citizen Rights",
      url: "https://pgportal.gov.in/",
      portalLabel: "CPGRAMS Portal",
      eligibility: [
        "Any citizen facing unresolved issues with central or state government departments (CPGRAMS).",
        "Any citizen of India seeking official public records/information (RTI Online)."
      ],
      documents: [
        "Previous application/reference number and office details",
        "Supporting proof or screenshots merged into one readable PDF",
        "Active mobile number & email for tracking alerts"
      ],
      steps: [
        { icon: "fa-file-lines", label: "Gather Facts", detail: "Write clear dates, application IDs, and what action you tried locally." },
        { icon: "fa-user-check", label: "Sign In", detail: "Log in to pgportal.gov.in (CPGRAMS) or rtionline.gov.in (RTI)." },
        { icon: "fa-building-columns", label: "Pick Ministry/Dept", detail: "Select the exact government department responsible for the service." },
        { icon: "fa-file-arrow-up", label: "Attach Proof", detail: "Describe your issue concisely and upload supporting PDF proof." },
        { icon: "fa-magnifying-glass-chart", label: "Track Reg. ID", detail: "Save your Registration Number to check disposal remarks or file an appeal." }
      ],
      precautions: [
        "Keep complaints factual and polite; avoid uploading unrelated personal bank passwords or full sensitive records.",
        "Do not use CPGRAMS for sub-judice court matters or private personal disputes."
      ]
    }
  };

  const schemeGuides = {
    "sch-1": {
      eligibility: [
        "Landholding farmer families with cultivable land recorded in state land records.",
        "Excludes institutional landholders and specified higher-income/taxpayer categories per official norms.",
        "Mandatory Aadhaar e-KYC and Aadhaar-seeded active bank account."
      ],
      documents: [
        "Aadhaar card",
        "Land ownership documents (RoR / Khata / Adangal)",
        "Aadhaar-seeded bank passbook",
        "Active mobile number for e-KYC OTP"
      ],
      steps: [
        { icon: "fa-magnifying-glass", label: "Check Status", detail: "Visit pmkisan.gov.in and check 'Know Your Status' or 'Beneficiary List'." },
        { icon: "fa-user-plus", label: "New Registration", detail: "If eligible and not enrolled, click 'New Farmer Registration' or visit your local agriculture officer / CSC." },
        { icon: "fa-fingerprint", label: "Complete e-KYC", detail: "Complete OTP-based e-KYC on the portal or biometric e-KYC at a CSC." },
        { icon: "fa-building-columns", label: "Verify Bank Seed", detail: "Confirm your bank account is Aadhaar-seeded for NPCI DBT credit." },
        { icon: "fa-indian-rupee-sign", label: "Receive Installments", detail: "Approved installments are credited directly in three equal tranches per year." }
      ],
      precautions: [
        "PM-KISAN registration and e-KYC on pmkisan.gov.in never require paying a bribe or sharing banking PINs.",
        "Beware of fake APK apps sent via WhatsApp claiming 'PM-KISAN KYC update'."
      ]
    },
    "sch-2": {
      eligibility: [
        "Farmers (including sharecroppers and tenant farmers) growing notified crops in notified areas.",
        "Both loanee (KCC) and non-loanee farmers can enrol voluntarily before seasonal cut-off dates."
      ],
      documents: [
        "Aadhaar card & Bank passbook",
        "Land possession / sowing certificate (or tenant agreement)",
        "Crop & area sown details"
      ],
      steps: [
        { icon: "fa-calendar", label: "Check Cut-off", detail: "Verify Kharif or Rabi enrolment deadline on pmfby.gov.in." },
        { icon: "fa-seedling", label: "Enter Crop Info", detail: "Provide village, survey number, crop name, and insured area." },
        { icon: "fa-laptop", label: "Apply Online / Bank", detail: "Enrol through pmfby.gov.in, your KCC bank branch, or nearest CSC." },
        { icon: "fa-receipt", label: "Pay Farmer Share", detail: "Pay only the subsidised farmer premium and save your policy receipt." },
        { icon: "fa-cloud-rain", label: "Report Crop Loss", detail: "In case of calamity, report loss within 72 hours via Crop Insurance app or helpline 14447." }
      ],
      precautions: [
        "Enrol before the seasonal cut-off date; late applications are not accepted.",
        "Report localised crop damage within 72 hours using the official helpline 14447."
      ]
    },
    "sch-3": {
      eligibility: [
        "Students studying in Class 1 through PhD in recognised institutions.",
        "Must meet the specific central/state scheme's academic merit, category, and family income limits."
      ],
      documents: [
        "OTR ID & Aadhaar card",
        "Previous marksheet & current Bonafide Student Certificate",
        "Income & Caste certificates",
        "Aadhaar-linked bank passbook"
      ],
      steps: [
        { icon: "fa-id-badge", label: "Get OTR", detail: "Generate your One-Time Registration (OTR) ID using face/e-KYC." },
        { icon: "fa-list-check", label: "Pick Scholarship", detail: "Select eligible Pre-Matric, Post-Matric, or Merit-cum-Means scheme." },
        { icon: "fa-upload", label: "Submit Application", detail: "Fill academic/bank details accurately and upload required PDFs." },
        { icon: "fa-school", label: "Institute Approval", detail: "Ensure your school/college verifies your application before the institute deadline." },
        { icon: "fa-indian-rupee-sign", label: "DBT Payment", detail: "Track sanction and DBT credit status on scholarships.gov.in." }
      ],
      precautions: [
        "Submit only ONE scholarship application per academic year if restricted by scheme guidelines.",
        "Keep your bank account active (not dormant) so DBT transfers do not bounce."
      ]
    },
    "sch-4": {
      eligibility: [
        "Indian youth, students, and job seekers looking for vocational, technical, or digital skills.",
        "Specific PMKVY / apprenticeship tracks may have age (15–45) or minimum class criteria."
      ],
      documents: [
        "Active mobile number",
        "Aadhaar card (for e-KYC & verified Skill Certificate)",
        "Education details (where required by course)"
      ],
      steps: [
        { icon: "fa-user-plus", label: "Register Free", detail: "Create your learner profile on skillindiadigital.gov.in." },
        { icon: "fa-fingerprint", label: "e-KYC Verify", detail: "Complete quick Aadhaar e-KYC for verified certificates." },
        { icon: "fa-laptop-code", label: "Choose Course", detail: "Pick free online courses or locate an offline PMKVY training centre." },
        { icon: "fa-clipboard-check", label: "Assess & Pass", detail: "Complete modules and appear for the skill assessment." },
        { icon: "fa-award", label: "Get Certificate", detail: "Download your Skill India certificate and connect to apprenticeships." }
      ],
      precautions: [
        "Official Skill India Digital courses and PMKVY centres do not charge unauthorised registration bribes.",
        "Confirm training centre accreditation directly inside the portal."
      ]
    },
    "sch-5": {
      eligibility: [
        "Citizens belonging to Below Poverty Line (BPL) households under Old-Age (60+), Widow (40–79), or Severe Disability (18–79) components."
      ],
      documents: [
        "Aadhaar card & Age proof",
        "BPL / Ration card / Income proof",
        "Death certificate of spouse (widow) or UDID/Disability certificate",
        "Bank / Post Office passbook"
      ],
      steps: [
        { icon: "fa-list-check", label: "Verify Component", detail: "Identify Old-Age, Widow, or Disability pension under NSAP/State pension." },
        { icon: "fa-folder-open", label: "Collect Proofs", detail: "Gather age, BPL/income, and bank account details." },
        { icon: "fa-building", label: "Apply Locally", detail: "Submit application via state social welfare portal, UMANG, or Grama/Ward Sachivalayam." },
        { icon: "fa-user-check", label: "Officer Review", detail: "Local revenue/municipal authority verifies eligibility." },
        { icon: "fa-wallet", label: "Monthly Credit", detail: "Approved pension is credited directly to your bank/post account." }
      ],
      precautions: [
        "Confirm exact state top-up pension amounts and rules on your state welfare portal.",
        "Never share pension passbook PINs or OTPs with anyone."
      ]
    },
    "sch-6": {
      eligibility: [
        "Indian citizens aged 18 to 40 years with a savings bank or post office account.",
        "Income tax payers (from Oct 2022 onward) are not eligible to join APY."
      ],
      documents: [
        "Savings Bank / Post Office account details",
        "Aadhaar card",
        "Active mobile number & nominee details"
      ],
      steps: [
        { icon: "fa-calculator", label: "Pick Pension Tier", detail: "Choose guaranteed monthly pension (₹1,000 to ₹5,000) based on your age." },
        { icon: "fa-building-columns", label: "Visit Bank / NetBank", detail: "Apply via your bank branch, netbanking, or mobile banking APY option." },
        { icon: "fa-file-signature", label: "Set Auto-Debit", detail: "Authorise monthly, quarterly, or half-yearly auto-debit from your savings account." },
        { icon: "fa-user-shield", label: "Add Nominee", detail: "Provide spouse and nominee details accurately." },
        { icon: "fa-shield-halved", label: "Get PRAN", detail: "Save your PRAN number and track contributions via the APY/NSDL portal." }
      ],
      precautions: [
        "Maintain sufficient balance on auto-debit dates to avoid overdue penalty charges.",
        "Check tax-payer eligibility rules before enrolling."
      ]
    },
    "sch-7": {
      eligibility: [
        "Any Indian resident aged 10+ (minors with guardian) who does not already hold a bank account or wants a zero-balance basic savings account."
      ],
      documents: [
        "Aadhaar card (or any Officially Valid Document: Voter ID, PAN, Passport, Driving Licence)",
        "2 passport-size photographs",
        "Filled account opening form at bank / Bank Mitra"
      ],
      steps: [
        { icon: "fa-building-columns", label: "Pick Bank Branch", detail: "Visit any public/private bank branch or authorised Bank Mitra (CSP)." },
        { icon: "fa-id-card", label: "Complete e-KYC", detail: "Submit Aadhaar/OVD for instant e-KYC verification." },
        { icon: "fa-credit-card", label: "Get RuPay Card", detail: "Receive your passbook and RuPay debit card (with accidental cover eligibility)." },
        { icon: "fa-link", label: "Aadhaar Seed", detail: "Ensure Aadhaar is seeded for receiving government DBT subsidies." },
        { icon: "fa-mobile-screen", label: "Use Safely", detail: "Use your card at least once every 90 days to keep insurance active." }
      ],
      precautions: [
        "PMJDY accounts require zero minimum balance — do not pay agents to open an account.",
        "Never share your RuPay ATM PIN or CVV."
      ]
    },
    "sch-8": {
      eligibility: [
        "Families included in the official SECC-2011 / state health beneficiary database, plus senior citizens aged 70+ under AB PM-JAY expansion."
      ],
      documents: [
        "Aadhaar card",
        "Ration card / Family ID",
        "PM-JAY eligibility letter (if received)"
      ],
      steps: [
        { icon: "fa-magnifying-glass", label: "Check Beneficiary", detail: "Verify your family's name on beneficiary.nha.gov.in or via Ayushman App." },
        { icon: "fa-fingerprint", label: "Do e-KYC", detail: "Complete Aadhaar OTP or face/biometric e-KYC to verify family members." },
        { icon: "fa-id-card", label: "Get Ayushman Card", detail: "Download your verified Ayushman Card for free." },
        { icon: "fa-hospital", label: "Find Hospital", detail: "Locate an empanelled public or private hospital on pmjay.gov.in." },
        { icon: "fa-notes-medical", label: "Avail Cashless", detail: "Show your Ayushman Card at the hospital's Ayushman Mitra desk upon admission." }
      ],
      precautions: [
        "Treatments under PM-JAY at empanelled hospitals are cashless up to ₹5 lakh per family/year; report any unlawful cash demand to 14555.",
        "Only rely on official NHA portals/apps to check eligibility."
      ]
    },
    "sch-9": {
      eligibility: [
        "Women and girls across India needing safety, shelter, legal/counselling aid (Sambal) or livelihood/maternity support (Samarthya)."
      ],
      documents: [
        "No documents required for immediate 181 helpline or emergency shelter",
        "Aadhaar & Bank Passbook (for PMMVY / cash welfare components)",
        "MCP card & child birth details (for maternity benefits)"
      ],
      steps: [
        { icon: "fa-compass", label: "Identify Service", detail: "Choose One Stop Centre / Helpline (181) or welfare support (PMMVY, Working Women Hostel)." },
        { icon: "fa-folder", label: "Prepare ID/Bank", detail: "Keep Aadhaar and bank details ready for cash welfare sub-schemes." },
        { icon: "fa-building", label: "Contact Centre", detail: "Apply through your Anganwadi Worker, District WCD office, or official portal." },
        { icon: "fa-user-check", label: "Verify Details", detail: "Supervisor verifies eligibility and maternal/family documents." },
        { icon: "fa-hand-holding-heart", label: "Receive Aid", detail: "Access shelter/counselling immediately or DBT funds to bank." }
      ],
      precautions: [
        "Call 181 (Women Helpline) or 1098 (Childline) anytime 24x7 for free emergency assistance.",
        "Ensure bank account is in the woman beneficiary's own name for PMMVY DBT."
      ]
    },
    "sch-10": {
      eligibility: [
        "Parents or legal guardians of a girl child below 10 years of age (resident Indian citizen).",
        "Maximum 2 accounts per family (exceptions for twins/triplets)."
      ],
      documents: [
        "Girl child's Birth Certificate",
        "Parent/Guardian Identity & Address Proof (Aadhaar/PAN)",
        "Initial deposit (minimum ₹250)"
      ],
      steps: [
        { icon: "fa-building-columns", label: "Pick Post / Bank", detail: "Visit any India Post office or authorised public/private bank branch." },
        { icon: "fa-file-pen", label: "Fill SSY Form", detail: "Complete the Sukanya Samriddhi Account opening form." },
        { icon: "fa-folder-open", label: "Submit KYC", detail: "Attach girl child's birth certificate and guardian KYC documents." },
        { icon: "fa-indian-rupee-sign", label: "Deposit Funds", detail: "Make initial deposit (₹250 to ₹1.5 lakh per financial year)." },
        { icon: "fa-book", label: "Save Passbook", detail: "Keep the passbook safely; partial withdrawal is allowed at 18 for higher education." }
      ],
      precautions: [
        "Deposit at least ₹250 every financial year to prevent the account from becoming inactive.",
        "Check current quarterly interest rates on official India Post / National Savings Institute portals."
      ]
    },
    "sch-11": {
      eligibility: [
        "EWS, LIG, or MIG families who do not already own a pucca house anywhere in India.",
        "Income and beneficiary conditions vary between PMAY-Urban and PMAY-Gramin (Rural)."
      ],
      documents: [
        "Aadhaar cards of all family members",
        "Income proof & category certificate (if applicable)",
        "Bank passbook & self-declaration of not owning a pucca house",
        "Land/plot documents (for Beneficiary-Led Construction)"
      ],
      steps: [
        { icon: "fa-magnifying-glass", label: "Check Category", detail: "Confirm whether your location falls under PMAY-Urban (pmaymis.gov.in) or PMAY-Gramin." },
        { icon: "fa-folder-open", label: "Gather Docs", detail: "Prepare Aadhaar, income, bank, and plot/residence details." },
        { icon: "fa-laptop", label: "Apply Online / ULB", detail: "Apply via official PMAY portal, CSC, or Municipal / Grama Sachivalayam office." },
        { icon: "fa-house-circle-check", label: "Geo-Tag & Verify", detail: "Officials conduct site/household verification and geo-tagging." },
        { icon: "fa-indian-rupee-sign", label: "Tranche Release", detail: "Track sanction status and stage-wise DBT installments online." }
      ],
      precautions: [
        "Confirm current open application windows on official PMAY portals before paying any CSC fee.",
        "Never pay 'brokers' who guarantee housing allotment."
      ]
    },
    "sch-12": {
      eligibility: [
        "Non-corporate, non-farm small/micro enterprises (manufacturing, trading, services, or allied agriculture).",
        "Three loan tiers: Shishu (up to ₹50k), Kishore (₹50k–₹5L), Tarun (₹5L–₹10L / ₹20L under Tarun Plus)."
      ],
      documents: [
        "Identity & Address proof (Aadhaar, PAN, Voter ID)",
        "Business proof / Udyam Registration / Shop license",
        "Last 6 months bank statement & quotations for machinery/stock",
        "Simple 1–2 page business plan"
      ],
      steps: [
        { icon: "fa-store", label: "Pick Loan Tier", detail: "Select Shishu, Kishore, or Tarun based on your business requirement." },
        { icon: "fa-file-invoice", label: "Prepare Plan", detail: "Draft a brief business cost & revenue plan and get Udyam Registration." },
        { icon: "fa-laptop", label: "Apply Bank / Portal", detail: "Apply through your nearest bank branch or JanSamarth / Udyamimitra portal." },
        { icon: "fa-user-check", label: "Bank Appraisal", detail: "Bank evaluates business viability and CIBIL/credit history." },
        { icon: "fa-indian-rupee-sign", label: "Sanction & Use", detail: "Receive collateral-free loan sanction and repay EMIs on time." }
      ],
      precautions: [
        "MUDRA loans are collateral-free — beware of fake SMS/calls demanding 'processing fees' before sanction.",
        "Always apply directly through a scheduled bank or official JanSamarth portal."
      ]
    },
    "sch-13": {
      eligibility: [
        "Resident Indian households owning a house with a suitable roof and an active domestic electricity connection.",
        "Should not have previously availed any central rooftop solar subsidy."
      ],
      documents: [
        "Latest electricity bill (domestic tariff)",
        "Aadhaar card & Cancelled cheque / Bank passbook",
        "Roof ownership / property tax receipt"
      ],
      steps: [
        { icon: "fa-bolt", label: "Register Portal", detail: "Register on pmsuryaghar.gov.in with your state, DISCOM, and consumer number." },
        { icon: "fa-file-pen", label: "Apply Rooftop", detail: "Submit rooftop solar capacity request and await DISCOM feasibility approval." },
        { icon: "fa-solar-panel", label: "Vendor Install", detail: "Choose a registered vendor from the portal to install the solar plant." },
        { icon: "fa-gauge", label: "Net Meter Check", detail: "Submit installation details and apply for DISCOM net-meter inspection." },
        { icon: "fa-indian-rupee-sign", label: "Receive Subsidy", detail: "After commissioning certificate, request subsidy directly to your bank account." }
      ],
      precautions: [
        "Only hire vendors officially listed on pmsuryaghar.gov.in to remain eligible for subsidy.",
        "Verify total system capacity (1kW–3kW+) and warranty terms in writing."
      ]
    },
    "sch-14": {
      eligibility: [
        "Traditional artisans and craftspeople aged 18+ working with hands and tools in 18 notified trades (carpenter, potter, tailor, blacksmith, goldsmith, mason, barber, etc.).",
        "Only one member per family is eligible; excludes government employees and recent PMEGP/MUDRA/SVANidhi borrowers."
      ],
      documents: [
        "Aadhaar card (linked to mobile)",
        "Ration card (family verification)",
        "Active bank passbook"
      ],
      steps: [
        { icon: "fa-hammer", label: "Verify Trade", detail: "Confirm your craft is among the 18 eligible trades on pmvishwakarma.gov.in." },
        { icon: "fa-fingerprint", label: "CSC Biometric", detail: "Register at your nearest CSC using Aadhaar biometric verification." },
        { icon: "fa-clipboard-check", label: "3-Stage Approval", detail: "Application is verified by Gram Panchayat/ULB, District Committee, and Screening Committee." },
        { icon: "fa-graduation-cap", label: "Skill & Toolkit", detail: "Complete 5–7 day basic training (with stipend) and receive ₹15,000 toolkit e-voucher." },
        { icon: "fa-indian-rupee-sign", label: "Subsidised Loan", detail: "Access collateral-free enterprise credit at 5% concessional interest." }
      ],
      precautions: [
        "Registration at CSC should use your own Aadhaar biometrics — never share OTPs with strangers.",
        "Verify toolkit e-vouchers only through official portal instructions."
      ]
    },
    "sch-15": {
      eligibility: [
        "Adult woman belonging to an economically weaker / BPL / SC-ST / PM-Awas / Antyodaya household without an existing LPG connection in the household."
      ],
      documents: [
        "Aadhaar card (applicant & adult family members)",
        "Ration card / Family composition proof",
        "Bank passbook"
      ],
      steps: [
        { icon: "fa-magnifying-glass", label: "Check Eligibility", detail: "Confirm eligibility criteria on pmuy.gov.in (Ujjwala 2.0)." },
        { icon: "fa-fire-flame-simple", label: "Pick Distributor", detail: "Apply online via pmuy.gov.in or visit your nearest Indane, HP, or BharatGas agency." },
        { icon: "fa-folder-open", label: "Submit KYC", detail: "Submit Aadhaar, bank account, and family/migrant declaration." },
        { icon: "fa-user-check", label: "De-duplication", detail: "Oil Marketing Company verifies no duplicate LPG connection exists." },
        { icon: "fa-box-open", label: "Receive Connection", detail: "Collect deposit-free cylinder, regulator, and hose safely." }
      ],
      precautions: [
        "Inspect cylinder seal and rubber hose safety before accepting delivery.",
        "Report overcharging above official distributor rates to the OMC helpline (1906)."
      ]
    },
    "sch-16": {
      eligibility: [
        "Urban street vendors engaged in vending in urban areas (with Certificate of Vending / Letter of Recommendation from ULB/Town Vending Committee)."
      ],
      documents: [
        "Certificate of Vending / ID card (or Letter of Recommendation from ULB)",
        "Aadhaar card & Voter ID",
        "Bank passbook (linked with UPI/QR for digital cashback)"
      ],
      steps: [
        { icon: "fa-store", label: "Verify Vendor ID", detail: "Confirm your name in the urban vendor survey or get ULB Letter of Recommendation." },
        { icon: "fa-laptop", label: "Apply Online/CSC", detail: "Apply on pmsvanidhi.mohua.gov.in or through a CSC / Municipal office." },
        { icon: "fa-building-columns", label: "Select Lender", detail: "Pick your preferred bank/MFI and verify mobile/Aadhaar via OTP." },
        { icon: "fa-indian-rupee-sign", label: "Receive Loan", detail: "Get working capital loan (₹10k → ₹20k → ₹50k on timely repayment)." },
        { icon: "fa-qrcode", label: "Use Digital QR", detail: "Accept UPI payments to earn monthly digital cashback incentives." }
      ],
      precautions: [
        "Repay monthly EMIs on time to unlock interest subsidy and higher loan tranches.",
        "Never pay commission to agents for SVANidhi applications."
      ]
    },
    "sch-17": {
      eligibility: [
        "SC, ST, or Women entrepreneurs aged 18+ setting up a greenfield (first-time) enterprise in manufacturing, services, trading, or agri-allied sectors.",
        "Applicant should not be a borrower in default with any bank/financial institution."
      ],
      documents: [
        "Aadhaar, PAN, and Caste certificate (for SC/ST)",
        "Detailed Project Report (DPR) & premises proof",
        "Bank statements & business registration"
      ],
      steps: [
        { icon: "fa-file-invoice", label: "Prepare DPR", detail: "Prepare your greenfield project report (loans ₹10 lakh to ₹1 crore)." },
        { icon: "fa-laptop", label: "Register Portal", detail: "Register on standupmitra.in or JanSamarth and request handholding if needed." },
        { icon: "fa-building-columns", label: "Submit to Bank", detail: "Apply through your chosen Scheduled Commercial Bank branch." },
        { icon: "fa-user-check", label: "Credit Appraisal", detail: "Bank reviews project viability and margin money (minimum 10%)." },
        { icon: "fa-handshake", label: "Sanction & Launch", detail: "Receive composite term + working capital loan with CGTMSE/NCGTC guarantee." }
      ],
      precautions: [
        "Ensure the enterprise is genuinely greenfield (first-time venture in that sector) with >51% SC/ST/Woman ownership.",
        "Use free handholding agencies listed on standupmitra.in rather than paid consultants."
      ]
    },
    "sch-18": {
      eligibility: [
        "Indian residents aged 18 to 50 years holding a participating savings bank or post office account.",
        "Valid consent for annual auto-debit of ₹436."
      ],
      documents: [
        "Savings bank / post office account number",
        "Aadhaar card & Nominee details"
      ],
      steps: [
        { icon: "fa-building-columns", label: "Visit Bank/App", detail: "Ask your bank branch or open netbanking/mobile app under Social Security." },
        { icon: "fa-file-pen", label: "Give Consent", detail: "Submit PMJJBY enrolment & ₹436 annual auto-debit consent form." },
        { icon: "fa-user-plus", label: "Add Nominee", detail: "Verify nominee name and relationship carefully." },
        { icon: "fa-calendar-check", label: "May Renewal", detail: "Keep balance ready before May 31 each year for automatic renewal." },
        { icon: "fa-shield-halved", label: "Active Cover", detail: "Download your ₹2 lakh life cover certificate from your bank/JanSuraksha." }
      ],
      precautions: [
        "Enrol through only ONE bank account (multiple PMJJBY policies do not pay double).",
        "Keep your nominee informed and maintain balance before May 31 renewal."
      ]
    },
    "sch-19": {
      eligibility: [
        "Indian residents aged 18 to 70 years holding a participating savings bank or post office account.",
        "Annual premium of just ₹20 via auto-debit."
      ],
      documents: [
        "Savings bank / post office account",
        "Aadhaar card & Nominee details"
      ],
      steps: [
        { icon: "fa-building-columns", label: "Open Bank/App", detail: "Select PMSBY under Government Schemes in your bank branch or app." },
        { icon: "fa-file-signature", label: "Approve ₹20 Debit", detail: "Sign/confirm consent for ₹20 annual premium auto-debit." },
        { icon: "fa-user-plus", label: "Set Nominee", detail: "Record nominee details accurately." },
        { icon: "fa-calendar-check", label: "Annual Renewal", detail: "Maintain ₹20+ balance before May 31 each year." },
        { icon: "fa-shield-heart", label: "₹2L Cover Active", detail: "Receive ₹2 lakh accidental death/full disability protection." }
      ],
      precautions: [
        "Keep only one PMSBY enrolment across all your bank accounts.",
        "In case of an accidental claim, submit police FIR/medical records promptly to the bank."
      ]
    },
    "sch-20": {
      eligibility: [
        "Unorganised workers aged 16 to 59 years (construction, gig/platform, domestic, agricultural, street vendors, migrant workers).",
        "Should NOT be an EPFO, ESIC member, or income tax payer."
      ],
      documents: [
        "Aadhaar card",
        "Aadhaar-linked active mobile number",
        "Bank account number & IFSC",
        "Occupation / skill details"
      ],
      steps: [
        { icon: "fa-laptop", label: "Open eshram.gov.in", detail: "Visit eshram.gov.in (Self Registration) or your nearest CSC." },
        { icon: "fa-mobile-screen", label: "Verify Mobile", detail: "Enter your Aadhaar-linked mobile number and verify OTP." },
        { icon: "fa-fingerprint", label: "Aadhaar e-KYC", detail: "Confirm personal details fetched from Aadhaar." },
        { icon: "fa-briefcase", label: "Add Work & Bank", detail: "Enter occupation code, address, nominee, and bank account details." },
        { icon: "fa-id-card", label: "Download UAN Card", detail: "Download your 12-digit e-Shram Universal Account Number (UAN) card." }
      ],
      precautions: [
        "Self-registration on eshram.gov.in is completely free.",
        "Update your mobile number, skill, or bank details anytime on eshram.gov.in if they change."
      ]
    }
  };

  const schemeDetailsEn = {
    "sch-1": {
      overview: "PM-KISAN provides direct income assistance from the Central Government to help eligible landholding farmer families meet agriculture and household input needs.",
      benefits: "Eligible farmer families receive ₹6,000 per year in three equal four-monthly installments of ₹2,000 each via Direct Benefit Transfer (DBT) into Aadhaar-seeded bank accounts.",
      whoCan: [
        "All cultivable landholding farmer families (husband, wife, and minor children) whose names appear in state/UT land records."
      ],
      whoCannot: [
        "Institutional landholders, current/former constitutional post holders, Ministers, MPs/MLAs, serving or retired government officers, income tax payers, and registered professionals (doctors, engineers, CAs, etc.)."
      ],
      conditions: [
        "Mandatory Aadhaar e-KYC completion.",
        "Active bank account must be seeded with Aadhaar (NPCI DBT enabled).",
        "Land seeding verification must be marked complete in state land records."
      ],
      importantDates: {
        startDate: "Open year-round (rolling registration)",
        lastDate: "No fixed closing date; complete e-KYC before each installment cut-off",
        extensionDate: "None announced (confirm seasonal e-KYC camps on pmkisan.gov.in)"
      }
    },
    "sch-2": {
      overview: "Pradhan Mantri Fasal Bima Yojana (PMFBY) offers comprehensive crop insurance protecting farmers against non-preventable natural risks from pre-sowing to post-harvest stages.",
      benefits: "Insurance compensation against yield loss, prevented sowing, or post-harvest damage with uniform low farmer premium caps: max 2% for Kharif, 1.5% for Rabi, and 5% for annual commercial/horticultural crops (balance subsidised by Government).",
      whoCan: [
        "All farmers including sharecroppers and tenant farmers growing notified crops in notified insurance areas."
      ],
      whoCannot: [
        "Farmers cultivating crops not notified by the State Government or applying after the seasonal cut-off date."
      ],
      conditions: [
        "Enrolment and premium payment must be completed before seasonal Kharif/Rabi cut-off dates.",
        "Localised crop loss must be reported within 72 hours via the portal, Crop Insurance app, or helpline 14447."
      ],
      importantDates: {
        startDate: "Seasonal (Kharif & Rabi cycles per state notification)",
        lastDate: "Before notified Kharif (typically July) / Rabi (typically December) cut-off",
        extensionDate: "Check state-wise extensions on pmfby.gov.in"
      }
    },
    "sch-3": {
      overview: "National Scholarship Portal (NSP) is a unified digital platform where students can discover, apply for, and track Central, State, and UGC/AICTE scholarship schemes.",
      benefits: "Pre-Matric, Post-Matric, and Merit-cum-Means financial assistance covering tuition fees and maintenance allowances credited directly to the student's bank account via DBT.",
      whoCan: [
        "Eligible Indian students from Class 1 to PhD studying in recognised schools/institutions with valid NSP One-Time Registration (OTR)."
      ],
      whoCannot: [
        "Students exceeding scheme-specific family income limits or simultaneously availing another central scholarship where restricted."
      ],
      conditions: [
        "Mandatory NSP OTR generation and face/biometric e-KYC.",
        "Minimum attendance and previous exam pass percentage as per the chosen scholarship.",
        "Timely verification by the student's school/college Nodal Officer."
      ],
      importantDates: {
        startDate: "Academic cycle opens mid-year on scholarships.gov.in",
        lastDate: "Varies by scholarship (check portal scheme calendar)",
        extensionDate: "Check NSP announcements for portal/institute verification extensions"
      }
    },
    "sch-4": {
      overview: "Skill India Digital Hub integrates national skilling, vocational training (PMKVY), digital courses, and apprenticeship programmes into one portal for youth employability.",
      benefits: "Access to free accredited online & classroom courses, NSQF-aligned industry skill certificates, training stipends where applicable, and placement/apprenticeship linkages.",
      whoCan: [
        "Indian youth, school/college dropouts, students, and job seekers aged 15–45+ seeking market-relevant skills."
      ],
      whoCannot: [
        "Candidates who do not meet age or minimum educational prerequisites specified by an individual job-role course."
      ],
      conditions: [
        "Aadhaar e-KYC verification for generating official Skill India certificates.",
        "Required attendance and passing score in the final skill assessment."
      ],
      importantDates: {
        startDate: "Open year-round (rolling course & batch enrolment)",
        lastDate: "Batch-specific (depends on chosen training partner/course)",
        extensionDate: "Not applicable for self-paced online modules"
      }
    },
    "sch-5": {
      overview: "National Social Assistance Programme (NSAP) provides central social security pensions to elderly, widowed, and severely disabled citizens from economically vulnerable households.",
      benefits: "Monthly pension support (central base share under IGNOAPS, IGNWPS, and IGNDPS plus applicable State Government top-up pension amounts) transferred directly via DBT.",
      whoCan: [
        "BPL household residents aged 60+ (Old Age), BPL widows aged 40–79 (Widow), or BPL persons aged 18–79 with 80%+ severe/multiple disability."
      ],
      whoCannot: [
        "Non-BPL households or applicants receiving conflicting duplicate social security pensions."
      ],
      conditions: [
        "Valid BPL/SECC/State poverty eligibility verification.",
        "Age proof or valid UDID/medical disability certificate (80%+ for IGNDPS).",
        "Periodic life verification where required by the state department."
      ],
      importantDates: {
        startDate: "Open year-round at Grama/Ward Sachivalayam & state welfare portals",
        lastDate: "No fixed last date (rolling scrutiny by local sanctioning authority)",
        extensionDate: "None announced"
      }
    },
    "sch-6": {
      overview: "Atal Pension Yojana (APY) is a Government-backed voluntary pension scheme designed to provide guaranteed retirement income to workers in the unorganised sector.",
      benefits: "Guaranteed fixed monthly pension of ₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000 after attaining age 60, with same pension continued to spouse and corpus return to nominee.",
      whoCan: [
        "Any Indian citizen aged 18 to 40 years holding an active savings bank or post office account."
      ],
      whoCannot: [
        "Citizens below 18 or above 40 years, and individuals who are or have been income tax payers (from 1 October 2022 onward)."
      ],
      conditions: [
        "Minimum 20 years of regular monthly, quarterly, or half-yearly contributions via auto-debit until age 60.",
        "Active mobile number and valid nominee registration."
      ],
      importantDates: {
        startDate: "Open year-round through participating banks and India Post",
        lastDate: "Enrol before turning 40 years of age",
        extensionDate: "None announced"
      }
    },
    "sch-7": {
      overview: "Pradhan Mantri Jan-Dhan Yojana (PMJDY) is the national financial inclusion mission ensuring every household has access to basic banking, savings, remittance, and debit cards.",
      benefits: "Zero-balance Basic Savings Bank Account with no minimum balance requirement, RuPay debit card, ₹2 lakh accident cover (on active card usage), and eligibility for up to ₹10,000 overdraft.",
      whoCan: [
        "Any Indian resident aged 10 years and above without a formal bank account (minors can open with a guardian)."
      ],
      whoCannot: [
        "Foreign nationals who do not satisfy Indian KYC residency norms or individuals trying to exceed basic BSBDA account limits."
      ],
      conditions: [
        "Valid Aadhaar/OVD KYC submission (or Small Account declaration pending KYC within 12 months).",
        "At least one financial/non-financial transaction within 90 days keeps RuPay accidental cover active."
      ],
      importantDates: {
        startDate: "Open year-round across all public, private, and RRB branches",
        lastDate: "No fixed closing date",
        extensionDate: "None announced"
      }
    },
    "sch-8": {
      overview: "Ayushman Bharat (PM-JAY) is the world's largest public health assurance scheme providing cashless secondary and tertiary hospitalisation cover to vulnerable families.",
      benefits: "Up to ₹5,00,000 health insurance cover per family per year for secondary and tertiary hospitalisation across empanelled public and private hospitals, covering pre- and post-hospitalisation expenses.",
      whoCan: [
        "Families identified under SECC-2011 / state health beneficiary databases, plus all senior citizens aged 70+ under Ayushman Vaya Vandana."
      ],
      whoCannot: [
        "Non-SECC families under age 70 who are outside state-notified beneficiary lists (cannot enrol arbitrarily without eligibility)."
      ],
      conditions: [
        "Name must verify in the NHA beneficiary database (beneficiary.nha.gov.in) or meet 70+ Aadhaar age verification.",
        "Cashless treatment applies strictly at empanelled network hospitals."
      ],
      importantDates: {
        startDate: "Open year-round for Ayushman Card e-KYC and download",
        lastDate: "No fixed closing date",
        extensionDate: "70+ Senior Citizen cover active continuously from 29/10/2024 onward"
      }
    },
    "sch-9": {
      overview: "Mission Shakti is the Government of India's integrated umbrella mission uniting women's safety, emergency assistance (Sambal) and economic/maternity empowerment (Samarthya).",
      benefits: "Free 24x7 emergency helpline (181), One Stop Centres for legal/medical/shelter support, Beti Bachao Beti Padhao, Working Women Hostels, and PMMVY maternity cash incentive (₹5,000–₹6,000 via DBT).",
      whoCan: [
        "All women and girls in India for Sambal safety/helpline services; eligible pregnant/lactating women for PMMVY maternity support."
      ],
      whoCannot: [
        "For PMMVY cash maternity benefits: women serving as regular Central/State Government employees or receiving paid maternity benefits under other laws."
      ],
      conditions: [
        "No prior documents needed for emergency 181/OSC aid.",
        "For PMMVY DBT: MCP card registration, institutional check-up/immunisation milestones, and Aadhaar-linked bank account in the woman's name."
      ],
      importantDates: {
        startDate: "Open year-round (helpline 181 available 24x7; PMMVY via Anganwadi/portal)",
        lastDate: "PMMVY registration within prescribed pregnancy/childbirth timeline",
        extensionDate: "Check state WCD guidelines for local Samarthya schemes"
      }
    },
    "sch-10": {
      overview: "Sukanya Samriddhi Yojana (SSY) is a flagship small-savings scheme helping families build a dedicated financial corpus for a girl child's higher education and marriage.",
      benefits: "High Government-declared quarterly interest rate (compounded annually), sovereign safety guarantee, EEE income tax exemption under Section 80C (up to ₹1.5 lakh/year), and 50% withdrawal at age 18 for education.",
      whoCan: [
        "Natural or legal parents/guardians of a girl child below 10 years of age who is an Indian resident."
      ],
      whoCannot: [
        "Non-Resident Indians (NRIs), parents opening an account after the girl child turns 10, or families with more than 2 girl child accounts (except twin/triplet birth)."
      ],
      conditions: [
        "Minimum annual deposit ₹250 and maximum ₹1,50,000 per financial year.",
        "Deposits required for 15 years; account matures 21 years from opening (or at marriage after age 18)."
      ],
      importantDates: {
        startDate: "Open year-round at India Post offices and authorised banks",
        lastDate: "Open before the girl child turns 10 years old; annual deposit due by March 31 each FY",
        extensionDate: "None announced"
      }
    },
    "sch-11": {
      overview: "Pradhan Mantri Awas Yojana (PMAY-Urban & PMAY-Gramin) aims to achieve Housing for All by providing central financial assistance to build or acquire all-weather pucca houses.",
      benefits: "Direct construction/enhancement subsidy (up to ₹1.20–₹1.50 lakh+ under PMAY-G/BLC) or interest subsidy support on affordable housing loans depending on income category and urban/rural guidelines.",
      whoCan: [
        "Houseless or kutcha-house EWS, LIG, or MIG families in notified urban/rural areas without an existing pucca house in India."
      ],
      whoCannot: [
        "Families already owning a pucca house anywhere in India or members who previously availed central/state housing assistance."
      ],
      conditions: [
        "Mandatory Aadhaar seeding of all adult family members.",
        "Stage-wise geo-tagged construction verification for Beneficiary-Led Construction."
      ],
      importantDates: {
        startDate: "PMAY-U 2.0 / Gramin surveys open per state/ULB cycle",
        lastDate: "Verify active municipality/panchayat window on pmaymis.gov.in",
        extensionDate: "Check Ministry notifications for PMAY-U 2.0 window dates"
      }
    },
    "sch-12": {
      overview: "Pradhan Mantri MUDRA Yojana (PMMY) provides institutional micro-credit support without collateral security to fund small non-farm income-generating enterprises.",
      benefits: "Collateral-free business loans across categories: Shishu (up to ₹50,000), Kishore (₹50,000 to ₹5 lakh), Tarun (₹5 lakh to ₹10 lakh), and Tarun Plus (up to ₹20 lakh for previous Tarun repayers).",
      whoCan: [
        "Indian citizens with viable non-farm small/micro business plans in manufacturing, trading, services, or allied agriculture."
      ],
      whoCannot: [
        "Large corporate entities or individuals with unresolved wilful loan defaults."
      ],
      conditions: [
        "Valid KYC, business existence/plan proof (such as Udyam Registration), and satisfactory banking/credit appraisal.",
        "No collateral security or third-party guarantor required by banks."
      ],
      importantDates: {
        startDate: "Open year-round via scheduled banks and JanSamarth portal",
        lastDate: "No fixed closing date",
        extensionDate: "None announced"
      }
    },
    "sch-13": {
      overview: "PM Surya Ghar: Muft Bijli Yojana enables residential households to install grid-connected rooftop solar systems with central capital subsidy to lower monthly power bills.",
      benefits: "Central Financial Assistance (CFA) subsidy up to ₹78,000 for 3 kW+ systems (₹30,000/kW up to 2 kW + ₹18,000 for 3rd kW) plus up to 300 units/month equivalent electricity savings and surplus export income.",
      whoCan: [
        "Resident Indian homeowners possessing a valid domestic residential electricity connection and suitable shadow-free roof."
      ],
      whoCannot: [
        "Commercial/industrial consumers, tenants without owner/DISCOM feasibility consent, or households that already claimed central rooftop solar subsidy."
      ],
      conditions: [
        "System must use DCR-compliant Made-in-India solar modules installed via an empanelled vendor on pmsuryaghar.gov.in.",
        "DISCOM technical feasibility and net-metering commissioning approval are mandatory."
      ],
      importantDates: {
        startDate: "Portal open continuously (recent intake window verified from 10/11/2026)",
        lastDate: "31/03/2027 (current target phase — confirm latest schedule on pmsuryaghar.gov.in)",
        extensionDate: "None announced"
      }
    },
    "sch-14": {
      overview: "PM Vishwakarma Yojana supports traditional artisans and craftspeople across 18 family-based trades through official recognition, skill upgrading, modern toolkits, and concessional credit.",
      benefits: "PM Vishwakarma ID & Certificate, ₹500/day training stipend, ₹15,000 toolkit e-voucher, and collateral-free credit up to ₹3 lakh (₹1 lakh + ₹2 lakh tranches) at a fixed 5% concessional interest rate.",
      whoCan: [
        "Traditional artisans/craftspeople aged 18+ actively engaged in one of the 18 notified unorganised trades."
      ],
      whoCannot: [
        "Government employees (or their family members), individuals who availed PMEGP/PM SVANidhi/MUDRA loans in the past 5 years (for credit tranche), and trades outside the 18 notified crafts."
      ],
      conditions: [
        "Strictly limited to ONE member per family (husband, wife, unmarried children).",
        "Three-stage verification via Gram Panchayat/ULB, District Committee, and State Screening Committee."
      ],
      importantDates: {
        startDate: "Open year-round through CSC biometric registration",
        lastDate: "No fixed closing date",
        extensionDate: "None announced"
      }
    },
    "sch-15": {
      overview: "Pradhan Mantri Ujjwala Yojana (Ujjwala 2.0) empowers women from economically disadvantaged households by providing deposit-free clean LPG cooking gas connections.",
      benefits: "Deposit-free LPG connection with ₹1,600+ assistance covering cylinder security deposit, pressure regulator, Suraksha hose, DGCC booklet, plus free first refill and stove benefits under Ujjwala 2.0.",
      whoCan: [
        "Adult women (18+) from BPL, SECC, AAY, SC/ST, PMAY-G, or Economically Weaker households without an existing LPG connection."
      ],
      whoCannot: [
        "Households already holding an active LPG connection from any Oil Marketing Company (Indane, HP, BharatGas)."
      ],
      conditions: [
        "Applicant must be an adult woman in the household.",
        "Aadhaar de-duplication check across family members must confirm no existing LPG connection."
      ],
      importantDates: {
        startDate: "Open year-round at pmuy.gov.in & LPG distributors",
        lastDate: "Subject to scheme target allocation on pmuy.gov.in",
        extensionDate: "Check distributor notice / pmuy.gov.in for additional connection releases"
      }
    },
    "sch-16": {
      overview: "PM SVANidhi (PM Street Vendor's AtmaNirbhar Nidhi) delivers accessible working-capital micro-loans and digital payment rewards to urban street vendors.",
      benefits: "Progressive collateral-free working capital loans (₹10,000 1st tranche → ₹20,000 2nd tranche → ₹50,000 3rd tranche), 7% annual interest subsidy, and up to ₹1,200/year cashback on digital UPI transactions.",
      whoCan: [
        "Street vendors vending in urban areas holding a Certificate of Vending (CoV), Town Vending Committee ID, or ULB Letter of Recommendation (LoR)."
      ],
      whoCannot: [
        "Rural-only vendors outside notified ULB jurisdiction or applicants lacking CoV / LoR verification."
      ],
      conditions: [
        "Timely repayment of earlier loan tranches is required to unlock ₹20k and ₹50k loans plus interest subsidy.",
        "Digital QR/UPI onboarding recommended for cashback incentives."
      ],
      importantDates: {
        startDate: "Active application intake via pmsvanidhi.mohua.gov.in & CSCs",
        lastDate: "Verify active phase end date with your Municipal/ULB office",
        extensionDate: "Extended lending phases announced periodically by MoHUA"
      }
    },
    "sch-17": {
      overview: "Stand-Up India promotes inclusive entrepreneurship by facilitating bank credit for greenfield (first-time) businesses started by SC, ST, and Women founders.",
      benefits: "Composite bank loans between ₹10 lakh and ₹1 crore (covering 75%–85% of project cost including term loan and working capital) backed by Credit Guarantee Fund for Stand-Up India (CGFSI).",
      whoCan: [
        "SC, ST, or Women entrepreneurs aged 18+ establishing a greenfield enterprise; in non-individual entities, 51%+ shareholding and control must rest with SC/ST/Woman promoters."
      ],
      whoCannot: [
        "Existing/expansion businesses (must be greenfield first-time venture) or applicants in default to any bank or financial institution."
      ],
      conditions: [
        "Minimum 10% borrower margin money contribution (plus convergence subsidy up to 15%).",
        "Repayment period up to 7 years with maximum 18-month moratorium."
      ],
      importantDates: {
        startDate: "Open year-round on standupmitra.in, JanSamarth & scheduled banks",
        lastDate: "Rolling institutional credit scheme",
        extensionDate: "Check standupmitra.in for updated scheme tenure notices"
      }
    },
    "sch-18": {
      overview: "Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY) is a government-backed renewable term life insurance scheme offering affordable family financial security.",
      benefits: "₹2,00,000 life insurance cover payable to the nominee upon the insured member's death due to any cause, at a fixed annual premium of ₹436.",
      whoCan: [
        "Indian residents aged 18 to 50 years (life cover continues up to age 55 if renewed continuously) with an active savings bank or post office account."
      ],
      whoCannot: [
        "Individuals over 50 years for fresh enrolment, or anyone trying to claim multiple PMJJBY policies across separate banks."
      ],
      conditions: [
        "30-day lien period applies on initial enrolment (accidental death exempt from lien).",
        "Written/digital consent for ₹436 annual auto-debit before May 31 each cover year (June 1–May 31)."
      ],
      importantDates: {
        startDate: "Cover year runs 01/06 to 31/05; fresh enrolment open year-round (pro-rata premium)",
        lastDate: "Annual auto-renewal balance deadline: before 31 May each year",
        extensionDate: "Late re-entry allowed with fresh health declaration & lien period"
      }
    },
    "sch-19": {
      overview: "Pradhan Mantri Suraksha Bima Yojana (PMSBY) provides ultra-low-cost accidental death and disability insurance protection to bank and post office account holders.",
      benefits: "₹2,00,000 payout for accidental death or total/irrecoverable disability (loss of both eyes/limbs), and ₹1,00,000 for partial permanent disability, for just ₹20/year.",
      whoCan: [
        "Indian residents aged 18 to 70 years holding an individual or joint savings bank or post office account."
      ],
      whoCannot: [
        "Persons under 18 or over 70 years of age, or holders attempting to hold duplicate active PMSBY policies in multiple accounts."
      ],
      conditions: [
        "Annual ₹20 auto-debit consent and accurate nominee registration.",
        "Sufficient savings balance before May 31 each year for uninterrupted cover."
      ],
      importantDates: {
        startDate: "Annual cover period: 01/06 to 31/05; join anytime at your bank/post office",
        lastDate: "Annual renewal auto-debit cut-off: 31 May each year",
        extensionDate: "None announced"
      }
    },
    "sch-20": {
      overview: "e-Shram is the Ministry of Labour & Employment's national centralised database and social security gateway for India's unorganised workforce.",
      benefits: "Free 12-digit Universal Account Number (UAN) card, ₹2 lakh accidental insurance linkage (via PMSBY alignment), and unified discovery/portability of central and state welfare & ration schemes.",
      whoCan: [
        "All unorganised sector workers aged 16 to 59 years including construction, gig/platform, agricultural, domestic, MGNREGA, and self-employed workers."
      ],
      whoCannot: [
        "Employees covered under EPFO or ESIC, and income tax payers."
      ],
      conditions: [
        "Valid Aadhaar card, Aadhaar-linked active mobile number (or biometric e-KYC at CSC), and active bank account with IFSC."
      ],
      importantDates: {
        startDate: "Open year-round on eshram.gov.in and CSCs",
        lastDate: "No fixed closing date",
        extensionDate: "None announced"
      }
    }
  };

  const serviceExtrasEn = {
    farmers: {
      fees: "Free on official PM-KISAN / Agriculture portals (nominal CSC service charge applies only if visiting a CSC).",
      processingTime: "Not uniformly published; verification timelines vary by state revenue/agriculture office."
    },
    students: {
      fees: "Free on National Scholarship Portal (NSP) and Academic Bank of Credits.",
      processingTime: "Not uniformly published; disbursement depends on institute verification & ministry sanction cycles."
    },
    women: {
      fees: "Free (181 Helpline, One Stop Centres, and government welfare portal applications carry no fee).",
      processingTime: "Emergency 181/OSC aid is immediate; welfare DBT processing times vary by state department."
    },
    senior: {
      fees: "Free on NSAP & Jeevan Pramaan (Face-Auth / bank desk); minimal operator fee at doorstep CSC if opted.",
      processingTime: "Digital Life Certificate updates rapidly; new pension sanction time varies by state/municipality."
    },
    identity: {
      fees: "Aadhaar enrolment is free; biometric/demographic update fee per UIDAI schedule (₹50–₹100 at Kendra) & free online document upload during active UIDAI windows; PAN fee applies per NSDL/UTIITSL tariff.",
      processingTime: "UIDAI states Aadhaar updates are typically processed within up to 30 days (subject to verification); e-PAN / PAN card timelines appear on the official acknowledgement."
    },
    voter: {
      fees: "Free on voters.eci.gov.in and Voter Helpline App.",
      processingTime: "Not fixed uniformly; depends on BLO field verification and electoral roll revision schedules."
    },
    passport: {
      fees: "Government passport fee applies per category (standard Fresh/Re-issue 36-page Normal ₹1,500; Tatkaal/60-page higher — check official Fee Calculator).",
      processingTime: "Published dispatch varies by Normal vs Tatkaal category and Police Verification completion; no single fixed day guarantee."
    },
    digilocker: {
      fees: "Free for citizens on digilocker.gov.in and UMANG.",
      processingTime: "Instant digital fetch once issuer department records match your Aadhaar/mobile."
    },
    health: {
      fees: "Free (ABHA ID creation and Ayushman Card verification are completely free).",
      processingTime: "ABHA number is generated immediately upon KYC; Ayushman card approval depends on NHA database verification."
    },
    transport: {
      fees: "Official state transport application & test fees apply per Parivahan Sarathi/Vahan schedule.",
      processingTime: "Varies by state RTO slot availability and driving test/RC approval."
    },
    ration: {
      fees: "Free or nominal state portal/CSC charge depending on state civil supplies rules.",
      processingTime: "Not uniformly published; depends on Fair Price Shop e-KYC and Mandal/Municipal civil supplies review."
    },
    jobs: {
      fees: "Registration on NCS, Skill India Digital, and e-Shram is free for job seekers and workers.",
      processingTime: "e-Shram UAN & NCS profile are issued immediately upon successful submission."
    },
    epfo: {
      fees: "Free (all EPFO member, KYC, UAN, and online claim services are completely free).",
      processingTime: "Not fixed uniformly across all claim forms; track claim status directly via the EPFO Member Passbook portal."
    },
    land: {
      fees: "Viewing Adangal/1B on Meebhoomi is free; certified digital copies through CSC/MeeSeva follow notified state user charges.",
      processingTime: "Online view is immediate; mutation or certified record changes depend on Tahsildar/MRO verification schedules."
    },
    birth: {
      fees: "Registration within 21 days is normally free/nominal per municipal/state CRS rules; delayed registrations incur notified statutory fees.",
      processingTime: "Varies by hospital/municipality Registrar approval; check status on dc.crsorgi.gov.in."
    },
    msme: {
      fees: "Udyam Registration on udyamregistration.gov.in is 100% free — beware of lookalike paid private sites.",
      processingTime: "Usually issued promptly after Aadhaar & PAN/GSTIN validation on the official portal."
    },
    utilities: {
      fees: "Free portal status check & Ujjwala new connection deposit-free subsidy for eligible households; standard cylinder refill prices apply.",
      processingTime: "Depends on Oil Marketing Company (OMC) de-duplication check and distributor inspection."
    },
    grievance: {
      fees: "CPGRAMS grievance filing is free; Central RTI online application fee is ₹10 (exempt for BPL citizens).",
      processingTime: "Under the RTI Act, PIO reply timeline is normally 30 days; CPGRAMS timelines depend on the concerned ministry/department."
    }
  };

  function getActiveLang() {
    return localStorage.getItem("pm-language") === "te" ? "te" : "en";
  }

  function buildFallbackGuide(item, kind) {
    const isScheme = kind === "scheme";
    const lang = getActiveLang();
    if (lang === "te") {
      return {
        title: item.title || "ప్రజా మార్గదర్శి",
        category: item.group || item.category || (isScheme ? "సంక్షేమ పథకం" : "ప్రజా సేవ"),
        url: item.url || "https://www.india.gov.in/",
        portalLabel: "అధికారిక ప్రభుత్వ పోర్టల్",
        eligibility: [
          item.desc || "లింక్ చేసిన పోర్టల్‌లో అధికారిక అర్హత ప్రమాణాలను పరిశీలించండి.",
          `${item.group || item.category || "మీ వర్గం"} కు సంబంధించిన నివాస, వయస్సు మరియు ఆదాయ పరిమితులను తనిఖీ చేయండి.`,
          "మీ యాక్టివ్ బ్యాంక్/గుర్తింపు రికార్డులు అధికారిక IDలతో సరిపోలుతున్నాయో నిర్ధారించుకోండి."
        ],
        documents: [
          "ఆధార్ కార్డు లేదా ప్రభుత్వ జారీ ఫోటో ID",
          "చిరునామా & ఆదాయ/కుల రుజువు (అవసరమైన చోట)",
          "బ్యాంక్ పాస్‌బుక్ (DBT బదిలీ కోసం)",
          "OTP అలర్ట్‌ల కోసం యాక్టివ్ మొబైల్ నంబర్"
        ],
        steps: [
          { icon: "fa-list-check", label: "నియమాల తనిఖీ", detail: "మీకు అర్హత ఉందో లేదో నిర్ధారించుకోవడానికి పోర్టల్‌లోని అధికారిక మార్గదర్శకాలను చదవండి." },
          { icon: "fa-folder-open", label: "పత్రాల తయారీ", detail: "మీ పేరు/పుట్టిన తేదీ సరిపోయే అసలు పత్రాలు మరియు స్పష్టమైన PDF లను సిద్ధం చేయండి." },
          { icon: "fa-laptop", label: "అధికారిక దరఖాస్తు", detail: "లింక్ చేసిన .gov.in/.nic.in పోర్టల్ లేదా అధికారిక కేంద్రంలో దరఖాస్తు సమర్పించండి." },
          { icon: "fa-user-check", label: "ధృవీకరణ", detail: "OTP/బయోమెట్రిక్ e-KYC లేదా స్థానిక శాఖ ధృవీకరణను పూర్తి చేయండి." },
          { icon: "fa-circle-check", label: "ట్రాక్ & పొందండి", detail: "మీ రిఫరెన్స్ నంబర్‌ను భద్రపరచి ఆమోదం/డెలివరీ స్థితిని ట్రాక్ చేయండి." }
        ],
        precautions: [...(window.PM_COMMON_PRECAUTIONS_TE || commonPrecautions)]
      };
    }
    return {
      title: item.title || "Public Guide",
      category: item.group || item.category || (isScheme ? "Welfare Scheme" : "Public Service"),
      url: item.url || "https://www.india.gov.in/",
      portalLabel: "Official Government Portal",
      eligibility: [
        item.desc || "Review official criteria on the linked portal.",
        `Check residency, age, and income thresholds specific to ${item.group || item.category || "your category"}.`,
        "Confirm active bank/identity records match your official IDs."
      ],
      documents: [
        "Aadhaar card or Government-issued Photo ID",
        "Address & Income/Category proof (where required)",
        "Bank passbook (for Direct Benefit Transfer)",
        "Active mobile number for OTP alerts"
      ],
      steps: [
        { icon: "fa-list-check", label: "Check Criteria", detail: "Read the official guidelines on the portal to confirm you qualify." },
        { icon: "fa-folder-open", label: "Prepare Docs", detail: "Gather clear originals and scanned PDFs matching your name/DOB." },
        { icon: "fa-laptop", label: "Apply Official", detail: "Submit your application on the linked .gov.in/.nic.in portal or authorised centre." },
        { icon: "fa-user-check", label: "Verification", detail: "Complete OTP/biometric e-KYC or local departmental verification." },
        { icon: "fa-circle-check", label: "Track & Avail", detail: "Save your reference number and track approval/delivery status." }
      ],
      precautions: [...commonPrecautions]
    };
  }

  function t(key, fallback) {
    const lang = localStorage.getItem("pm-language") || "en";
    const pack = (window.PM_TRANSLATIONS && window.PM_TRANSLATIONS[lang]) || {};
    return pack[key] !== undefined ? pack[key] : fallback;
  }

  function formatDDMMYYYY(iso) {
    if (!iso) return "—";
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso).trim());
    if (m) return `${m[3]}/${m[2]}/${m[1]}`;
    return String(iso);
  }

  function findNotifDatesForUrl(url) {
    if (!url || typeof PMNotifications === "undefined" || !PMNotifications.getPublished) return null;
    try {
      const host = new URL(url).hostname.replace(/^www\./, "");
      const matches = PMNotifications.getPublished().filter(n => {
        if (!n.url) return false;
        try {
          return new URL(n.url).hostname.replace(/^www\./, "") === host;
        } catch {
          return false;
        }
      });
      if (!matches.length) return null;
      const start = matches.find(n => n.startDate)?.startDate;
      const last = matches.find(n => n.lastDate)?.lastDate;
      const ext = matches.find(n => n.category === "extended_deadline" && n.lastDate)?.lastDate;
      const ver = matches.find(n => n.lastVerified)?.lastVerified;
      const matchedApp = matches.find(n => n.applicationStatus || n.lastDate || n.startDate);
      const appStInfo = (matchedApp && PMNotifications.getApplicationStatusInfo)
        ? PMNotifications.getApplicationStatusInfo(matchedApp)
        : null;
      return {
        startDate: start ? formatDDMMYYYY(start) : "",
        lastDate: last ? formatDDMMYYYY(last) : "",
        extensionDate: ext ? formatDDMMYYYY(ext) : "",
        applicationStatus: appStInfo ? appStInfo.key : "",
        lastVerified: ver || ""
      };
    } catch {
      return null;
    }
  }

  function ensureModalMounted() {
    if (document.getElementById("processGuideModal")) return;
    const html = `
      <div class="modal fade" id="processGuideModal" tabindex="-1" aria-labelledby="pgmTitle" aria-hidden="true">
        <div class="modal-dialog modal-dialog-scrollable guide-modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <div>
                <span class="tag" id="pgmBadge">GUIDE</span>
                <h5 class="modal-title mt-1 fw-bold" id="pgmTitle" style="color:var(--green);">Service &amp; Scheme Guide</h5>
              </div>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body p-3 p-md-4">
              <div class="row g-3 mb-3">
                <div class="col-md-6">
                  <div class="guide-box">
                    <div class="guide-section-title"><i class="fa-solid fa-circle-info"></i><span id="pgmOverviewHeading">1. Scheme Overview</span></div>
                    <p class="small mb-0" id="pgmOverview"></p>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="guide-box">
                    <div class="guide-section-title"><i class="fa-solid fa-gift"></i><span id="pgmBenefitsHeading">2. Benefits</span></div>
                    <p class="small mb-0" id="pgmBenefits"></p>
                  </div>
                </div>
              </div>

              <div class="row g-3 mb-3">
                <div class="col-md-6">
                  <div class="guide-box">
                    <div class="guide-section-title"><i class="fa-solid fa-user-check"></i><span id="pgmEligHeading">3. Eligibility Criteria</span></div>
                    <div id="pgmEligibilityWrap"></div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="guide-box">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                      <div class="guide-section-title mb-0"><i class="fa-solid fa-folder-open"></i><span id="pgmDocsHeading">4. Required Documents</span></div>
                      <span class="small fw-semibold text-muted" id="pgmDocProgress">0 / 0 ready</span>
                    </div>
                    <div class="checklist mb-0" id="pgmDocs"></div>
                  </div>
                </div>
              </div>

              <div class="mb-3">
                <div class="guide-box">
                  <div class="guide-section-title"><i class="fa-solid fa-diagram-project"></i><span id="pgmStepsHeading">5. Application Process</span></div>
                  <div class="visual-flow-wrap mb-3">
                    <div class="small fw-semibold text-muted mb-2" id="pgmFlowHeading">Visual Process Flow (Click any step)</div>
                    <div class="visual-flow" id="pgmVisualFlow"></div>
                    <div class="flow-active-detail" id="pgmFlowDetail"></div>
                  </div>
                  <ol class="step-timeline" id="pgmSteps"></ol>
                </div>
              </div>

              <div class="row g-3 mb-3">
                <div class="col-md-7" id="pgmDatesCol">
                  <div class="guide-box">
                    <div class="guide-section-title"><i class="fa-solid fa-calendar-days"></i><span id="pgmDatesHeading">6. Important Dates</span></div>
                    <ul class="dates-list" id="pgmDatesList"></ul>
                  </div>
                </div>
                <div class="col-md-5" id="pgmOfficialCol">
                  <div class="guide-box d-flex flex-column justify-content-between">
                    <div>
                      <div class="guide-section-title"><i class="fa-solid fa-landmark"></i><span id="pgmOfficialHeading">7. Official Information</span></div>
                      <a id="pgmOfficialLink" href="#" target="_blank" rel="noopener noreferrer" class="official-portal-link mb-2">
                        <span id="pgmVisitPortalText">Visit Official Government Portal</span>
                        <i class="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      <div class="small text-muted" id="pgmLastVerified">Last verified: —</div>
                    </div>
                    <div class="small text-muted mt-2 pt-2 border-top" id="pgmTemplateNote"></div>
                  </div>
                </div>
              </div>

              <div class="precaution-box">
                <div class="fw-bold"><i class="fa-solid fa-shield-halved me-2"></i><span id="pgmPrecHeading">Important Safety Precautions</span></div>
                <ul id="pgmPrecautions"></ul>
              </div>
            </div>
            <div class="modal-footer justify-content-between flex-wrap gap-2">
              <span class="small text-muted"><i class="fa-solid fa-circle-info me-1"></i><span id="pgmFooterNote">Always confirm latest rules on the official portal.</span></span>
              <div class="d-flex gap-2">
                <button type="button" class="btn btn-outline-secondary btn-sm" id="pgmCloseBtn" data-bs-dismiss="modal">Close</button>
                <a id="pgmPortalBtn" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-green btn-sm">
                  Proceed to Official Portal <i class="fa-solid fa-arrow-up-right-from-square ms-1"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", html);
  }

  function openGuide(guide) {
    ensureModalMounted();
    const modalEl = document.getElementById("processGuideModal");
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    const lang = getActiveLang();
    const te = lang === "te";
    const isScheme = Boolean(guide.isScheme);

    document.getElementById("pgmOverviewHeading").textContent = isScheme
      ? t("pgmOverviewTitle", "1. Scheme Overview")
      : t("pgmSvcOverviewTitle", "1. Service Overview");
    document.getElementById("pgmBenefitsHeading").textContent = isScheme
      ? t("pgmBenefitsTitle", "2. Benefits")
      : t("pgmFeesTitle", "2. Fees & Processing Time");
    document.getElementById("pgmEligHeading").textContent = isScheme
      ? t("pgmEligTitle", "3. Eligibility Criteria")
      : t("pgmWhoCanUseTitle", "3. Who Can Use It");
    document.getElementById("pgmDocsHeading").textContent = t("pgmDocsTitle", "4. Required Documents");
    document.getElementById("pgmStepsHeading").textContent = t("pgmStepsTitle", "5. Application Process");
    document.getElementById("pgmFlowHeading").textContent = t("pgmFlowTitle", "Visual Process Flow (Click any step)");
    document.getElementById("pgmDatesHeading").textContent = t("pgmDatesTitle", "6. Important Dates");
    document.getElementById("pgmOfficialHeading").textContent = isScheme
      ? t("pgmOfficialTitle", "7. Official Information")
      : t("pgmSvcOfficialTitle", "6. Official Information");
    document.getElementById("pgmVisitPortalText").textContent = t("pgmVisitPortalLbl", "Official Source: Visit Government Portal");
    document.getElementById("pgmTemplateNote").textContent = t("pgmTemplateNote", "The details above summarise general public guidance. Always verify current rules, dates, and limits on the official portal.");
    document.getElementById("pgmPrecHeading").textContent = t("pgmPrecTitle", "Important Safety Precautions");
    document.getElementById("pgmFooterNote").textContent = t("pgmFooterNote", "Always confirm latest rules on the official portal.");
    document.getElementById("pgmCloseBtn").textContent = t("btnClose", "Close");

    document.getElementById("pgmBadge").textContent = String(guide.category || "GUIDE").toUpperCase();
    document.getElementById("pgmTitle").textContent = guide.title;

    // 1. Overview & 2. Benefits (Schemes) or Fees & Processing Time (Services)
    document.getElementById("pgmOverview").textContent = guide.overview || guide.desc || (
      te ? "ఈ పథకం/సేవ వివరాలు మరియు అర్హత నిబంధనలను అధికారిక పోర్టల్‌లో పరిశీలించండి." : "Review purpose, eligibility, and application details for this public service or scheme on the official portal."
    );
    const secondBox = document.getElementById("pgmBenefits");
    if (isScheme) {
      secondBox.innerHTML = esc(guide.benefits || (
        te ? "అర్హులైన పౌరులకు అధికారిక ప్రభుత్వ పోర్టల్ ద్వారా పారదర్శక ప్రయోజనాలు అందుబాటులో ఉంటాయి." : "Transparent public assistance or welfare benefits subject to current government scheme guidelines."
      ));
    } else {
      const feeText = guide.fees || (te ? "రాష్ట్ర/సేవ నిబంధనల ప్రకారం మారుతుంది — అధికారిక పోర్టల్‌లో చూడండి." : "Varies by state/service — confirm on the official portal.");
      const timeText = guide.processingTime || (te ? "అధికారికంగా ఒకే సమయం ప్రకటించబడలేదు; పోర్టల్ ట్రాకర్‌లో చూడండి." : "Not uniformly published; verify current turnaround on official portal.");
      secondBox.innerHTML = `
        <ul class="dates-list mb-0">
          <li class="d-block px-0"><strong>${esc(t("pgmFeeLbl", "Fees"))}:</strong> <span class="text-muted">${esc(feeText)}</span></li>
          <li class="d-block px-0"><strong>${esc(t("pgmProcTimeLbl", "Processing time"))}:</strong> <span class="text-muted">${esc(timeText)}</span></li>
        </ul>
      `;
    }

    // 3. Eligibility Criteria (Who can apply / Who cannot apply / Conditions)
    const eligWrap = document.getElementById("pgmEligibilityWrap");
    const whoCan = Array.isArray(guide.whoCan) && guide.whoCan.length ? guide.whoCan : (guide.eligibility || []);
    const whoCannot = Array.isArray(guide.whoCannot) ? guide.whoCannot : [];
    const conditions = Array.isArray(guide.conditions) ? guide.conditions : [];
    const renderItems = (items, iconCls) => items.map(item => `<li><i class="fa-solid ${iconCls}"></i><span>${esc(item)}</span></li>`).join("");

    let eligHtml = "";
    if (whoCan.length) {
      eligHtml += `<div class="guide-elig-subhead">${esc(t("pgmWhoCanLbl", "Who can apply?"))}</div><ul class="eligibility-list">${renderItems(whoCan, "fa-circle-check")}</ul>`;
    }
    if (whoCannot.length) {
      eligHtml += `<div class="guide-elig-subhead exclude">${esc(t("pgmWhoCannotLbl", "Who cannot apply?"))}</div><ul class="eligibility-list">${renderItems(whoCannot, "fa-circle-xmark text-warning")}</ul>`;
    }
    if (conditions.length) {
      eligHtml += `<div class="guide-elig-subhead">${esc(t("pgmConditionsLbl", "What conditions must be met?"))}</div><ul class="eligibility-list">${renderItems(conditions, "fa-clipboard-check")}</ul>`;
    }
    eligWrap.innerHTML = eligHtml || `<p class="small text-muted mb-0">${te ? "అధికారిక పోర్టల్‌లో అర్హత నిబంధనలను పరిశీలించండి." : "Check current eligibility criteria on the official portal."}</p>`;

    // 5. Visual Flow + Step-by-Step
    const flowEl = document.getElementById("pgmVisualFlow");
    const detailEl = document.getElementById("pgmFlowDetail");
    const steps = guide.steps || [];
    const stepWord = t("pgmStepWord", "Step");

    function setActiveStep(idx) {
      flowEl.querySelectorAll(".flow-node").forEach((n, i) => n.classList.toggle("active", i === idx));
      const s = steps[idx];
      if (s) {
        detailEl.innerHTML = `<strong>${esc(stepWord)} ${idx + 1}: ${esc(s.label)}</strong> — ${esc(s.detail)}`;
      }
    }

    flowEl.innerHTML = steps.map((s, i) => `
      <div class="flow-node ${i === 0 ? "active" : ""}" data-step-idx="${i}" role="button" tabindex="0">
        <span class="flow-badge"><i class="fa-solid ${esc(s.icon || "fa-circle-check")}"></i></span>
        <span class="flow-step-num">${esc(stepWord)} ${i + 1}</span>
        <span class="flow-step-title">${esc(s.label)}</span>
      </div>
    `).join("");

    flowEl.querySelectorAll(".flow-node").forEach(node => {
      const idx = Number(node.dataset.stepIdx);
      node.addEventListener("click", () => setActiveStep(idx));
      node.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setActiveStep(idx);
        }
      });
    });
    setActiveStep(0);

    // 4. Required Documents checklist
    const docsEl = document.getElementById("pgmDocs");
    const docProgEl = document.getElementById("pgmDocProgress");
    const docs = guide.documents || [];
    const readyWord = t("pgmReadySuffix", "ready");
    docsEl.innerHTML = docs.map(d => `<label><input type="checkbox"> <span>${esc(d)}</span></label>`).join("");
    const docInputs = docsEl.querySelectorAll("input");
    const updateDocProgress = () => {
      const ready = [...docInputs].filter(i => i.checked).length;
      docProgEl.textContent = `${ready} / ${docs.length} ${readyWord}`;
    };
    docInputs.forEach(inp => inp.addEventListener("change", updateDocProgress));
    updateDocProgress();

    document.getElementById("pgmSteps").innerHTML = steps.map((s, i) => `
      <li>
        <span class="step-num-pill">${i + 1}</span>
        <div><strong>${esc(s.label)}:</strong> ${esc(s.detail)}</div>
      </li>
    `).join("");

    // 6. Important Dates (Schemes) & 7. Official Information (Both Schemes & Services)
    const notifDates = findNotifDatesForUrl(guide.url);
    const datesCol = document.getElementById("pgmDatesCol");
    const officialCol = document.getElementById("pgmOfficialCol");

    if (isScheme) {
      datesCol.classList.remove("d-none");
      officialCol.className = "col-md-5";
      const dates = guide.importantDates || {};
      const startText = notifDates?.startDate || dates.startDate || (te ? "సంవత్సరమంతా / పోర్టల్ షెడ్యూల్ చూడండి" : "Open year-round / Check official portal cycle");
      const lastText = notifDates?.lastDate || dates.lastDate || (te ? "అధికారిక పోర్టల్‌లో చివరి తేదీ తనిఖీ చేయండి" : "Check current deadline on official portal");
      const extText = notifDates?.extensionDate || dates.extensionDate || (te ? "ప్రకటించబడలేదు" : "None announced");

      let appStatusKey = notifDates?.applicationStatus || dates.applicationStatus || "Ongoing (no fixed deadline)";
      const stInfo = (typeof PMNotifications !== "undefined" && PMNotifications.getApplicationStatusInfo)
        ? PMNotifications.getApplicationStatusInfo(appStatusKey)
        : { key: appStatusKey, en: appStatusKey, te: appStatusKey, badgeClass: "app-st-ongoing" };

      document.getElementById("pgmDatesList").innerHTML = `
        <li><strong>${esc(t("pgmStartDateLbl", "Application starts"))}:</strong> <span class="text-end">${esc(startText)}</span></li>
        <li><strong>${esc(t("pgmLastDateLbl", "Last date"))}:</strong> <span class="text-end">${esc(lastText)}</span></li>
        <li><strong>${esc(t("pgmExtDateLbl", "Extension date (if announced)"))}:</strong> <span class="text-end">${esc(extText)}</span></li>
        <li><strong>${esc(t("pgmAppStatusLbl", "Application status"))}:</strong> <span class="app-status-pill ${esc(stInfo.badgeClass)}">${esc(te ? stInfo.te : stInfo.en)}</span></li>
      `;
    } else {
      datesCol.classList.add("d-none");
      officialCol.className = "col-12";
    }

    const targetUrl = guide.url || "https://www.india.gov.in/";
    const officialLink = document.getElementById("pgmOfficialLink");
    officialLink.href = targetUrl;
    const verifiedIso = notifDates?.lastVerified || guide.verifiedAt || "2026-11-26";
    document.getElementById("pgmLastVerified").textContent = `${t("pgmLastVerifiedLbl", "Last Verified")}: ${formatDDMMYYYY(verifiedIso)}`;

    const basePrec = (lang === "te" && window.PM_COMMON_PRECAUTIONS_TE) ? window.PM_COMMON_PRECAUTIONS_TE : commonPrecautions;
    const allPrecautions = [...(guide.precautions || []), ...basePrec];
    document.getElementById("pgmPrecautions").innerHTML = allPrecautions
      .map(p => `<li>${esc(p)}</li>`)
      .join("");

    const portalBtn = document.getElementById("pgmPortalBtn");
    portalBtn.href = targetUrl;
    portalBtn.innerHTML = `${esc(t("pgmProceedPrefix", "Open"))} ${esc(guide.portalLabel || (lang === "te" ? "అధికారిక పోర్టల్" : "Official Portal"))} <i class="fa-solid fa-arrow-up-right-from-square ms-1"></i>`;

    modal.show();
  }

  let activeModalContext = null;

  function mergeLocalizedSteps(enSteps, teSteps) {
    if (!Array.isArray(teSteps) || !teSteps.length) return enSteps;
    return enSteps.map((st, idx) => ({
      ...st,
      label: teSteps[idx]?.label || st.label,
      detail: teSteps[idx]?.detail || st.detail
    }));
  }

  function openServiceGuide(key, fallbackItem) {
    activeModalContext = { type: "service", key, fallbackItem };
    const enGuide = serviceGuides[key];
    if (!enGuide) {
      const fb = buildFallbackGuide(fallbackItem || { title: key }, "service");
      fb.isScheme = false;
      fb.overview = fallbackItem?.desc || "";
      fb.verifiedAt = fallbackItem?.updatedAt || "";
      openGuide(fb);
      return;
    }
    const lang = getActiveLang();
    const teGuide = lang === "te" && window.PM_SERVICE_GUIDES_TE && window.PM_SERVICE_GUIDES_TE[key];
    const guide = teGuide
      ? {
          ...enGuide,
          ...teGuide,
          steps: mergeLocalizedSteps(enGuide.steps, teGuide.steps)
        }
      : enGuide;
    const enExtraS = serviceExtrasEn[key] || {};
    const teExtraS = (lang === "te" && window.PM_SERVICE_EXTRAS_TE && window.PM_SERVICE_EXTRAS_TE[key]) || {};
    openGuide({
      ...guide,
      ...enExtraS,
      ...teExtraS,
      isScheme: false,
      overview: fallbackItem?.desc || guide.eligibility?.[0] || "",
      verifiedAt: fallbackItem?.updatedAt || "2026-11-26"
    });
  }

  function openSchemeGuide(schemeObj) {
    if (!schemeObj) return;
    activeModalContext = { type: "scheme", schemeObj };
    const lang = getActiveLang();
    const locScheme = (lang === "te" && window.PM_SCHEME_TE && window.PM_SCHEME_TE[schemeObj.id])
      ? { ...schemeObj, ...window.PM_SCHEME_TE[schemeObj.id] }
      : schemeObj;
    const enExtra = schemeGuides[schemeObj.id];
    const enDetail = schemeDetailsEn[schemeObj.id];
    const teDetail = lang === "te" && window.PM_SCHEME_DETAILS_TE && window.PM_SCHEME_DETAILS_TE[schemeObj.id];

    if (!enExtra) {
      const fb = buildFallbackGuide(locScheme, "scheme");
      fb.isScheme = true;
      fb.overview = locScheme.desc;
      fb.verifiedAt = locScheme.verifiedAt || "";
      openGuide(fb);
      return;
    }
    const teExtra = lang === "te" && window.PM_SCHEME_GUIDES_TE && window.PM_SCHEME_GUIDES_TE[schemeObj.id];
    const mergedExtra = teExtra
      ? {
          ...enExtra,
          ...teExtra,
          steps: mergeLocalizedSteps(enExtra.steps, teExtra.steps)
        }
      : enExtra;
    const mergedDetail = teDetail
      ? { ...(enDetail || {}), ...teDetail }
      : (enDetail || {});

    const portalSuffix = lang === "te" ? " పోర్టల్" : " Portal";
    openGuide({
      isScheme: true,
      title: locScheme.title,
      category: locScheme.group,
      url: locScheme.url,
      verifiedAt: schemeObj.verifiedAt || "",
      portalLabel: locScheme.title + portalSuffix,
      ...mergedExtra,
      ...mergedDetail,
      overview: mergedDetail.overview || locScheme.desc
    });
  }

  window.addEventListener("pm-lang-change", () => {
    const modalEl = document.getElementById("processGuideModal");
    if (!modalEl || !modalEl.classList.contains("show") || !activeModalContext) return;
    if (activeModalContext.type === "service") {
      openServiceGuide(activeModalContext.key, activeModalContext.fallbackItem);
    } else if (activeModalContext.type === "scheme") {
      openSchemeGuide(activeModalContext.schemeObj);
    }
  });

  window.PMProcessGuide = {
    serviceGuides,
    schemeGuides,
    openServiceGuide,
    openSchemeGuide
  };
})();
