/* ==========================================================================
   MPOnline — Citizen e-Governance Portal (G2C Engine & Shared Store)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    apps: "mponline_v2_applications",
    grievances: "mponline_v2_grievances",
    logs: "mponline_v2_audit_logs"
  };

  const DISTRICTS = ["Chhindwara", "Bhopal", "Indore", "Jabalpur", "Gwalior", "Ujjain", "Sagar"];

  const SERVICES = [
    {
      id: "domicile",
      code: "MP-ED-01",
      fee: 40,
      sla: 7,
      nameEn: "Domicile Certificate",
      nameHi: "मूल निवासी प्रमाण पत्र",
      descEn: "Official proof of permanent residence in Madhya Pradesh for education, scholarships, and state recruitment.",
      descHi: "शिक्षा, छात्रवृत्ति और राज्य भर्ती के लिए मध्य प्रदेश में स्थायी निवास का आधिकारिक प्रमाण।",
      docsEn: "Aadhaar Card, Samagra Family ID, Address Proof",
      docsHi: "आधार कार्ड, समग्र परिवार आईडी, पता प्रमाण",
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3 10.5L12 3L21 10.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>'
    },
    {
      id: "income",
      code: "MP-ED-02",
      fee: 40,
      sla: 7,
      nameEn: "Income Certificate",
      nameHi: "आय प्रमाण पत्र",
      descEn: "Annual family income certification issued by Tehsildar for fee waivers, welfare schemes, and scholarships.",
      descHi: "शुल्क छूट, कल्याणकारी योजनाओं और छात्रवृत्ति हेतु तहसीलदार द्वारा जारी वार्षिक आय प्रमाण।",
      docsEn: "Aadhaar Card, Self-Declaration, Salary / Revenue Slip",
      docsHi: "आधार कार्ड, स्व-घोषणा पत्र, आय विवरण",
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M6 4h11M6 9h11M6 4c4 0 6 2 6 5s-2 5-6 5h1l7 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    },
    {
      id: "caste",
      code: "MP-ED-03",
      fee: 40,
      sla: 15,
      nameEn: "Caste Certificate",
      nameHi: "जाति प्रमाण पत्र",
      descEn: "Digital caste verification certificate (SC/ST/OBC) linked with revenue records and Samagra portal.",
      descHi: "राजस्व अभिलेख और समग्र पोर्टल से लिंक डिजिटल जाति प्रमाण पत्र (SC/ST/OBC)।",
      docsEn: "Aadhaar Card, 10th Marksheet, Genealogy Report",
      docsHi: "आधार कार्ड, 10वीं अंकसूची, वंशावली रिपोर्ट",
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2L4 5v6c0 5.25 3.4 10.05 8 11.5 4.6-1.45 8-6.25 8-11.5V5l-8-3Z" stroke="currentColor" stroke-width="2"/><path d="M9 12h6M12 9v6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
    },
    {
      id: "birth_death",
      code: "MP-ED-04",
      fee: 30,
      sla: 5,
      nameEn: "Birth / Death Certificate",
      nameHi: "जन्म / मृत्यु प्रमाण पत्र",
      descEn: "Municipal and Gram Panchayat civil registration extract for birth or death records with QR verification.",
      descHi: "क्यूआर सत्यापन के साथ नगर निगम एवं ग्राम पंचायत जन्म या मृत्यु पंजीकरण प्रमाण पत्र।",
      docsEn: "Aadhaar Card, Hospital Slip, Address Proof",
      docsHi: "आधार कार्ड, अस्पताल पर्ची, पता प्रमाण",
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="4" y="3" width="16" height="18" rx="2" stroke="currentColor" stroke-width="2"/><path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
    },
    {
      id: "samagra",
      code: "MP-SM-05",
      fee: 20,
      sla: 3,
      nameEn: "Samagra ID Family Update",
      nameHi: "समग्र आईडी सुधार",
      descEn: "Member addition, e-KYC linkage, name/DOB correction, and family profile update on MP Samagra database.",
      descHi: "मध्य प्रदेश समग्र डेटाबेस में सदस्य जोड़ना, ई-केवाईसी लिंकिंग और नाम/जन्मतिथि सुधार।",
      docsEn: "Aadhaar Card, Samagra Family ID, 10th Marksheet",
      docsHi: "आधार कार्ड, समग्र परिवार आईडी, 10वीं अंकसूची",
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3.5" stroke="currentColor" stroke-width="2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="17" cy="9" r="2.5" stroke="currentColor" stroke-width="2"/><path d="M16 14.2c2.8.4 5 2.7 5 5.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
    },
    {
      id: "ews",
      code: "MP-ED-06",
      fee: 40,
      sla: 10,
      nameEn: "EWS Certificate",
      nameHi: "आर्थिक रूप से कमजोर वर्ग (EWS) प्रमाण पत्र",
      descEn: "Income and Asset Certificate for Economically Weaker Sections (EWS) for central and state reservations.",
      descHi: "केंद्रीय एवं राज्य आरक्षण हेतु आर्थिक रूप से कमजोर वर्ग (EWS) आय एवं संपत्ति प्रमाण पत्र।",
      docsEn: "Aadhaar Card, Samagra Family ID, Asset Declaration",
      docsHi: "आधार कार्ड, समग्र परिवार आईडी, संपत्ति स्व-घोषणा",
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 19h16M5 15l4-4 4 3 6-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    }
  ];

  const SAMAGRA_VAULT_PROFILES = {
    "104829104": {
      samagraId: "104829104",
      familyId: "34981022",
      name: "Aarav Deshmukh",
      guardianName: "Prakash Deshmukh",
      district: "Chhindwara",
      mobile: "9826541098",
      aadhaar: "451289341029",
      address: "Ward 09, Parasia Road, Chhindwara, M.P.",
      verifiedDocs: ["Aadhaar Card", "Samagra Family ID", "10th Marksheet"]
    },
    "209384712": {
      samagraId: "209384712",
      familyId: "88412095",
      name: "Priya Tiwari",
      guardianName: "Dinesh Tiwari",
      district: "Bhopal",
      mobile: "9425189302",
      aadhaar: "782140938114",
      address: "E-7/42, Arera Colony, Bhopal, M.P.",
      verifiedDocs: ["Aadhaar Card", "Samagra Family ID", "10th Marksheet"]
    }
  };

  const SEED_APPLICATIONS = [
    {
      id: "MP20261001",
      serviceId: "domicile",
      serviceCode: "MP-ED-01",
      serviceNameEn: "Domicile Certificate",
      serviceNameHi: "मूल निवासी प्रमाण पत्र",
      fee: 40,
      sla: 7,
      applicantName: "Rohan Verma",
      guardianName: "Suresh Verma",
      aadhaarMask: "XXXX-XXXX-4821",
      samagraId: "104829104",
      mobile: "9826011234",
      district: "Chhindwara",
      address: "Ward 14, Civil Lines, Chhindwara",
      docs: ["Aadhaar Card", "Samagra Family ID", "10th Marksheet"],
      status: "Approved",
      remarks: "Verified by Tehsildar Chhindwara. Digitally signed certificate issued.",
      verifyHash: "MP-SHA256-9F4A2C8E",
      submittedAt: "2026-11-28T10:15:00.000Z",
      updatedAt: "2026-12-02T15:40:00.000Z"
    },
    {
      id: "MP20261002",
      serviceId: "income",
      serviceCode: "MP-ED-02",
      serviceNameEn: "Income Certificate",
      serviceNameHi: "आय प्रमाण पत्र",
      fee: 40,
      sla: 7,
      applicantName: "Ananya Sharma",
      guardianName: "Rajesh Sharma",
      aadhaarMask: "XXXX-XXXX-7390",
      samagraId: "209384712",
      mobile: "9425022345",
      district: "Bhopal",
      address: "Arera Colony, E-4/112, Bhopal",
      docs: ["Aadhaar Card", "Samagra Family ID", "10th Marksheet"],
      status: "Under Tehsildar Verification",
      remarks: "Kiosk scrutiny cleared. Forwarded to Tehsildar Huzur, Bhopal.",
      verifyHash: "",
      submittedAt: "2026-12-01T11:30:00.000Z",
      updatedAt: "2026-12-03T09:20:00.000Z"
    },
    {
      id: "MP20261003",
      serviceId: "caste",
      serviceCode: "MP-ED-03",
      serviceNameEn: "Caste Certificate",
      serviceNameHi: "जाति प्रमाण पत्र",
      fee: 40,
      sla: 15,
      applicantName: "Vikram Singh",
      guardianName: "Mahendra Singh",
      aadhaarMask: "XXXX-XXXX-9104",
      samagraId: "",
      mobile: "9755033456",
      district: "Jabalpur",
      address: "Napier Town, Block C, Jabalpur",
      docs: ["Aadhaar Card", "Samagra Family ID", "10th Marksheet"],
      status: "Pending Kiosk Scrutiny",
      remarks: "Application queued for initial Kiosk document scrutiny.",
      verifyHash: "",
      submittedAt: "2026-12-04T14:05:00.000Z",
      updatedAt: "2026-12-04T14:05:00.000Z"
    },
    {
      id: "MP20261004",
      serviceId: "ews",
      serviceCode: "MP-ED-06",
      serviceNameEn: "EWS Certificate",
      serviceNameHi: "आर्थिक रूप से कमजोर वर्ग (EWS) प्रमाण पत्र",
      fee: 40,
      sla: 10,
      applicantName: "Karan Joshi",
      guardianName: "Mohan Joshi",
      aadhaarMask: "XXXX-XXXX-3318",
      samagraId: "",
      mobile: "9893044567",
      district: "Indore",
      address: "Vijay Nagar, Sector B, Indore",
      docs: ["Aadhaar Card", "Samagra Family ID", "10th Marksheet"],
      status: "Rejected",
      remarks: "Rejected by Tehsildar Indore: Family landholding details incomplete.",
      verifyHash: "",
      submittedAt: "2026-11-27T09:10:00.000Z",
      updatedAt: "2026-12-01T16:45:00.000Z"
    }
  ];

  const SEED_GRIEVANCES = [
    {
      ticketId: "GRV2026101",
      appId: "MP20261002",
      citizenName: "Ananya Sharma",
      mobile: "9425022345",
      category: "SLA Delay Beyond Due Date",
      description: "Tehsildar verification pending for more than 3 days after kiosk scrutiny.",
      status: "Open",
      resolutionRemarks: "Awaiting Tehsildar review.",
      createdAt: "2026-12-04T10:20:00.000Z",
      updatedAt: "2026-12-04T10:20:00.000Z"
    }
  ];

  const SEED_LOGS = [
    {
      time: "10:15",
      actor: "Citizen_Portal",
      action: "Submitted MP20261001 (Domicile Certificate, Chhindwara)"
    },
    {
      time: "11:40",
      actor: "Kiosk_Operator",
      action: "Scrutinized and forwarded MP20261002 to Tehsildar"
    },
    {
      time: "15:40",
      actor: "Tehsildar_Officer",
      action: "Approved & Digitally Signed MP20261001"
    },
    {
      time: "16:45",
      actor: "Tehsildar_Officer",
      action: "Rejected MP20261004 with verification remarks"
    }
  ];

  const I18N = {
    en: {
      skipToMain: "Skip to Main Content",
      govtTag: "Government of Madhya Pradesh | Citizen e-Governance Portal",
      contrastBtn: "High Contrast",
      portalTitle: "MPOnline — Citizen e-Governance Portal (G2C Prototype)",
      portalSubtitle: "Department of Science & Technology, Govt. of Madhya Pradesh (Academic Prototype)",
      sealText: "GIGW & Digital India Compliant",
      tickerBadge: "UPDATES",
      tickerItems: [
        "Link your 9-digit Samagra ID in Samagra Vault to auto-fill verified DigiLocker documents.",
        "e-District Domicile & Income Certificate SLA reduced to 7 working days across Madhya Pradesh.",
        "Approved applications now include offline-scannable QR-verified Digital Certificates.",
        "Report SLA delays or service complaints anytime via CM Helpline 181 Grievance tab."
      ],
      navServices: "Citizen Services",
      navVault: "Samagra Vault",
      navTrack: "Track Status",
      navGrievance: "Grievance / 181",
      navInfo: "e-Governance Info",
      navAdmin: "Officer Portal",
      statTotalLabel: "Applications Processed",
      statTotalSub: "Live Registry Count",
      statServicesLabel: "Active e-District Services",
      statServicesSub: "G2C Statutory Certificates",
      statSlaLabel: "Average SLA",
      statSlaValue: "7 Days",
      statSlaSub: "MP Public Service Guarantee",
      statVaultLabel: "Samagra Vault Status",
      statVaultNotLinked: "Not Linked",
      statVaultLinked: "Verified & Linked",
      statVaultSub: "DigiLocker Auto-Fill",
      servicesHeading: "Online Citizen Services Directory",
      servicesSubheading: "Browse Madhya Pradesh e-District & Samagra services below. Apply directly or link your Samagra ID first to auto-fill verified documents.",
      openVaultBtn: "Open Samagra Vault",
      feeLabel: "Statutory Fee",
      slaLabel: "Service SLA",
      daysUnit: "Working Days",
      freeLabel: "Free",
      docsLabel: "Required Docs:",
      applyBtn: "Apply Now",
      vaultHeading: "Samagra & DigiLocker Citizen Vault",
      vaultSubheading: "Enter your 9-digit Madhya Pradesh Samagra Member ID to fetch verified profile details and pre-attach DigiLocker documents into any application.",
      vaultInputLabel: "9-Digit Samagra ID",
      vaultPlaceholder: "Enter 9-digit Samagra ID (e.g. 104829104)",
      vaultFetchBtn: "Fetch Profile & Docs",
      vaultSampleLabel: "Demo Samagra IDs:",
      vaultEmptyTitle: "Link Your Samagra & DigiLocker Profile",
      vaultEmptyDesc: "Click one of the demo 9-digit Samagra IDs above to preview auto-fetched citizen records and verified certificates.",
      vaultNotFoundTitle: "Samagra ID Not Found",
      vaultNotFoundDesc: "Please enter a valid 9-digit demo Samagra ID: 104829104 or 209384712.",
      vaultVerifiedBadge: "DigiLocker e-KYC Verified",
      vaultApplyNowBtn: "Apply for a Service with This Profile",
      vaultUnlinkBtn: "Unlink Profile",
      vaultActiveMsg: "Active Samagra Vault Profile:",
      vaultClearBtn: "Clear Link",
      trackHeading: "Track Application Status",
      trackSubheading: "Enter your Application ID (e.g., MP20261001) to view real-time G2G workflow progress and print QR-verified digital certificates.",
      trackInputLabel: "Application ID",
      trackPlaceholder: "Enter Application ID (e.g. MP20261001)",
      trackBtn: "Check Status",
      sampleTry: "Quick Test IDs:",
      trackEmptyTitle: "Enter an Application ID to Track",
      trackEmptyDesc: "Click any sample ID above to inspect Submitted, Scrutiny, Verification, Approved, or Rejected states.",
      trackNotFoundTitle: "No Application Found",
      trackNotFoundDesc: "Please verify the Application ID format (MP2026XXXX) and try again.",
      step1Title: "1. Submitted",
      step1Sub: "Digital receipt generated",
      step2Title: "2. Kiosk Scrutiny",
      step2Sub: "Aadhaar & doc verification",
      step3Title: "3. Tehsildar Verification",
      step3Sub: "Revenue officer review",
      step4Title: "4. Certificate Issued",
      step4Sub: "QR & digital signature ready",
      step4RejectedTitle: "4. Application Rejected",
      step4RejectedSub: "Review officer remarks below",
      downloadCertBtn: "View & Print Digital Certificate",
      grievanceHeading: "Citizen Grievance Redressal (CM Helpline 181)",
      grievanceSubheading: "Report SLA delays, document scrutiny issues, or public service complaints linked to an Application ID and track resolution tickets.",
      grievanceFormTitle: "Register New 181 Grievance Ticket",
      grvAppIdLabel: "Linked Application ID",
      grvNameLabel: "Citizen Full Name",
      grvMobileLabel: "Mobile Number (10 Digits)",
      grvCategoryLabel: "Complaint Category",
      grvSelectCat: "-- Select Category --",
      grvCatDelay: "SLA Delay Beyond Due Date",
      grvCatDoc: "Document / Scrutiny Query",
      grvCatKiosk: "Kiosk Fee / Staff Issue",
      grvCatCorr: "Certificate Correction Request",
      grvDescLabel: "Complaint Details",
      grvSubmitBtn: "Submit 181 Grievance Ticket",
      grievanceListTitle: "Registered Grievance Tickets",
      grvEmptyMsg: "No grievance tickets filed yet.",
      grvOpen: "Open",
      grvResolved: "Resolved",
      lblApplicant: "Applicant Name",
      lblGuardian: "Father's / Husband's Name",
      lblService: "Service Applied",
      lblDistrict: "District",
      lblAadhaar: "Samagra / Aadhaar",
      lblSubmitted: "Submitted On",
      lblStatus: "Current Status",
      lblRemarks: "Officer Remarks",
      lblFee: "Fee Paid",
      infoHeading: "e-Governance Framework & Portal Audit",
      infoSubheading: "Academic architecture mapping National e-Governance Plan (NeGP), SMART Governance, and GIGW standards to this MPOnline G2C/G2G prototype.",
      modelsTitle: "1. Core e-Governance Interaction Models",
      modelsIntro: "This portal implements both citizen-facing and inter-departmental digital workflows:",
      modelG2C: "G2C (Government-to-Citizen): Citizens link Samagra/DigiLocker profiles, apply for 6 statutory services, track live 4-stage status, download QR-verified certificates, and file CM Helpline 181 grievances.",
      modelG2G: "G2G (Government-to-Government): Enforces two-tier role hierarchy where Kiosk Operators scrutinize and forward requests, while Tehsildars issue final digital approvals, rejections, and grievance resolutions.",
      negpTitle: "2. NeGP, e-District MMP & GIGW Standards",
      negpItem1: "e-District Mission Mode Project: Digitizes high-volume certificates (Domicile, Income, Caste, Birth/Death, Samagra, EWS) aligned with MP Public Services Guarantee Act SLAs.",
      negpItem2: "GIGW Accessibility Compliance: Implements Skip-to-Main-Content, A-/A/A+ font scaling, High-Contrast mode, live English/हिन्दी translation, and 44px mobile touch targets.",
      negpItem3: "Static Modular Architecture: Built with semantic HTML5, CSS3 Grid/Flexbox, and modular Vanilla JS + LocalStorage for zero-server GitHub Pages deployment.",
      smartTitle: "3. SMART Governance Principles Implementation",
      smartS: "Simple",
      smartSDesc: "Samagra auto-fill and bilingual forms reduce citizen typing effort and application errors.",
      smartM: "Moral",
      smartMDesc: "Published statutory fees (₹20–₹40) and CM Helpline 181 escalation prevent overcharging.",
      smartA: "Accountable",
      smartADesc: "Every G2G action records role-tagged timestamps in the immutable System Audit Log.",
      smartR: "Responsive",
      smartRDesc: "SLA tracking, district analytics, and grievance tickets ensure timely service delivery.",
      smartT: "Transparent",
      smartTDesc: "4-stage progress stepper and offline-scannable QR digital certificates ensure open trust.",
      archTitle: "4. Two-Tier G2C & G2G Workflow Architecture",
      adminHeading: "Two-Tier Kiosk & Officer Portal (G2G)",
      adminSubheading: "Role-based administrative console for Kiosk Operators (scrutiny & forwarding) and Tehsildars (final approval, rejection, SLA analytics & 181 grievances).",
      pinTitle: "Two-Tier G2G Officer Authentication",
      pinDesc: "Select your G2G Role or enter the corresponding evaluation PIN to unlock role-scoped permissions.",
      roleKioskTitle: "Kiosk Operator",
      roleKioskDesc: "Scrutinize & Forward only",
      roleTehsildarTitle: "Tehsildar / Officer",
      roleTehsildarDesc: "Full Approve / Reject / 181",
      pinLabel: "Officer Security PIN",
      pinUnlockBtn: "Authenticate & Unlock",
      pinErrorMsg: "Invalid PIN. Use 1111 (Kiosk Operator) or 2222 (Tehsildar).",
      chartDistrictTitle: "District-Wise Application Volume",
      chartStageTitle: "Workflow Stage Distribution",
      filterAllStatus: "All Statuses",
      filterAllDistricts: "All Districts",
      adminSearchPlaceholder: "Search by ID, Applicant Name, or Service...",
      resetDemoBtn: "Reset Demo Data",
      lockBtn: "Logout / Lock",
      resetConfirmText: "Restore the 4 default applications, sample grievance, and clear custom submissions?",
      confirmResetBtn: "Yes, Reset Data",
      cancelBtn: "Cancel",
      thAppId: "App ID & Date",
      thApplicant: "Applicant & Mobile",
      thService: "Service & District",
      thCurrentStatus: "Current Status",
      thOfficerAction: "Role-Scoped G2G Action",
      adminGrvHeading: "CM Helpline 181 Grievance Queue",
      auditLogHeading: "Live System Audit Log (G2C / G2G Trail)",
      showAuditBtn: "Show Audit Log",
      hideAuditBtn: "Hide Audit Log",
      thAuditTime: "Timestamp",
      thAuditActor: "Actor / Role",
      thAuditAction: "Action & Reference",
      modalApplyTitle: "Citizen Service Application",
      modalCertTitle: "Official Digital Certificate Preview",
      formFullName: "Full Name",
      formGuardianName: "Father's / Husband's Name",
      formAadhaar: "12-Digit Samagra / Aadhaar Number",
      formMobile: "Mobile Number (10 Digits)",
      formDistrict: "District",
      selectDistrict: "-- Select District --",
      formAddress: "Address / Ward / Village",
      formDocsTitle: "Verified Document Checklist (DigiLocker / Upload)",
      docAadhaar: "Aadhaar Card",
      docSamagra: "Samagra Family ID",
      docMarksheet: "10th Marksheet",
      submitAppBtn: "Submit Application & Generate Receipt",
      receiptTitle: "Official Digital Acknowledgment Receipt",
      receiptSubtitle: "MPOnline e-District Citizen Portal (G2C)",
      copyIdBtn: "Copy Application ID",
      printReceiptBtn: "Print / Save PDF",
      trackNowBtn: "Track This Application",
      closeBtn: "Close",
      errName: "Enter full name (min 3 characters).",
      errGuardian: "Enter Father's / Husband's name (min 3 characters).",
      errAadhaar: "Enter a valid 12-digit Samagra or Aadhaar number.",
      errMobile: "Enter a valid 10-digit Indian mobile number.",
      errDistrict: "Please select a district.",
      errAddress: "Enter complete address / ward (min 5 characters).",
      errDocs: "Please confirm all 3 required documents.",
      errGrvAppId: "Enter a valid Application ID (e.g. MP20261002).",
      errGrvCategory: "Please select a complaint category.",
      errGrvDesc: "Please enter complaint details (min 10 characters).",
      statusPending: "Pending Kiosk Scrutiny",
      statusVerification: "Under Tehsildar Verification",
      statusApproved: "Approved",
      statusRejected: "Rejected",
      toastSubmitted: "Application submitted! ID:",
      toastCopied: "Application ID copied:",
      toastVaultLinked: "Samagra Vault profile linked for auto-fill!",
      toastGrvSubmitted: "CM Helpline 181 ticket filed:",
      footerLine1: "Submitted as E-Governance Mini Project | Diploma in Computer Science & Engineering (CSE — 5th Semester)",
      footerLine2: "Developed by: Girish Mohve (Roll No: 24023C04017) & Tusharika Amrawanshi (Roll No: 24023C04061) | Government Polytechnic College, Khirsadoh (Affiliated to RGPV, Bhopal)",
      footerLine3: "Academic G2C & G2G e-Governance Prototype inspired by MPOnline & e-District Madhya Pradesh | Offline-Ready LocalStorage Architecture"
    },
    hi: {
      skipToMain: "मुख्य सामग्री पर जाएं",
      govtTag: "मध्य प्रदेश शासन | नागरिक ई-गवर्नेंस पोर्टल",
      contrastBtn: "उच्च कंट्रास्ट",
      portalTitle: "एमपीऑनलाइन — नागरिक ई-गवर्नेंस पोर्टल (G2C प्रोटोटाइप)",
      portalSubtitle: "विज्ञान एवं प्रौद्योगिकी विभाग, मध्य प्रदेश शासन (शैक्षणिक प्रोटोटाइप)",
      sealText: "GIGW एवं डिजिटल इंडिया अनुरूप",
      tickerBadge: "सूचनाएं",
      tickerItems: [
        "सत्यापित डिजिलॉकर दस्तावेज़ ऑटो-फ़िल करने के लिए समग्र वॉल्ट में अपनी 9-अंकीय समग्र आईडी लिंक करें।",
        "ई-डिस्ट्रिक्ट मूल निवासी एवं आय प्रमाण पत्र की समय-सीमा 7 कार्य दिवस निर्धारित की गई है।",
        "स्वीकृत आवेदनों में अब ऑफलाइन स्कैन होने योग्य QR-सत्यापित डिजिटल प्रमाण पत्र शामिल हैं।",
        "विलंब या सेवा शिकायतें सीएम हेल्पलाइन 181 शिकायत टैब के माध्यम से दर्ज करें।"
      ],
      navServices: "नागरिक सेवाएं",
      navVault: "समग्र वॉल्ट",
      navTrack: "आवेदन स्थिति",
      navGrievance: "शिकायत / 181",
      navInfo: "ई-गवर्नेंस जानकारी",
      navAdmin: "अधिकारी पोर्टल",
      statTotalLabel: "पंजीकृत कुल आवेदन",
      statTotalSub: "लाइव पोर्टल रजिस्ट्री",
      statServicesLabel: "सक्रिय ई-डिस्ट्रिक्ट सेवाएं",
      statServicesSub: "G2C वैधानिक प्रमाण पत्र",
      statSlaLabel: "औसत समय-सीमा (SLA)",
      statSlaValue: "7 दिवस",
      statSlaSub: "म.प्र. लोक सेवा गारंटी",
      statVaultLabel: "समग्र वॉल्ट स्थिति",
      statVaultNotLinked: "लिंक नहीं",
      statVaultLinked: "सत्यापित एवं लिंक",
      statVaultSub: "डिजिलॉकर ऑटो-फ़िल",
      servicesHeading: "ऑनलाइन नागरिक सेवा निर्देशिका",
      servicesSubheading: "नीचे दी गई मध्य प्रदेश ई-डिस्ट्रिक्ट और समग्र सेवाएं देखें। सीधे आवेदन करें या सत्यापित दस्तावेज़ ऑटो-फ़िल करने के लिए समग्र आईडी लिंक करें।",
      openVaultBtn: "समग्र वॉल्ट खोलें",
      feeLabel: "निर्धारित शुल्क",
      slaLabel: "समय-सीमा (SLA)",
      daysUnit: "कार्य दिवस",
      freeLabel: "निःशुल्क",
      docsLabel: "आवश्यक दस्तावेज़:",
      applyBtn: "आवेदन करें",
      vaultHeading: "समग्र एवं डिजिलॉकर नागरिक वॉल्ट",
      vaultSubheading: "किसी भी सेवा फॉर्म में सत्यापित विवरण और डिजिलॉकर दस्तावेज़ स्वतः भरने के लिए 9-अंकीय समग्र सदस्य आईडी दर्ज करें।",
      vaultInputLabel: "9-अंकीय समग्र आईडी",
      vaultPlaceholder: "9-अंकीय समग्र आईडी दर्ज करें (जैसे 104829104)",
      vaultFetchBtn: "प्रोफ़ाइल और दस्तावेज़ लाएं",
      vaultSampleLabel: "डेमो समग्र आईडी:",
      vaultEmptyTitle: "अपनी समग्र और डिजिलॉकर प्रोफ़ाइल लिंक करें",
      vaultEmptyDesc: "ऑटो-फ़िल नागरिक विवरण और सत्यापित प्रमाण पत्र देखने के लिए ऊपर किसी डेमो समग्र आईडी पर क्लिक करें।",
      vaultNotFoundTitle: "समग्र आईडी नहीं मिली",
      vaultNotFoundDesc: "कृपया मान्य डेमो समग्र आईडी दर्ज करें: 104829104 या 209384712।",
      vaultVerifiedBadge: "डिजिलॉकर ई-केवाईसी सत्यापित",
      vaultApplyNowBtn: "इस प्रोफ़ाइल से सेवा आवेदन करें",
      vaultUnlinkBtn: "लिंक हटाएं",
      vaultActiveMsg: "सक्रिय समग्र वॉल्ट प्रोफ़ाइल:",
      vaultClearBtn: "हटाएं",
      trackHeading: "आवेदन की स्थिति ट्रैक करें",
      trackSubheading: "लाइव G2G प्रगति देखने और QR-सत्यापित डिजिटल प्रमाण पत्र प्रिंट करने के लिए आवेदन क्रमांक (जैसे MP20261001) दर्ज करें।",
      trackInputLabel: "आवेदन क्रमांक",
      trackPlaceholder: "आवेदन क्रमांक दर्ज करें (जैसे MP20261001)",
      trackBtn: "स्थिति जांचें",
      sampleTry: "त्वरित परीक्षण आईडी:",
      trackEmptyTitle: "स्थिति देखने के लिए आवेदन क्रमांक दर्ज करें",
      trackEmptyDesc: "सबमिट, जांच, सत्यापन, स्वीकृत या अस्वीकृत चरण देखने के लिए ऊपर किसी सैंपल आईडी पर क्लिक करें।",
      trackNotFoundTitle: "कोई आवेदन नहीं मिला",
      trackNotFoundDesc: "कृपया आवेदन क्रमांक प्रारूप (MP2026XXXX) जांचें और पुनः प्रयास करें।",
      step1Title: "1. आवेदन सबमिट",
      step1Sub: "डिजिटल पावती जारी",
      step2Title: "2. कियोस्क जांच",
      step2Sub: "आधार एवं दस्तावेज़ परीक्षण",
      step3Title: "3. तहसीलदार सत्यापन",
      step3Sub: "राजस्व अधिकारी समीक्षा",
      step4Title: "4. प्रमाण पत्र जारी",
      step4Sub: "QR और डिजिटल हस्ताक्षर तैयार",
      step4RejectedTitle: "4. आवेदन अस्वीकृत",
      step4RejectedSub: "नीचे अधिकारी की टिप्पणी देखें",
      downloadCertBtn: "डिजिटल प्रमाण पत्र देखें व प्रिंट करें",
      grievanceHeading: "नागरिक शिकायत निवारण (सीएम हेल्पलाइन 181)",
      grievanceSubheading: "किसी आवेदन आईडी से संबंधित समय-सीमा विलंब या सेवा शिकायत दर्ज करें और समाधान स्थिति देखें।",
      grievanceFormTitle: "नया 181 शिकायत टिकट दर्ज करें",
      grvAppIdLabel: "संबंधित आवेदन क्रमांक",
      grvNameLabel: "नागरिक का पूरा नाम",
      grvMobileLabel: "मोबाइल नंबर (10 अंक)",
      grvCategoryLabel: "शिकायत श्रेणी",
      grvSelectCat: "-- श्रेणी चुनें --",
      grvCatDelay: "निर्धारित SLA समय-सीमा से अधिक विलंब",
      grvCatDoc: "दस्तावेज़ / जांच संबंधी प्रश्न",
      grvCatKiosk: "कियोस्क शुल्क / कर्मचारी समस्या",
      grvCatCorr: "प्रमाण पत्र सुधार अनुरोध",
      grvDescLabel: "शिकायत का विवरण",
      grvSubmitBtn: "181 शिकायत टिकट सबमिट करें",
      grievanceListTitle: "पंजीकृत शिकायत टिकट",
      grvEmptyMsg: "अभी तक कोई शिकायत दर्ज नहीं की गई है।",
      grvOpen: "लंबित (Open)",
      grvResolved: "निराकृत (Resolved)",
      lblApplicant: "आवेदक का नाम",
      lblGuardian: "पिता / पति का नाम",
      lblService: "आवेदित सेवा",
      lblDistrict: "जिला",
      lblAadhaar: "समग्र / आधार",
      lblSubmitted: "आवेदन दिनांक",
      lblStatus: "वर्तमान स्थिति",
      lblRemarks: "अधिकारी टिप्पणी",
      lblFee: "शुल्क भुगतान",
      infoHeading: "ई-गवर्नेंस ढांचा एवं पोर्टल ऑडिट",
      infoSubheading: "राष्ट्रीय ई-गवर्नेंस योजना (NeGP), SMART शासन और GIGW मानकों का इस एमपीऑनलाइन G2C/G2G प्रोटोटाइप पर विवरण।",
      modelsTitle: "1. मुख्य ई-गवर्नेंस मॉडल",
      modelsIntro: "यह पोर्टल नागरिक-केंद्रित और अंतर-विभागीय दोनों डिजिटल कार्यप्रवाह प्रदर्शित करता है:",
      modelG2C: "G2C (सरकार से नागरिक): नागरिक समग्र/डिजिलॉकर प्रोफ़ाइल लिंक कर सकते हैं, 6 सेवाओं में आवेदन कर सकते हैं, 4-चरणीय स्थिति देख सकते हैं, QR प्रमाण पत्र डाउनलोड कर सकते हैं और 181 शिकायत दर्ज कर सकते हैं।",
      modelG2G: "G2G (सरकार से सरकार): द्वि-स्तरीय पदानुक्रम जहां कियोस्क ऑपरेटर जांच कर आवेदन अग्रेषित करते हैं और तहसीलदार अंतिम स्वीकृति, अस्वीकृति व 181 निराकरण करते हैं।",
      negpTitle: "2. NeGP, ई-डिस्ट्रिक्ट MMP एवं GIGW मानक",
      negpItem1: "ई-डिस्ट्रिक्ट मिशन मोड प्रोजेक्ट: म.प्र. लोक सेवा गारंटी अधिनियम की समय-सीमा के अनुरूप मूल निवासी, आय, जाति, जन्म/मृत्यु, समग्र व EWS सेवाएं।",
      negpItem2: "GIGW सुगम्यता अनुपालन: मुख्य सामग्री पर जाएं, A-/A/A+ फ़ॉन्ट स्केलिंग, उच्च कंट्रास्ट मोड, लाइव English/हिन्दी अनुवाद और 44px टच बटन।",
      negpItem3: "मॉड्यूलर स्टैटिक आर्किटेक्चर: GitHub Pages पर बिना बैकएंड होस्टिंग के लिए शुद्ध HTML5, CSS3 और Vanilla JS + LocalStorage पर निर्मित।",
      smartTitle: "3. SMART गवर्नेंस सिद्धांतों का क्रियान्वयन",
      smartS: "सरल (Simple)",
      smartSDesc: "समग्र ऑटो-फ़िल और द्विभाषी फॉर्म आवेदन त्रुटियों और टाइपिंग को कम करते हैं।",
      smartM: "नैतिक (Moral)",
      smartMDesc: "पारदर्शी शुल्क (₹20–₹40) और सीएम हेल्पलाइन 181 से अतिरिक्त शुल्क रुकता है।",
      smartA: "जवाबदेह (Accountable)",
      smartADesc: "प्रत्येक G2G कार्रवाई टाइमस्टैम्प के साथ सिस्टम ऑडिट लॉग में दर्ज होती है।",
      smartR: "संवेदनशील (Responsive)",
      smartRDesc: "SLA ट्रैकिंग, जिला विश्लेषण और शिकायत टिकट त्वरित सेवा सुनिश्चित करते हैं।",
      smartT: "पारदर्शी (Transparent)",
      smartTDesc: "4-चरणीय स्टेपर और ऑफलाइन स्कैन योग्य QR डिजिटल प्रमाण पत्र विश्वास बढ़ाते हैं।",
      archTitle: "4. द्वि-स्तरीय G2C एवं G2G कार्यप्रवाह संरचना",
      adminHeading: "द्वि-स्तरीय कियोस्क एवं अधिकारी पोर्टल (G2G)",
      adminSubheading: "कियोस्क ऑपरेटर (जांच एवं अग्रेषण) और तहसीलदार (अंतिम स्वीकृति, अस्वीकृति, SLA विश्लेषण और 181 शिकायत निराकरण) के लिए भूमिका-आधारित पैनल।",
      pinTitle: "द्वि-स्तरीय G2G अधिकारी प्रमाणीकरण",
      pinDesc: "भूमिका-आधारित अनुमतियां खोलने के लिए अपनी G2G भूमिका चुनें या मूल्यांकन पिन दर्ज करें।",
      roleKioskTitle: "कियोस्क ऑपरेटर",
      roleKioskDesc: "केवल जांच एवं अग्रेषित करें",
      roleTehsildarTitle: "तहसीलदार / राजस्व अधिकारी",
      roleTehsildarDesc: "पूर्ण स्वीकृति / अस्वीकृति / 181",
      pinLabel: "अधिकारी सुरक्षा पिन",
      pinUnlockBtn: "सत्यापित करें और खोलें",
      pinErrorMsg: "अमान्य पिन। कृपया 1111 (कियोस्क) या 2222 (तहसीलदार) दर्ज करें।",
      chartDistrictTitle: "जिला-वार आवेदन संख्या",
      chartStageTitle: "कार्यप्रवाह चरण वितरण",
      filterAllStatus: "सभी स्थितियां",
      filterAllDistricts: "सभी जिले",
      adminSearchPlaceholder: "आईडी, आवेदक नाम या सेवा से खोजें...",
      resetDemoBtn: "डेमो डेटा रीसेट करें",
      lockBtn: "लॉगआउट / लॉक",
      resetConfirmText: "क्या आप 4 डिफ़ॉल्ट आवेदन, सैंपल शिकायत बहाल करना और कस्टम प्रविष्टियां हटाना चाहते हैं?",
      confirmResetBtn: "हाँ, रीसेट करें",
      cancelBtn: "रद्द करें",
      thAppId: "आवेदन आईडी व दिनांक",
      thApplicant: "आवेदक व मोबाइल",
      thService: "सेवा व जिला",
      thCurrentStatus: "वर्तमान स्थिति",
      thOfficerAction: "भूमिका-आधारित G2G कार्रवाई",
      adminGrvHeading: "सीएम हेल्पलाइन 181 शिकायत कतार",
      auditLogHeading: "लाइव सिस्टम ऑडिट लॉग (G2C / G2G विवरण)",
      showAuditBtn: "ऑडिट लॉग दिखाएं",
      hideAuditBtn: "ऑडिट लॉग छिपाएं",
      thAuditTime: "समय",
      thAuditActor: "अधिकारी / भूमिका",
      thAuditAction: "कार्रवाई एवं संदर्भ",
      modalApplyTitle: "नागरिक सेवा आवेदन पत्र",
      modalCertTitle: "आधिकारिक डिजिटल प्रमाण पत्र पूर्वावलोकन",
      formFullName: "आवेदक का पूरा नाम",
      formGuardianName: "पिता / पति का नाम",
      formAadhaar: "12-अंकीय समग्र / आधार संख्या",
      formMobile: "मोबाइल नंबर (10 अंक)",
      formDistrict: "जिला",
      selectDistrict: "-- जिला चुनें --",
      formAddress: "पूरा पता / वार्ड / ग्राम",
      formDocsTitle: "सत्यापित दस्तावेज़ सूची (डिजिलॉकर / अपलोड)",
      docAadhaar: "आधार कार्ड",
      docSamagra: "समग्र परिवार आईडी",
      docMarksheet: "10वीं अंकसूची",
      submitAppBtn: "आवेदन सबमिट करें और पावती प्राप्त करें",
      receiptTitle: "आधिकारिक डिजिटल आवेदन पावती",
      receiptSubtitle: "एमपीऑनलाइन ई-डिस्ट्रिक्ट नागरिक पोर्टल (G2C)",
      copyIdBtn: "आवेदन आईडी कॉपी करें",
      printReceiptBtn: "प्रिंट / PDF सेव करें",
      trackNowBtn: "इस आवेदन को ट्रैक करें",
      closeBtn: "बंद करें",
      errName: "कृपया पूरा नाम दर्ज करें (न्यूनतम 3 अक्षर)।",
      errGuardian: "कृपया पिता / पति का नाम दर्ज करें (न्यूनतम 3 अक्षर)।",
      errAadhaar: "मान्य 12-अंकीय समग्र या आधार संख्या दर्ज करें।",
      errMobile: "मान्य 10-अंकीय मोबाइल नंबर दर्ज करें।",
      errDistrict: "कृपया जिला चुनें।",
      errAddress: "कृपया पूरा पता दर्ज करें (न्यूनतम 5 अक्षर)।",
      errDocs: "कृपया सभी 3 आवश्यक दस्तावेज़ों की पुष्टि करें।",
      errGrvAppId: "मान्य आवेदन क्रमांक दर्ज करें (जैसे MP20261002)।",
      errGrvCategory: "कृपया शिकायत श्रेणी चुनें।",
      errGrvDesc: "कृपया शिकायत का विवरण लिखें (न्यूनतम 10 अक्षर)।",
      statusPending: "कियोस्क जांच लंबित",
      statusVerification: "तहसीलदार सत्यापन अधीन",
      statusApproved: "स्वीकृत",
      statusRejected: "अस्वीकृत",
      toastSubmitted: "आवेदन सफलतापूर्वक सबमिट हुआ! आईडी:",
      toastCopied: "आवेदन क्रमांक कॉपी हो गया:",
      toastVaultLinked: "ऑटो-फ़िल के लिए समग्र वॉल्ट प्रोफ़ाइल लिंक हो गई!",
      toastGrvSubmitted: "सीएम हेल्पलाइन 181 टिकट दर्ज हुआ:",
      footerLine1: "Submitted as E-Governance Mini Project | Diploma in Computer Science & Engineering (CSE — 5th Semester)",
      footerLine2: "Developed by: Girish Mohve (Roll No: 24023C04017) & Tusharika Amrawanshi (Roll No: 24023C04061) | Government Polytechnic College, Khirsadoh (Affiliated to RGPV, Bhopal)",
      footerLine3: "Academic G2C & G2G e-Governance Prototype inspired by MPOnline & e-District Madhya Pradesh | Offline-Ready LocalStorage Architecture"
    }
  };

  const STATUS_MAP = {
    "Pending Kiosk Scrutiny": { cls: "status-pending", key: "statusPending", step: 2 },
    "Under Tehsildar Verification": { cls: "status-verification", key: "statusVerification", step: 3 },
    "Approved": { cls: "status-approved", key: "statusApproved", step: 4 },
    "Rejected": { cls: "status-rejected", key: "statusRejected", step: 4 }
  };

  const state = {
    lang: "en",
    fontSizePx: 16,
    highContrast: false,
    activeTab: "services",
    lastTrackedId: "",
    activeService: null,
    linkedVaultProfile: null
  };

  /* ========================================================================
     LocalStorage Store & Audit Logger (Shared with admin.js)
     ======================================================================== */
  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) {
        const clone = JSON.parse(JSON.stringify(fallback));
        localStorage.setItem(key, JSON.stringify(clone));
        return clone;
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : JSON.parse(JSON.stringify(fallback));
    } catch (e) {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function writeJson(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      // Ignore storage write errors in restricted contexts
    }
  }

  function getApplications() {
    const apps = readJson(STORAGE_KEYS.apps, SEED_APPLICATIONS);
    if (apps.length === 0) {
      const clone = JSON.parse(JSON.stringify(SEED_APPLICATIONS));
      writeJson(STORAGE_KEYS.apps, clone);
      return clone;
    }
    return apps;
  }

  function saveApplications(apps) {
    writeJson(STORAGE_KEYS.apps, apps);
  }

  function getGrievances() {
    return readJson(STORAGE_KEYS.grievances, SEED_GRIEVANCES);
  }

  function saveGrievances(list) {
    writeJson(STORAGE_KEYS.grievances, list);
  }

  function getAuditLogs() {
    return readJson(STORAGE_KEYS.logs, SEED_LOGS);
  }

  function appendAuditLog(actor, action) {
    const logs = getAuditLogs();
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    logs.unshift({
      time: `${hh}:${mm}`,
      actor: actor,
      action: action
    });
    writeJson(STORAGE_KEYS.logs, logs.slice(0, 60));
  }

  function resetAllDemoData() {
    saveApplications(JSON.parse(JSON.stringify(SEED_APPLICATIONS)));
    saveGrievances(JSON.parse(JSON.stringify(SEED_GRIEVANCES)));
    const freshLogs = JSON.parse(JSON.stringify(SEED_LOGS));
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    freshLogs.unshift({
      time: `${hh}:${mm}`,
      actor: "System_Admin",
      action: "Demo dataset restored to 4 default applications & 1 grievance"
    });
    writeJson(STORAGE_KEYS.logs, freshLogs);
    renderServicesTab();
    renderSampleChips();
    renderGrievanceList();
    if (state.lastTrackedId) renderTrackResult(state.lastTrackedId, true);
  }

  /* ========================================================================
     Utilities & Helpers
     ======================================================================== */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function formatDateTime(iso) {
    try {
      return new Date(iso).toLocaleString(state.lang === "hi" ? "hi-IN" : "en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (e) {
      return iso;
    }
  }

  function formatStatusLabel(status) {
    const meta = STATUS_MAP[status];
    return meta ? t(meta.key) : status;
  }

  function showToast(msg) {
    const box = document.getElementById("toastBox");
    box.textContent = msg;
    box.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      box.classList.remove("show");
    }, 3200);
  }

  function generateUniqueId(prefix, existingIds) {
    const set = new Set(existingIds);
    let candidate = "";
    let tries = 0;
    do {
      const rand = Math.floor(1000 + Math.random() * 9000);
      candidate = prefix + rand;
      tries++;
    } while (set.has(candidate) && tries < 100);
    return candidate;
  }

  function computeVerifyHash(record) {
    const raw = `${record.id}|${record.applicantName}|${record.district}|${record.serviceCode}`;
    let h = 2166136261;
    for (let i = 0; i < raw.length; i++) {
      h ^= raw.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return "MP-SHA256-" + (h >>> 0).toString(16).toUpperCase().padStart(8, "0");
  }

  /* ========================================================================
     Pure-JS Offline Scannable QR Code SVG Generator (ISO/IEC 18004 Ver 3-L)
     ======================================================================== */
  function generateQrSvg(text, sizePx) {
    const SIZE = 29; // Version 3 (29x29 modules)
    const DATA_CW = 55;
    const EC_CW = 15;

    // GF(256) tables with primitive polynomial 0x11D
    const EXP = new Uint8Array(512);
    const LOG = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

    function gfMul(a, b) {
      if (a === 0 || b === 0) return 0;
      return EXP[LOG[a] + LOG[b]];
    }

    // Build RS generator polynomial of degree 15
    let gen = [1];
    for (let i = 0; i < EC_CW; i++) {
      const next = new Array(gen.length + 1).fill(0);
      for (let j = 0; j < gen.length; j++) {
        next[j] ^= gen[j];
        next[j + 1] ^= gfMul(gen[j], EXP[i]);
      }
      gen = next;
    }

    // Encode Byte Mode (max 53 bytes for Ver 3-L)
    const bytes = [];
    for (let i = 0; i < text.length && bytes.length < 53; i++) {
      bytes.push(text.charCodeAt(i) & 0xff);
    }

    const bits = [];
    function pushBits(val, len) {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    }

    pushBits(0b0100, 4); // Byte mode
    pushBits(bytes.length, 8);
    bytes.forEach(b => pushBits(b, 8));
    pushBits(0, Math.min(4, DATA_CW * 8 - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);

    const codewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byteVal = 0;
      for (let j = 0; j < 8; j++) byteVal = (byteVal << 1) | bits[i + j];
      codewords.push(byteVal);
    }
    const padBytes = [0xec, 0x11];
    let padIdx = 0;
    while (codewords.length < DATA_CW) {
      codewords.push(padBytes[padIdx % 2]);
      padIdx++;
    }

    // Compute 15 RS error-correction codewords
    const msg = codewords.concat(new Array(EC_CW).fill(0));
    for (let i = 0; i < DATA_CW; i++) {
      const coef = msg[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) {
          msg[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    const allCodewords = codewords.concat(msg.slice(DATA_CW));

    // Create module & function-mask matrices
    const mod = Array.from({ length: SIZE }, () => new Int8Array(SIZE));
    const isFn = Array.from({ length: SIZE }, () => new Uint8Array(SIZE));

    function setFn(r, c, dark) {
      if (r >= 0 && r < SIZE && c >= 0 && c < SIZE) {
        mod[r][c] = dark ? 1 : 0;
        isFn[r][c] = 1;
      }
    }

    function drawFinder(r0, c0) {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr;
          const c = c0 + dc;
          if (r < 0 || r >= SIZE || c < 0 || c >= SIZE) continue;
          const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const dark = inBox && (
            dr === 0 || dr === 6 || dc === 0 || dc === 6 ||
            (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)
          );
          setFn(r, c, dark);
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(0, SIZE - 7);
    drawFinder(SIZE - 7, 0);

    // Alignment pattern at (22, 22) for Version 3
    for (let dr = -2; dr <= 2; dr++) {
      for (let dc = -2; dc <= 2; dc++) {
        const dark = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
        setFn(22 + dr, 22 + dc, dark);
      }
    }

    // Timing patterns
    for (let i = 8; i < SIZE - 8; i++) {
      const dark = i % 2 === 0;
      setFn(6, i, dark);
      setFn(i, 6, dark);
    }

    // Dark module & reserve format info slots
    setFn(SIZE - 8, 8, true);
    for (let i = 0; i < 9; i++) {
      if (!isFn[8][i]) isFn[8][i] = 1;
      if (!isFn[i][8]) isFn[i][8] = 1;
    }
    for (let i = 0; i < 8; i++) {
      if (!isFn[8][SIZE - 1 - i]) isFn[8][SIZE - 1 - i] = 1;
      if (!isFn[SIZE - 1 - i][8]) isFn[SIZE - 1 - i][8] = 1;
    }

    // Place data + EC bits in zigzag
    const fullBits = [];
    allCodewords.forEach(cw => {
      for (let b = 7; b >= 0; b--) fullBits.push((cw >> b) & 1);
    });
    while (fullBits.length < 567) fullBits.push(0);

    let bitIdx = 0;
    let upward = true;
    for (let rightCol = SIZE - 1; rightCol >= 1; rightCol -= 2) {
      if (rightCol === 6) rightCol--;
      for (let step = 0; step < SIZE; step++) {
        const r = upward ? SIZE - 1 - step : step;
        for (let offset = 0; offset < 2; offset++) {
          const c = rightCol - offset;
          if (!isFn[r][c]) {
            const bit = bitIdx < fullBits.length ? fullBits[bitIdx++] : 0;
            // Apply Mask 0: (r + c) % 2 === 0
            mod[r][c] = ((r + c) % 2 === 0) ? (bit ^ 1) : bit;
          }
        }
      }
      upward = !upward;
    }

    // Compute BCH(15,5) format bits for Level L (01) + Mask 0 (000) -> 0x77C4
    const fmt = 0x77C4;
    for (let i = 0; i < 6; i++) setFn(8, i, ((fmt >> i) & 1) === 1);
    setFn(8, 7, ((fmt >> 6) & 1) === 1);
    setFn(8, 8, ((fmt >> 7) & 1) === 1);
    setFn(7, 8, ((fmt >> 8) & 1) === 1);
    for (let i = 9; i < 15; i++) setFn(14 - i, 8, ((fmt >> i) & 1) === 1);

    for (let i = 0; i < 8; i++) setFn(8, SIZE - 1 - i, ((fmt >> i) & 1) === 1);
    for (let i = 8; i < 15; i++) setFn(SIZE - 15 + i, 8, ((fmt >> i) & 1) === 1);

    // Render crisp SVG with quiet zone (2 modules)
    const quiet = 2;
    const total = SIZE + quiet * 2;
    let rects = "";
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        if (mod[r][c] === 1) {
          rects += `<rect x="${c + quiet}" y="${r + quiet}" width="1" height="1" fill="#0B2F5B"/>`;
        }
      }
    }

    return `<svg width="${sizePx}" height="${sizePx}" viewBox="0 0 ${total} ${total}" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" role="img" aria-label="Scannable QR Verification Code">${rects}</svg>`;
  }

  /* ========================================================================
     Tab 1: Citizen Services Directory & Vault Banner
     ======================================================================== */
  function renderTicker() {
    const track = document.getElementById("tickerTrack");
    const items = I18N[state.lang].tickerItems;
    const html = items.map(item => `<span>&#9670; ${escapeHtml(item)}</span>`).join("");
    track.innerHTML = html + html;
  }

  function renderServicesTab() {
    const apps = getApplications();
    document.getElementById("statTotalApps").textContent = String(apps.length);

    const vaultEl = document.getElementById("statVaultStatus");
    const bannerEl = document.getElementById("activeVaultBanner");

    if (state.linkedVaultProfile) {
      const p = state.linkedVaultProfile;
      vaultEl.textContent = p.samagraId;
      vaultEl.style.color = "var(--green)";
      bannerEl.style.display = "flex";
      bannerEl.innerHTML = `
        <div>
          <strong>${escapeHtml(t("vaultActiveMsg"))}</strong>
          <span>${escapeHtml(p.name)}</span> &middot;
          <span class="mono">${escapeHtml(p.samagraId)}</span> &middot;
          <span>${escapeHtml(p.district)}</span>
        </div>
        <button type="button" class="btn btn-outline" id="clearVaultLinkBtn">${escapeHtml(t("vaultClearBtn"))}</button>
      `;
      document.getElementById("clearVaultLinkBtn").addEventListener("click", () => {
        state.linkedVaultProfile = null;
        renderServicesTab();
        renderVaultEmptyOrProfile();
      });
    } else {
      vaultEl.textContent = t("statVaultNotLinked");
      vaultEl.style.color = "";
      bannerEl.style.display = "none";
    }

    const grid = document.getElementById("servicesGrid");
    grid.innerHTML = SERVICES.map(svc => {
      const title = state.lang === "hi" ? svc.nameHi : svc.nameEn;
      const desc = state.lang === "hi" ? svc.descHi : svc.descEn;
      const docs = state.lang === "hi" ? svc.docsHi : svc.docsEn;
      const feeText = svc.fee === 0 ? t("freeLabel") : `₹${svc.fee}`;

      return `
        <article class="service-card">
          <div>
            <div class="service-top">
              <div class="service-icon" aria-hidden="true">${svc.icon}</div>
              <span class="service-code">${escapeHtml(svc.code)}</span>
            </div>
            <h3 class="service-title">${escapeHtml(title)}</h3>
            <p class="service-desc">${escapeHtml(desc)}</p>
          </div>
          <div style="display:flex; flex-direction:column; gap:10px;">
            <div class="service-meta">
              <div class="meta-item">
                <span class="meta-label">${escapeHtml(t("feeLabel"))}</span>
                <span class="meta-val tabular">${escapeHtml(feeText)}</span>
              </div>
              <div class="meta-item">
                <span class="meta-label">${escapeHtml(t("slaLabel"))}</span>
                <span class="meta-val tabular">${svc.sla} ${escapeHtml(t("daysUnit"))}</span>
              </div>
            </div>
            <div class="docs-badge">
              <span><strong>${escapeHtml(t("docsLabel"))}</strong> ${escapeHtml(docs)}</span>
            </div>
            <button type="button" class="btn btn-primary btn-full apply-service-btn" data-service-id="${escapeHtml(svc.id)}">
              ${escapeHtml(t("applyBtn"))} &rarr;
            </button>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll(".apply-service-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        openApplyModal(btn.getAttribute("data-service-id"));
      });
    });
  }

  /* ========================================================================
     Tab 2: Samagra & DigiLocker Citizen Vault
     ======================================================================== */
  function renderVaultEmptyOrProfile() {
    const area = document.getElementById("vaultResultArea");
    if (!state.linkedVaultProfile) {
      area.innerHTML = `
        <div class="panel-card" style="text-align:center; padding:30px 20px;">
          <h3 class="card-heading">${escapeHtml(t("vaultEmptyTitle"))}</h3>
          <p class="body-muted" style="margin:0;">${escapeHtml(t("vaultEmptyDesc"))}</p>
        </div>
      `;
      return;
    }

    const p = state.linkedVaultProfile;
    const maskedAadhaar = "XXXX-XXXX-" + p.aadhaar.slice(-4);

    area.innerHTML = `
      <div class="panel-card">
        <div class="card-head-row" style="margin-bottom:14px;">
          <div>
            <div class="mono muted-meta">Samagra ID: ${escapeHtml(p.samagraId)} &middot; Family ID: ${escapeHtml(p.familyId)}</div>
            <h3 class="card-heading" style="margin:2px 0 0;">${escapeHtml(p.name)}</h3>
          </div>
          <span class="status-tag status-approved">&#10003; ${escapeHtml(t("vaultVerifiedBadge"))}</span>
        </div>

        <div class="vault-profile-grid">
          <div class="details-grid" style="margin-top:0; grid-template-columns:1fr 1fr;">
            <div class="detail-cell"><span>${escapeHtml(t("lblGuardian"))}</span><strong>${escapeHtml(p.guardianName)}</strong></div>
            <div class="detail-cell"><span>${escapeHtml(t("lblDistrict"))}</span><strong>${escapeHtml(p.district)}</strong></div>
            <div class="detail-cell"><span>${escapeHtml(t("formMobile"))}</span><strong class="mono">${escapeHtml(p.mobile)}</strong></div>
            <div class="detail-cell"><span>${escapeHtml(t("lblAadhaar"))}</span><strong class="mono">${escapeHtml(maskedAadhaar)}</strong></div>
            <div class="detail-cell" style="grid-column:1 / -1;"><span>${escapeHtml(t("formAddress"))}</span><strong>${escapeHtml(p.address)}</strong></div>
          </div>

          <div>
            <div class="sample-label" style="margin-bottom:8px;">DigiLocker Verified Documents</div>
            <div class="vault-doc-list">
              ${p.verifiedDocs.map(doc => `
                <div class="vault-doc-item">
                  <span>&#128196; ${escapeHtml(doc)}</span>
                  <span style="color:var(--green); font-size:0.8rem;">&#10003; Verified</span>
                </div>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="modal-actions">
          <button type="button" class="btn btn-primary" id="vaultUseForServiceBtn">${escapeHtml(t("vaultApplyNowBtn"))} &rarr;</button>
          <button type="button" class="btn btn-outline" id="vaultUnlinkBtn">${escapeHtml(t("vaultUnlinkBtn"))}</button>
        </div>
      </div>
    `;

    document.getElementById("vaultUseForServiceBtn").addEventListener("click", () => {
      switchTab("services");
    });

    document.getElementById("vaultUnlinkBtn").addEventListener("click", () => {
      state.linkedVaultProfile = null;
      renderVaultEmptyOrProfile();
      renderServicesTab();
    });
  }

  function lookupSamagraProfile(rawId) {
    const id = (rawId || "").replace(/\D/g, "").slice(0, 9);
    const area = document.getElementById("vaultResultArea");
    area.innerHTML = `<div class="panel-card"><div class="spinner-row"><span class="spinner"></span><span>Connecting to MP Samagra &amp; DigiLocker Vault...</span></div></div>`;

    setTimeout(() => {
      const profile = SAMAGRA_VAULT_PROFILES[id];
      if (!profile) {
        area.innerHTML = `
          <div class="panel-card" style="border-top:4px solid var(--red); text-align:center; padding:26px 20px;">
            <h3 style="margin:0 0 6px; color:var(--red);">${escapeHtml(t("vaultNotFoundTitle"))}</h3>
            <p class="body-muted" style="margin:0;">${escapeHtml(t("vaultNotFoundDesc"))}</p>
          </div>
        `;
        return;
      }

      state.linkedVaultProfile = profile;
      appendAuditLog("Samagra_Vault", `Verified & linked Samagra profile ${profile.samagraId} (${profile.name})`);
      renderVaultEmptyOrProfile();
      renderServicesTab();
      showToast(t("toastVaultLinked"));
    }, 320);
  }

  /* ========================================================================
     Application Form Modal & Digital Receipt
     ======================================================================== */
  function openApplyModal(serviceId) {
    const svc = SERVICES.find(s => s.id === serviceId);
    if (!svc) return;
    state.activeService = svc;

    const p = state.linkedVaultProfile;
    const title = state.lang === "hi" ? svc.nameHi : svc.nameEn;
    const feeText = svc.fee === 0 ? t("freeLabel") : `₹${svc.fee}`;

    const preAadhaar = p ? `${p.aadhaar.slice(0, 4)}-${p.aadhaar.slice(4, 8)}-${p.aadhaar.slice(8, 12)}` : "";
    const districtOptions = DISTRICTS.map(d =>
      `<option value="${d}" ${p && p.district === d ? "selected" : ""}>${d}</option>`
    ).join("");

    const body = document.getElementById("applyModalBody");
    body.innerHTML = `
      <div class="service-banner">
        <div>
          <strong style="color:var(--navy); font-size:1.05rem;">${escapeHtml(title)}</strong>
          <div class="mono muted-meta">${escapeHtml(svc.code)} &middot; ${svc.sla} ${escapeHtml(t("daysUnit"))}</div>
        </div>
        <div style="text-align:right;">
          <div class="muted-meta" style="font-size:0.75rem;">${escapeHtml(t("feeLabel"))}</div>
          <strong style="color:var(--saffron); font-size:1.15rem;" class="tabular">${escapeHtml(feeText)}</strong>
        </div>
      </div>

      ${p ? `<div class="vault-active-banner" style="margin-bottom:14px;"><span>&#10003; <strong>DigiLocker Auto-Fill Active:</strong> Samagra ID <span class="mono">${escapeHtml(p.samagraId)}</span></span></div>` : ""}

      <form id="applicationForm" novalidate>
        <div class="form-grid">
          <div class="form-group">
            <label for="appFullName">${escapeHtml(t("formFullName"))} <span class="req-star">*</span></label>
            <input type="text" id="appFullName" value="${p ? escapeHtml(p.name) : ""}" autocomplete="name" placeholder="e.g. Aarav Deshmukh" />
            <div class="field-error" id="errFullName"></div>
          </div>
          <div class="form-group">
            <label for="appGuardian">${escapeHtml(t("formGuardianName"))} <span class="req-star">*</span></label>
            <input type="text" id="appGuardian" value="${p ? escapeHtml(p.guardianName) : ""}" placeholder="e.g. Prakash Deshmukh" />
            <div class="field-error" id="errGuardian"></div>
          </div>
          <div class="form-group">
            <label for="appAadhaar">${escapeHtml(t("formAadhaar"))} <span class="req-star">*</span></label>
            <input type="text" id="appAadhaar" class="mono" inputmode="numeric" maxlength="14" value="${escapeHtml(preAadhaar)}" placeholder="1234-5678-9012" />
            <div class="field-error" id="errAadhaar"></div>
          </div>
          <div class="form-group">
            <label for="appMobile">${escapeHtml(t("formMobile"))} <span class="req-star">*</span></label>
            <input type="tel" id="appMobile" class="mono" inputmode="numeric" maxlength="10" value="${p ? escapeHtml(p.mobile) : ""}" placeholder="9876543210" />
            <div class="field-error" id="errMobile"></div>
          </div>
          <div class="form-group full">
            <label for="appDistrict">${escapeHtml(t("formDistrict"))} <span class="req-star">*</span></label>
            <select id="appDistrict">
              <option value="">${escapeHtml(t("selectDistrict"))}</option>
              ${districtOptions}
            </select>
            <div class="field-error" id="errDistrict"></div>
          </div>
          <div class="form-group full">
            <label for="appAddress">${escapeHtml(t("formAddress"))} <span class="req-star">*</span></label>
            <textarea id="appAddress" placeholder="House No, Ward / Mohalla, Tehsil, District">${p ? escapeHtml(p.address) : ""}</textarea>
            <div class="field-error" id="errAddress"></div>
          </div>
          <div class="form-group full">
            <label>${escapeHtml(t("formDocsTitle"))} <span class="req-star">*</span></label>
            <div class="doc-checklist">
              <label class="check-item"><input type="checkbox" name="docCheck" value="Aadhaar Card" ${p ? "checked" : ""} /> <span>${escapeHtml(t("docAadhaar"))}</span></label>
              <label class="check-item"><input type="checkbox" name="docCheck" value="Samagra Family ID" ${p ? "checked" : ""} /> <span>${escapeHtml(t("docSamagra"))}</span></label>
              <label class="check-item"><input type="checkbox" name="docCheck" value="10th Marksheet" ${p ? "checked" : ""} /> <span>${escapeHtml(t("docMarksheet"))}</span></label>
            </div>
            <div class="field-error" id="errDocs"></div>
          </div>
        </div>

        <div class="modal-actions">
          <button type="submit" class="btn btn-primary" style="flex:1 1 240px;">${escapeHtml(t("submitAppBtn"))}</button>
          <button type="button" class="btn btn-outline" id="cancelApplyBtn">${escapeHtml(t("cancelBtn"))}</button>
        </div>
      </form>
    `;

    const aadhaarInput = document.getElementById("appAadhaar");
    aadhaarInput.addEventListener("input", () => {
      const digits = aadhaarInput.value.replace(/\D/g, "").slice(0, 12);
      const chunks = [];
      for (let i = 0; i < digits.length; i += 4) chunks.push(digits.slice(i, i + 4));
      aadhaarInput.value = chunks.join("-");
    });

    const mobileInput = document.getElementById("appMobile");
    mobileInput.addEventListener("input", () => {
      mobileInput.value = mobileInput.value.replace(/\D/g, "").slice(0, 10);
    });

    document.getElementById("cancelApplyBtn").addEventListener("click", closeApplyModal);
    document.getElementById("applicationForm").addEventListener("submit", handleApplicationSubmit);

    document.getElementById("applyModal").classList.add("open");
    document.getElementById("appFullName").focus();
  }

  function closeApplyModal() {
    document.getElementById("applyModal").classList.remove("open", "print-active");
  }

  function handleApplicationSubmit(e) {
    e.preventDefault();
    const svc = state.activeService;
    if (!svc) return;

    const fullNameEl = document.getElementById("appFullName");
    const guardianEl = document.getElementById("appGuardian");
    const aadhaarEl = document.getElementById("appAadhaar");
    const mobileEl = document.getElementById("appMobile");
    const districtEl = document.getElementById("appDistrict");
    const addressEl = document.getElementById("appAddress");
    const docBoxes = Array.from(document.querySelectorAll('input[name="docCheck"]:checked'));

    [fullNameEl, guardianEl, aadhaarEl, mobileEl, districtEl, addressEl].forEach(el => el.classList.remove("input-invalid"));
    ["errFullName", "errGuardian", "errAadhaar", "errMobile", "errDistrict", "errAddress", "errDocs"].forEach(id => {
      document.getElementById(id).textContent = "";
    });

    let valid = true;
    const fullName = fullNameEl.value.trim();
    const guardianName = guardianEl.value.trim();
    const aadhaarDigits = aadhaarEl.value.replace(/\D/g, "");
    const mobileDigits = mobileEl.value.replace(/\D/g, "");
    const district = districtEl.value.trim();
    const address = addressEl.value.trim();

    if (fullName.length < 3) {
      fullNameEl.classList.add("input-invalid");
      document.getElementById("errFullName").textContent = t("errName");
      valid = false;
    }
    if (guardianName.length < 3) {
      guardianEl.classList.add("input-invalid");
      document.getElementById("errGuardian").textContent = t("errGuardian");
      valid = false;
    }
    if (aadhaarDigits.length !== 12) {
      aadhaarEl.classList.add("input-invalid");
      document.getElementById("errAadhaar").textContent = t("errAadhaar");
      valid = false;
    }
    if (!/^[6-9]\d{9}$/.test(mobileDigits)) {
      mobileEl.classList.add("input-invalid");
      document.getElementById("errMobile").textContent = t("errMobile");
      valid = false;
    }
    if (!district) {
      districtEl.classList.add("input-invalid");
      document.getElementById("errDistrict").textContent = t("errDistrict");
      valid = false;
    }
    if (address.length < 5) {
      addressEl.classList.add("input-invalid");
      document.getElementById("errAddress").textContent = t("errAddress");
      valid = false;
    }
    if (docBoxes.length < 3) {
      document.getElementById("errDocs").textContent = t("errDocs");
      valid = false;
    }

    if (!valid) return;

    const apps = getApplications();
    const newId = generateUniqueId("MP2026", apps.map(a => a.id));
    const nowIso = new Date().toISOString();

    const record = {
      id: newId,
      serviceId: svc.id,
      serviceCode: svc.code,
      serviceNameEn: svc.nameEn,
      serviceNameHi: svc.nameHi,
      fee: svc.fee,
      sla: svc.sla,
      applicantName: fullName,
      guardianName: guardianName,
      aadhaarMask: "XXXX-XXXX-" + aadhaarDigits.slice(-4),
      samagraId: state.linkedVaultProfile ? state.linkedVaultProfile.samagraId : "",
      mobile: mobileDigits,
      district: district,
      address: address,
      docs: docBoxes.map(b => b.value),
      status: "Pending Kiosk Scrutiny",
      remarks: "Submitted online via MPOnline G2C Portal. Queued for Kiosk scrutiny.",
      verifyHash: "",
      submittedAt: nowIso,
      updatedAt: nowIso
    };

    apps.unshift(record);
    saveApplications(apps);
    appendAuditLog("Citizen_Portal", `Submitted ${record.id} (${record.serviceNameEn}, ${record.district})`);

    renderServicesTab();
    renderSampleChips();
    document.dispatchEvent(new CustomEvent("mpportal:dataChanged"));
    showToast(`${t("toastSubmitted")} ${newId}`);
    renderReceiptInModal(record);
  }

  function renderReceiptInModal(record) {
    const svcTitle = state.lang === "hi" ? record.serviceNameHi : record.serviceNameEn;
    const feeText = record.fee === 0 ? t("freeLabel") : `₹${record.fee}`;
    const body = document.getElementById("applyModalBody");

    body.innerHTML = `
      <div class="receipt-box">
        <div class="receipt-head">
          <div>
            <div style="font-size:0.78rem; font-weight:700; color:var(--saffron); text-transform:uppercase;">${escapeHtml(t("receiptSubtitle"))}</div>
            <h4 style="margin:2px 0 0; font-size:1.15rem; color:var(--navy);">${escapeHtml(t("receiptTitle"))}</h4>
          </div>
          <div style="text-align:right;">
            <div class="muted-meta" style="font-size:0.75rem;">Application ID</div>
            <div class="mono" style="font-size:1.15rem; font-weight:800; color:var(--navy);">${escapeHtml(record.id)}</div>
          </div>
        </div>

        <table class="receipt-table">
          <tbody>
            <tr><th>${escapeHtml(t("lblService"))}</th><td><strong>${escapeHtml(svcTitle)}</strong> <span class="mono">(${escapeHtml(record.serviceCode)})</span></td></tr>
            <tr><th>${escapeHtml(t("lblApplicant"))}</th><td>${escapeHtml(record.applicantName)}</td></tr>
            <tr><th>${escapeHtml(t("lblGuardian"))}</th><td>${escapeHtml(record.guardianName)}</td></tr>
            <tr><th>${escapeHtml(t("lblAadhaar"))}</th><td class="mono">${escapeHtml(record.aadhaarMask)}</td></tr>
            <tr><th>${escapeHtml(t("lblDistrict"))}</th><td>${escapeHtml(record.district)}</td></tr>
            <tr><th>${escapeHtml(t("lblFee"))}</th><td class="tabular">${escapeHtml(feeText)}</td></tr>
            <tr><th>${escapeHtml(t("slaLabel"))}</th><td class="tabular">${record.sla} ${escapeHtml(t("daysUnit"))}</td></tr>
            <tr><th>${escapeHtml(t("lblSubmitted"))}</th><td class="tabular">${escapeHtml(formatDateTime(record.submittedAt))}</td></tr>
            <tr><th>${escapeHtml(t("lblStatus"))}</th><td><span class="status-tag status-pending">${escapeHtml(formatStatusLabel(record.status))}</span></td></tr>
          </tbody>
        </table>

        <p class="muted-meta" style="margin:0;">
          Keep Application ID <strong class="mono">${escapeHtml(record.id)}</strong> safe to track live G2G workflow status or file CM Helpline 181 requests.
        </p>
      </div>

      <div class="modal-actions no-print">
        <button type="button" class="btn btn-primary" id="copyAppIdBtn">${escapeHtml(t("copyIdBtn"))}</button>
        <button type="button" class="btn btn-navy" id="printReceiptBtn">${escapeHtml(t("printReceiptBtn"))}</button>
        <button type="button" class="btn btn-outline" id="trackFromReceiptBtn">${escapeHtml(t("trackNowBtn"))}</button>
        <button type="button" class="btn btn-outline" id="closeReceiptBtn">${escapeHtml(t("closeBtn"))}</button>
      </div>
    `;

    document.getElementById("copyAppIdBtn").addEventListener("click", () => copyText(record.id));
    document.getElementById("printReceiptBtn").addEventListener("click", () => {
      document.getElementById("certModal").classList.remove("print-active");
      document.getElementById("applyModal").classList.add("print-active");
      window.print();
    });
    document.getElementById("trackFromReceiptBtn").addEventListener("click", () => {
      closeApplyModal();
      switchTab("track");
      document.getElementById("trackInput").value = record.id;
      renderTrackResult(record.id, false);
    });
    document.getElementById("closeReceiptBtn").addEventListener("click", closeApplyModal);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(`${t("toastCopied")} ${text}`);
      }).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(`${t("toastCopied")} ${text}`);
    } catch (e) {
      showToast(text);
    }
    document.body.removeChild(ta);
  }

  /* ========================================================================
     Tab 3: 4-Stage Visual Application Tracker & QR Digital Certificate
     ======================================================================== */
  function renderSampleChips() {
    const apps = getApplications();
    const container = document.getElementById("sampleChipsContainer");
    const chips = apps.slice(0, 6).map(app =>
      `<button type="button" class="chip-btn sample-id-chip" data-id="${escapeHtml(app.id)}">${escapeHtml(app.id)}</button>`
    ).join("");

    container.innerHTML = `<span class="sample-label">${escapeHtml(t("sampleTry"))}</span> ${chips}`;
    container.querySelectorAll(".sample-id-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        document.getElementById("trackInput").value = id;
        renderTrackResult(id, false);
      });
    });
  }

  function renderTrackResult(rawId, instant) {
    const query = (rawId || "").trim().toUpperCase();
    state.lastTrackedId = query;
    const area = document.getElementById("trackResultArea");

    if (!query) {
      area.innerHTML = `
        <div class="panel-card" style="text-align:center; padding:30px 20px;">
          <h3 class="card-heading">${escapeHtml(t("trackEmptyTitle"))}</h3>
          <p class="body-muted" style="margin:0;">${escapeHtml(t("trackEmptyDesc"))}</p>
        </div>
      `;
      return;
    }

    const executeRender = () => {
      const apps = getApplications();
      const record = apps.find(a => a.id.toUpperCase() === query);

      if (!record) {
        area.innerHTML = `
          <div class="panel-card" style="border-top:4px solid var(--red); text-align:center; padding:28px 20px;">
            <h3 style="margin:0 0 6px; color:var(--red);">${escapeHtml(t("trackNotFoundTitle"))} (${escapeHtml(query)})</h3>
            <p class="body-muted" style="margin:0;">${escapeHtml(t("trackNotFoundDesc"))}</p>
          </div>
        `;
        return;
      }

      const statusMeta = STATUS_MAP[record.status] || STATUS_MAP["Pending Kiosk Scrutiny"];
      const svcTitle = state.lang === "hi" ? record.serviceNameHi : record.serviceNameEn;
      const feeText = record.fee === 0 ? t("freeLabel") : `₹${record.fee}`;
      const isRejected = record.status === "Rejected";
      const isApproved = record.status === "Approved";

      function stepClass(stepIndex) {
        if (isRejected) return stepIndex < 4 ? "done" : "rejected";
        if (isApproved) return "done";
        if (stepIndex < statusMeta.step) return "done";
        if (stepIndex === statusMeta.step) return "current";
        return "";
      }

      const step4Title = isRejected ? t("step4RejectedTitle") : t("step4Title");
      const step4Sub = isRejected ? t("step4RejectedSub") : t("step4Sub");

      area.innerHTML = `
        <div class="panel-card">
          <div class="card-head-row">
            <div>
              <div class="mono muted-meta">${escapeHtml(record.id)} &middot; ${escapeHtml(record.serviceCode)}</div>
              <h3 class="card-heading" style="margin:2px 0 0; font-size:1.25rem;">${escapeHtml(svcTitle)}</h3>
            </div>
            <div class="toolbar-actions">
              <span class="status-tag ${statusMeta.cls}">${escapeHtml(formatStatusLabel(record.status))}</span>
              ${isApproved ? `<button type="button" class="btn btn-primary" id="openCertBtn">${escapeHtml(t("downloadCertBtn"))}</button>` : ""}
            </div>
          </div>

          <div class="stepper" aria-label="Application Processing Stages">
            <div class="step-node ${stepClass(1)}">
              <div class="step-head">
                <span class="step-num">${stepClass(1) === "done" ? "&#10003;" : "1"}</span>
                <span class="step-title">${escapeHtml(t("step1Title"))}</span>
              </div>
              <span class="step-sub">${escapeHtml(t("step1Sub"))}</span>
            </div>
            <div class="step-node ${stepClass(2)}">
              <div class="step-head">
                <span class="step-num">${stepClass(2) === "done" ? "&#10003;" : "2"}</span>
                <span class="step-title">${escapeHtml(t("step2Title"))}</span>
              </div>
              <span class="step-sub">${escapeHtml(t("step2Sub"))}</span>
            </div>
            <div class="step-node ${stepClass(3)}">
              <div class="step-head">
                <span class="step-num">${stepClass(3) === "done" ? "&#10003;" : "3"}</span>
                <span class="step-title">${escapeHtml(t("step3Title"))}</span>
              </div>
              <span class="step-sub">${escapeHtml(t("step3Sub"))}</span>
            </div>
            <div class="step-node ${stepClass(4)}">
              <div class="step-head">
                <span class="step-num">${isRejected ? "&#10005;" : (isApproved ? "&#10003;" : "4")}</span>
                <span class="step-title">${escapeHtml(step4Title)}</span>
              </div>
              <span class="step-sub">${escapeHtml(step4Sub)}</span>
            </div>
          </div>

          <div class="details-grid">
            <div class="detail-cell"><span>${escapeHtml(t("lblApplicant"))}</span><strong>${escapeHtml(record.applicantName)}</strong></div>
            <div class="detail-cell"><span>${escapeHtml(t("lblGuardian"))}</span><strong>${escapeHtml(record.guardianName)}</strong></div>
            <div class="detail-cell"><span>${escapeHtml(t("lblDistrict"))}</span><strong>${escapeHtml(record.district)}</strong></div>
            <div class="detail-cell"><span>${escapeHtml(t("lblAadhaar"))}</span><strong class="mono">${escapeHtml(record.aadhaarMask)}</strong></div>
            <div class="detail-cell"><span>${escapeHtml(t("lblFee"))}</span><strong class="tabular">${escapeHtml(feeText)}</strong></div>
            <div class="detail-cell"><span>${escapeHtml(t("lblSubmitted"))}</span><strong class="tabular">${escapeHtml(formatDateTime(record.submittedAt))}</strong></div>
            <div class="detail-cell" style="grid-column:1 / -1;">
              <span>${escapeHtml(t("lblRemarks"))}</span>
              <strong>${escapeHtml(record.remarks || "-")}</strong>
            </div>
          </div>
        </div>
      `;

      if (isApproved) {
        document.getElementById("openCertBtn").addEventListener("click", () => {
          openCertificateModal(record);
        });
      }
    };

    if (instant) {
      executeRender();
      return;
    }

    area.innerHTML = `<div class="panel-card"><div class="spinner-row"><span class="spinner"></span><span>Fetching live status for ${escapeHtml(query)}...</span></div></div>`;
    setTimeout(executeRender, 240);
  }

  function openCertificateModal(record) {
    const svcTitle = state.lang === "hi" ? record.serviceNameHi : record.serviceNameEn;
    const hash = record.verifyHash || computeVerifyHash(record);
    const qrPayload = `MP-CERT:${record.id}|${record.applicantName}|${record.district}|${hash}`;
    const qrSvg = generateQrSvg(qrPayload, 96);

    const body = document.getElementById("certModalBody");
    body.innerHTML = `
      <div class="cert-frame">
        <div class="cert-title">
          <svg width="46" height="46" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <circle cx="32" cy="32" r="28" stroke="#0B2F5B" stroke-width="2.5" fill="#FFF4EC"/>
            <path d="M32 14L36 24H28L32 14Z" fill="#E65100"/>
            <rect x="20" y="26" width="24" height="16" rx="2" fill="#0B2F5B"/>
            <path d="M24 31H40M24 36H34" stroke="#FFFFFF" stroke-width="2"/>
          </svg>
          <div style="font-size:0.85rem; font-weight:700; color:var(--saffron); margin-top:4px;">GOVERNMENT OF MADHYA PRADESH &middot; e-DISTRICT PORTAL</div>
          <h4>${escapeHtml(svcTitle)}</h4>
          <div class="mono muted-meta">Certificate No: MP-CERT-${escapeHtml(record.id)}</div>
        </div>

        <p style="font-size:0.95rem; line-height:1.65;">
          This is to certify that <strong>${escapeHtml(record.applicantName)}</strong>, Son/Daughter/Spouse of <strong>${escapeHtml(record.guardianName)}</strong>,
          resident of <strong>${escapeHtml(record.address)}</strong>, District <strong>${escapeHtml(record.district)}</strong> (Madhya Pradesh),
          has been duly verified through MPOnline Kiosk Scrutiny and Tehsildar Approval and is hereby issued this <strong>${escapeHtml(record.serviceNameEn)}</strong>.
        </p>

        <table class="receipt-table">
          <tbody>
            <tr><th>Application Reference ID</th><td class="mono"><strong>${escapeHtml(record.id)}</strong></td></tr>
            <tr><th>Samagra / Aadhaar Reference</th><td class="mono">${escapeHtml(record.aadhaarMask)}</td></tr>
            <tr><th>Issuing District</th><td>${escapeHtml(record.district)}, Madhya Pradesh</td></tr>
            <tr><th>Verification Hash</th><td class="mono">${escapeHtml(hash)}</td></tr>
            <tr><th>Digital Approval Timestamp</th><td class="tabular">${escapeHtml(formatDateTime(record.updatedAt || record.submittedAt))}</td></tr>
          </tbody>
        </table>

        <div class="cert-footer">
          <div style="display:flex; align-items:center; gap:12px;">
            <div class="qr-box">${qrSvg}</div>
            <div class="muted-meta" style="font-size:0.78rem;">
              <strong style="color:var(--navy);">Scan QR to Verify</strong><br/>
              <span class="mono">${escapeHtml(hash)}</span>
            </div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:0.875rem; font-weight:800; color:var(--green);">&#10003; Digitally Signed &amp; Sealed</div>
            <div style="font-size:0.85rem; font-weight:700; color:var(--navy);">Tehsildar / Issuing Authority</div>
            <div class="muted-meta" style="font-size:0.78rem;">District ${escapeHtml(record.district)}, Govt. of M.P.</div>
          </div>
        </div>
      </div>

      <div class="modal-actions no-print">
        <button type="button" class="btn btn-navy" id="printCertBtn">${escapeHtml(t("printReceiptBtn"))}</button>
        <button type="button" class="btn btn-outline" id="closeCertBtn2">${escapeHtml(t("closeBtn"))}</button>
      </div>
    `;

    document.getElementById("printCertBtn").addEventListener("click", () => {
      document.getElementById("applyModal").classList.remove("print-active");
      document.getElementById("certModal").classList.add("print-active");
      window.print();
    });
    document.getElementById("closeCertBtn2").addEventListener("click", closeCertModal);
    document.getElementById("certModal").classList.add("open");
  }

  function closeCertModal() {
    document.getElementById("certModal").classList.remove("open", "print-active");
  }

  /* ========================================================================
     Tab 4: Citizen Grievance Redressal (CM Helpline 181 Style)
     ======================================================================== */
  function renderGrievanceList() {
    const list = getGrievances();
    document.getElementById("grvCountBadge").textContent = String(list.length);
    const area = document.getElementById("grievanceListArea");

    if (list.length === 0) {
      area.innerHTML = `<p class="body-muted">${escapeHtml(t("grvEmptyMsg"))}</p>`;
      return;
    }

    area.innerHTML = list.map(g => {
      const isResolved = g.status === "Resolved";
      return `
        <div class="grievance-item">
          <div class="card-head-row">
            <strong class="mono" style="color:var(--navy);">${escapeHtml(g.ticketId)} &middot; Ref: ${escapeHtml(g.appId)}</strong>
            <span class="status-tag ${isResolved ? "status-approved" : "status-verification"}">${escapeHtml(isResolved ? t("grvResolved") : t("grvOpen"))}</span>
          </div>
          <div style="font-weight:700; font-size:0.9rem;">${escapeHtml(g.category)} &mdash; ${escapeHtml(g.citizenName)}</div>
          <p class="body-muted" style="margin:0; font-size:0.85rem;">${escapeHtml(g.description)}</p>
          <div class="muted-meta" style="font-size:0.8rem;">
            <strong>${escapeHtml(t("lblRemarks"))}:</strong> ${escapeHtml(g.resolutionRemarks)}
          </div>
        </div>
      `;
    }).join("");
  }

  function handleGrievanceSubmit(e) {
    e.preventDefault();
    const appIdEl = document.getElementById("grvAppId");
    const nameEl = document.getElementById("grvName");
    const mobileEl = document.getElementById("grvMobile");
    const catEl = document.getElementById("grvCategory");
    const descEl = document.getElementById("grvDesc");

    [appIdEl, nameEl, mobileEl, catEl, descEl].forEach(el => el.classList.remove("input-invalid"));
    ["errGrvAppId", "errGrvName", "errGrvMobile", "errGrvCategory", "errGrvDesc"].forEach(id => {
      document.getElementById(id).textContent = "";
    });

    const appId = appIdEl.value.trim().toUpperCase();
    const name = nameEl.value.trim();
    const mobile = mobileEl.value.replace(/\D/g, "");
    const category = catEl.value;
    const desc = descEl.value.trim();

    let valid = true;
    if (!/^MP2026\d{4}$/.test(appId)) {
      appIdEl.classList.add("input-invalid");
      document.getElementById("errGrvAppId").textContent = t("errGrvAppId");
      valid = false;
    }
    if (name.length < 3) {
      nameEl.classList.add("input-invalid");
      document.getElementById("errGrvName").textContent = t("errName");
      valid = false;
    }
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      mobileEl.classList.add("input-invalid");
      document.getElementById("errGrvMobile").textContent = t("errMobile");
      valid = false;
    }
    if (!category) {
      catEl.classList.add("input-invalid");
      document.getElementById("errGrvCategory").textContent = t("errGrvCategory");
      valid = false;
    }
    if (desc.length < 10) {
      descEl.classList.add("input-invalid");
      document.getElementById("errGrvDesc").textContent = t("errGrvDesc");
      valid = false;
    }

    if (!valid) return;

    const list = getGrievances();
    const ticketId = generateUniqueId("GRV2026", list.map(x => x.ticketId));
    const nowIso = new Date().toISOString();

    list.unshift({
      ticketId: ticketId,
      appId: appId,
      citizenName: name,
      mobile: mobile,
      category: category,
      description: desc,
      status: "Open",
      resolutionRemarks: "Registered on CM Helpline 181. Pending Tehsildar review.",
      createdAt: nowIso,
      updatedAt: nowIso
    });

    saveGrievances(list);
    appendAuditLog("CM_Helpline_181", `Filed ${ticketId} linked to ${appId} (${category})`);
    document.getElementById("grievanceForm").reset();
    renderGrievanceList();
    document.dispatchEvent(new CustomEvent("mpportal:dataChanged"));
    showToast(`${t("toastGrvSubmitted")} ${ticketId}`);
  }

  /* ========================================================================
     Navigation, Language, Font Resizer & High Contrast
     ======================================================================== */
  function switchTab(tabKey) {
    state.activeTab = tabKey;
    document.querySelectorAll(".nav-tab-btn").forEach(btn => {
      btn.setAttribute("aria-selected", btn.getAttribute("data-tab") === tabKey ? "true" : "false");
    });
    document.querySelectorAll(".tab-panel").forEach(panel => {
      panel.classList.toggle("active", panel.id === "panel-" + tabKey);
    });

    if (tabKey === "services") renderServicesTab();
    if (tabKey === "vault") renderVaultEmptyOrProfile();
    if (tabKey === "track") {
      renderSampleChips();
      renderTrackResult(state.lastTrackedId, true);
    }
    if (tabKey === "grievance") renderGrievanceList();
    if (tabKey === "admin") document.dispatchEvent(new CustomEvent("mpportal:adminTabOpened"));
  }

  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang === "hi" ? "hi" : "en";

    document.getElementById("langEnBtn").classList.toggle("active", lang === "en");
    document.getElementById("langEnBtn").setAttribute("aria-pressed", lang === "en" ? "true" : "false");
    document.getElementById("langHiBtn").classList.toggle("active", lang === "hi");
    document.getElementById("langHiBtn").setAttribute("aria-pressed", lang === "hi" ? "true" : "false");

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (I18N[lang][key] !== undefined) {
        if (key.startsWith("model") || key.startsWith("negpItem")) {
          el.innerHTML = I18N[lang][key].replace(/^([^:]+:)/, "<strong>$1</strong>");
        } else {
          el.textContent = I18N[lang][key];
        }
      }
    });

    document.getElementById("vaultInput").placeholder = t("vaultPlaceholder");
    document.getElementById("trackInput").placeholder = t("trackPlaceholder");
    document.getElementById("adminSearch").placeholder = t("adminSearchPlaceholder");

    renderTicker();
    renderServicesTab();
    renderVaultEmptyOrProfile();
    renderSampleChips();
    renderTrackResult(state.lastTrackedId, true);
    renderGrievanceList();
    document.dispatchEvent(new CustomEvent("mpportal:languageChanged"));
  }

  function setFontSize(px) {
    state.fontSizePx = Math.max(14, Math.min(18, px));
    document.documentElement.style.fontSize = state.fontSizePx + "px";
    document.getElementById("fontDecBtn").classList.toggle("active", state.fontSizePx === 14);
    document.getElementById("fontResetBtn").classList.toggle("active", state.fontSizePx === 16);
    document.getElementById("fontIncBtn").classList.toggle("active", state.fontSizePx === 18);
  }

  function toggleHighContrast() {
    state.highContrast = !state.highContrast;
    document.documentElement.classList.toggle("high-contrast", state.highContrast);
    const btn = document.getElementById("contrastToggleBtn");
    btn.classList.toggle("active", state.highContrast);
    btn.setAttribute("aria-pressed", state.highContrast ? "true" : "false");
  }

  /* Expose Shared Namespace for admin.js */
  window.MPPortal = {
    DISTRICTS: DISTRICTS,
    STATUS_MAP: STATUS_MAP,
    t: t,
    getLang: () => state.lang,
    escapeHtml: escapeHtml,
    formatDateTime: formatDateTime,
    formatStatusLabel: formatStatusLabel,
    showToast: showToast,
    computeVerifyHash: computeVerifyHash,
    getApplications: getApplications,
    saveApplications: saveApplications,
    getGrievances: getGrievances,
    saveGrievances: saveGrievances,
    getAuditLogs: getAuditLogs,
    appendAuditLog: appendAuditLog,
    resetAllDemoData: resetAllDemoData,
    jumpToTracker: (id) => {
      switchTab("track");
      document.getElementById("trackInput").value = id;
      renderTrackResult(id, false);
    },
    refreshCitizenViews: () => {
      renderServicesTab();
      renderSampleChips();
      renderGrievanceList();
      if (state.lastTrackedId) renderTrackResult(state.lastTrackedId, true);
    }
  };

  function init() {
    getApplications();
    getGrievances();
    getAuditLogs();
    renderTicker();
    renderServicesTab();
    renderVaultEmptyOrProfile();
    renderSampleChips();
    renderTrackResult("", true);
    renderGrievanceList();

    document.querySelectorAll(".nav-tab-btn").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
    });

    document.getElementById("jumpToVaultBtn").addEventListener("click", () => switchTab("vault"));
    document.getElementById("langEnBtn").addEventListener("click", () => applyLanguage("en"));
    document.getElementById("langHiBtn").addEventListener("click", () => applyLanguage("hi"));
    document.getElementById("fontDecBtn").addEventListener("click", () => setFontSize(14));
    document.getElementById("fontResetBtn").addEventListener("click", () => setFontSize(16));
    document.getElementById("fontIncBtn").addEventListener("click", () => setFontSize(18));
    document.getElementById("contrastToggleBtn").addEventListener("click", toggleHighContrast);

    document.getElementById("vaultForm").addEventListener("submit", e => {
      e.preventDefault();
      lookupSamagraProfile(document.getElementById("vaultInput").value);
    });
    document.querySelectorAll(".vault-demo-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        const sid = btn.getAttribute("data-samagra");
        document.getElementById("vaultInput").value = sid;
        lookupSamagraProfile(sid);
      });
    });

    document.getElementById("trackForm").addEventListener("submit", e => {
      e.preventDefault();
      renderTrackResult(document.getElementById("trackInput").value, false);
    });

    const grvMobile = document.getElementById("grvMobile");
    grvMobile.addEventListener("input", () => {
      grvMobile.value = grvMobile.value.replace(/\D/g, "").slice(0, 10);
    });
    document.getElementById("grievanceForm").addEventListener("submit", handleGrievanceSubmit);

    document.getElementById("closeApplyModal").addEventListener("click", closeApplyModal);
    document.getElementById("closeCertModal").addEventListener("click", closeCertModal);
    document.getElementById("applyModal").addEventListener("click", e => {
      if (e.target.id === "applyModal") closeApplyModal();
    });
    document.getElementById("certModal").addEventListener("click", e => {
      if (e.target.id === "certModal") closeCertModal();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        closeApplyModal();
        closeCertModal();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
