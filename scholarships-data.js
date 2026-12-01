/**
 * Abroad Scholarships - Comprehensive Global Scholarship Database
 * Verified international scholarship opportunities with official Ministry announcements.
 * Serves as both client data model and direct fallback when operating offline or via file:// protocol.
 */

const SCHOLARSHIPS_DATA = [
  {
    id: "chevening-uk-2026",
    title: "Chevening UK Government Scholarships 2026/2027",
    host: "Foreign, Commonwealth & Development Office (FCDO) & UK Partner Universities",
    officialMinistry: "Foreign, Commonwealth & Development Office (FCDO), United Kingdom",
    announcementNotice: "UK-FCDO-CHEV-2026/27",
    announcementDate: "2026-08-05",
    applicationOpenDate: "2026-08-05",
    deadline: "2026-11-03",
    academicYear: "2026/2027",
    country: "United Kingdom",
    countryCode: "GB",
    flagEmoji: "🇬🇧",
    degrees: ["Master"],
    fundingType: "Fully Funded",
    annualValueUSD: 45000,
    monthlyStipend: "£1,400 - £1,750 / month",
    fields: ["Computer Science & AI", "Business & Finance", "Engineering & Tech", "Social Sciences & Policy", "Medicine & Health", "Environmental Sciences"],
    status: "Open",
    ieltsRequirement: "Required (6.5+ or university offer condition)",
    gpaRequirement: "Equivalent to UK 2:1 honours degree (approx 3.3/4.0 or 70%)",
    workExperience: "Minimum 2 years (2,800 hours)",
    featured: true,
    acceptanceRate: "2.8%",
    overview: "Chevening is the UK government's international awards programme. Funded by the Foreign, Commonwealth and Development Office and partner organisations, we offer awards to study in the UK for one year on a fully funded master's degree course.",
    benefits: [
      "Full university tuition fees covered for any approved 1-year Master's degree",
      "A monthly living allowance (stipend) calibrated for London and outside London",
      "Economy class return flights to and from the United Kingdom",
      "Arrival allowance, departure allowance, and travel grant to attend Chevening events",
      "Full UK Student Visa application fee reimbursement and TB test fee contribution"
    ],
    eligibility: [
      "Citizen of a Chevening-eligible country or territory",
      "Hold an undergraduate degree equivalent to an upper second-class 2:1 honours degree",
      "Have at least two years' (equivalent to 2,800 hours) eligible work experience",
      "Return to your country of citizenship for a minimum of two years after your award ends",
      "Apply to three different eligible UK university courses and receive an unconditional offer from at least one"
    ],
    documents: [
      "Valid international passport",
      "Official academic transcripts and bachelor's degree certificate",
      "Two professional or academic recommendation letters",
      "Four 500-word essays: Leadership & Influence, Relationship Building, Studying in the UK, Career Plan",
      "Unconditional UK university offer letter (by July of award year)"
    ],
    applicationSteps: [
      "Create an account on the official Chevening online application system before the deadline.",
      "Complete the eligibility questionnaire and submit 4 targeted leadership essays.",
      "Apply independently to 3 selected Master's courses at UK universities.",
      "Shortlisted candidates will be invited to an in-person interview at the British Embassy / High Commission.",
      "Submit reference letters and educational documents, then receive final award letter."
    ],
    officialUrl: "https://www.chevening.org/scholarships/",
    nextCycleAdvisory: "Annual intake opens August each year. Prepare essays in advance."
  },
  {
    id: "commonwealth-uk-2026",
    title: "Commonwealth Master's & PhD Scholarships (UK)",
    host: "Commonwealth Scholarship Commission (CSC) & UK Partner Universities",
    officialMinistry: "Foreign, Commonwealth & Development Office (FCDO) & CSC UK",
    announcementNotice: "CSC-UK-COMM-2026",
    announcementDate: "2026-08-15",
    applicationOpenDate: "2026-09-01",
    deadline: "2026-12-15",
    academicYear: "2026/2027",
    country: "United Kingdom",
    countryCode: "GB",
    flagEmoji: "🇬🇧",
    degrees: ["Master", "PhD"],
    fundingType: "Fully Funded",
    annualValueUSD: 44000,
    monthlyStipend: "£1,347 / month (or £1,652 in London)",
    fields: ["Engineering & Tech", "Medicine & Health", "Computer Science & AI", "Social Sciences & Policy", "Natural Sciences"],
    status: "Open",
    ieltsRequirement: "IELTS 6.5+ or UK University English certification",
    gpaRequirement: "First class honours (70%+) or upper second class (2:1)",
    workExperience: "Not mandatory; demonstrated development impact",
    featured: true,
    acceptanceRate: "3.5%",
    overview: "Commonwealth Scholarships are funded by the UK Foreign, Commonwealth & Development Office (FCDO) for talented and motivated individuals from Commonwealth countries to gain the skills required for sustainable development.",
    benefits: [
      "Approved airfare from your home country to the UK and return flight",
      "Approved tuition fees paid in full directly to the university",
      "Stipend (living allowance) at the rate of £1,347 per month, or £1,652 per month for London universities",
      "Warm clothing allowance where applicable, study travel grant, and thesis grant"
    ],
    eligibility: [
      "Citizen of or permanent resident in an eligible Commonwealth country",
      "Hold a first degree of at least upper second class (2:1) honours standard",
      "Unable to afford to study in the UK without this scholarship",
      "Provide a detailed development impact statement"
    ],
    documents: [
      "Proof of Commonwealth citizenship",
      "Full academic transcripts and degree certificate",
      "Two confidential references submitted directly by referees",
      "Development Impact Plan aligned with UN Sustainable Development Goals"
    ],
    applicationSteps: [
      "Apply via a National Nominating Agency, University, or Selected NGO.",
      "Submit online application using CSC Electronic Application System (EAS).",
      "Nominating agency ranks candidates and forwards dossier to CSC in London.",
      "Final selection confirmed by CSC board in April."
    ],
    officialUrl: "https://cscuk.fcdo.gov.uk/scholarships/",
    nextCycleAdvisory: "Applications open September annually via EAS portal."
  },
  {
    id: "gates-cambridge-uk",
    title: "Gates Cambridge Scholarship 2026/2027",
    host: "University of Cambridge & Bill and Melinda Gates Foundation",
    officialMinistry: "Gates Cambridge Trust, University of Cambridge",
    announcementNotice: "CAM-GATES-2026/27",
    announcementDate: "2026-09-01",
    applicationOpenDate: "2026-09-01",
    deadline: "2026-12-03",
    academicYear: "2026/2027",
    country: "United Kingdom",
    countryCode: "GB",
    flagEmoji: "🇬🇧",
    degrees: ["Master", "PhD"],
    fundingType: "Fully Funded",
    annualValueUSD: 60000,
    monthlyStipend: "£20,000 / year (£1,666 / month)",
    fields: ["Computer Science & AI", "Medicine & Health", "Natural Sciences", "Engineering & Tech", "Social Sciences & Policy"],
    status: "Open",
    ieltsRequirement: "IELTS Academic 7.5 (minimum 7.0 per element) or TOEFL 110",
    gpaRequirement: "Equivalent to a first-class single honours degree (approx 3.8 - 4.0 GPA)",
    workExperience: "Outstanding academic record and clear commitment to improving lives of others",
    featured: true,
    acceptanceRate: "1.5%",
    overview: "Gates Cambridge Scholarships are prestigious, competitive full-cost awards for graduate study in any subject available at the University of Cambridge, established through a $210 million donation from the Bill & Melinda Gates Foundation.",
    benefits: [
      "The University Composition Fee at Cambridge at the appropriate student rate",
      "A maintenance allowance for a single student (£20,000 per year at current rates)",
      "One economy single airfare at both the beginning and end of the course",
      "Inbound visa costs and Immigration Health Surcharge costs covered",
      "Discretionary funding: Academic development funding up to £2,000, family allowance up to £11,600"
    ],
    eligibility: [
      "Citizen of any country outside the United Kingdom",
      "Applying to pursue a full-time residential PhD, MSc, MLitt, or 1-year postgraduate course at Cambridge",
      "Demonstrate outstanding intellectual ability, leadership capacity, and commitment to improving the lives of others"
    ],
    documents: [
      "Standard Cambridge University graduate application form",
      "Gates Cambridge Statement (approx 500 words explaining match with scholarship criteria)",
      "Research proposal (for PhD and research Master's applicants)",
      "Two academic references for Cambridge admission + one dedicated Gates Cambridge reference",
      "Curriculum Vitae and full academic transcripts"
    ],
    applicationSteps: [
      "Apply for admission to a Cambridge graduate course via Postgraduate Applicant Portal.",
      "Check the box indicating you wish to be considered for a Gates Cambridge Scholarship.",
      "Complete the dedicated Gates Cambridge essay and reference section.",
      "Departmental ranking followed by virtual panel interview."
    ],
    officialUrl: "https://www.gatescambridge.org/",
    nextCycleAdvisory: "Intl round deadline early December; US citizens round early October."
  },
  {
    id: "rhodes-oxford-uk",
    title: "The Rhodes Scholarship at Oxford University",
    host: "The Rhodes Trust & University of Oxford, United Kingdom",
    officialMinistry: "The Rhodes Trust, Oxford",
    announcementNotice: "OX-RHODES-2026",
    announcementDate: "2026-06-01",
    applicationOpenDate: "2026-06-01",
    deadline: "2026-10-01",
    academicYear: "2026/2027",
    country: "United Kingdom",
    countryCode: "GB",
    flagEmoji: "🇬🇧",
    degrees: ["Master", "PhD"],
    fundingType: "Fully Funded",
    annualValueUSD: 68000,
    monthlyStipend: "£19,092 / year (£1,591 / month)",
    fields: ["Computer Science & AI", "Social Sciences & Policy", "Medicine & Health", "Humanities & Arts", "Natural Sciences"],
    status: "Expired",
    ieltsRequirement: "IELTS 7.5 or TOEFL 110 (Oxford University requirement)",
    gpaRequirement: "First Class Honours or GPA 3.7+ / 4.0",
    workExperience: "Demonstrated character, leadership, and athletic/community vigor",
    featured: true,
    acceptanceRate: "0.9%",
    overview: "The Rhodes Scholarship is the oldest and perhaps most prestigious international scholarship programme, enabling outstanding young people from around the world to study at the University of Oxford.",
    benefits: [
      "All Oxford University and college fees fully covered",
      "Annual stipend of £19,092 per year paid directly to the scholar",
      "Economy class airfare to Oxford at start of scholarship and return flight upon completion",
      "Student visa fees and associated International Health Surcharge (IHS)"
    ],
    eligibility: [
      "Citizen of an eligible Rhodes constituency",
      "Age between 18 and 24 (or under 27 with completed undergraduate degree)",
      "Completed undergraduate degree with First Class or equivalent standing",
      "Exceptional leadership qualities and moral character"
    ],
    documents: [
      "Official university transcripts",
      "Curriculum Vitae",
      "Personal Statement of 1,000 words",
      "5 to 8 recommendation letters (academic and character)",
      "Birth certificate or passport confirming age"
    ],
    applicationSteps: [
      "Submit online application via the Rhodes Trust constituency portal.",
      "Regional screening committees select longlisted candidates.",
      "Social cocktail and rigorous final in-person interview with Rhodes Committee.",
      "Winners receive formal election letter and apply for Oxford college admission."
    ],
    officialUrl: "https://www.rhodeshouse.ox.ac.uk/scholarships/the-rhodes-scholarship/",
    nextCycleAdvisory: "Official 2027/2028 cycle opens June 1, 2027. Applications closed for current 2026 cycle."
  },
  {
    id: "great-scholarships-uk",
    title: "GREAT Scholarships UK 2026/2027",
    host: "British Council, UK Government's GREAT Britain Campaign & 49 UK Universities",
    officialMinistry: "British Council & UK Department for Education",
    announcementNotice: "BC-GREAT-2026/27",
    announcementDate: "2026-10-15",
    applicationOpenDate: "2026-10-20",
    deadline: "2027-05-31",
    academicYear: "2026/2027",
    country: "United Kingdom",
    countryCode: "GB",
    flagEmoji: "🇬🇧",
    degrees: ["Master"],
    fundingType: "Partial Funded",
    annualValueUSD: 13000,
    monthlyStipend: "£10,000 tuition fee waiver direct credit",
    fields: ["Business & Finance", "Engineering & Tech", "Social Sciences & Policy", "Environmental Sciences", "Computer Science & AI"],
    status: "Open",
    ieltsRequirement: "IELTS 6.5 (or waiver according to university offer)",
    gpaRequirement: "Equivalent to UK 2:1 undergraduate degree (60% - 70%+)",
    workExperience: "Not required",
    featured: false,
    acceptanceRate: "7.5%",
    overview: "GREAT Scholarships offer students from 15 eligible countries the opportunity to have £10,000 towards their tuition fees for a wide range of one-year taught postgraduate courses across 49 participating UK universities.",
    benefits: [
      "£10,000 direct tuition fee reduction on 1-year postgraduate master's course",
      "Official recognition as a GREAT Scholar by the British Council",
      "Networking events and welcome reception in London organized by British Council"
    ],
    eligibility: [
      "Citizen of an eligible country (including Pakistan, India, Nigeria, Bangladesh, Egypt, Indonesia, Ghana, Turkey)",
      "Undergraduate degree that enables entry into a UK postgraduate programme",
      "Hold an active offer from a participating UK higher education institution"
    ],
    documents: [
      "University offer letter for eligible master's program",
      "Completed university GREAT scholarship application form",
      "Academic transcripts and personal statement"
    ],
    applicationSteps: [
      "Apply for an eligible Master's program at a participating UK university.",
      "Upon receiving conditional or unconditional offer, submit the university's GREAT application.",
      "University selects scholars and notifies British Council by June."
    ],
    officialUrl: "https://study-uk.britishcouncil.org/scholarships-funding/great-scholarships",
    nextCycleAdvisory: "Deadlines vary by university between March and May 2027."
  },
  {
    id: "daad-helmut-schmidt-germany",
    title: "DAAD Helmut-Schmidt-Programme (Public Policy & Good Governance)",
    host: "DAAD & Leading German Universities (Passau, Erfurt, Duisburg-Essen, Osnabrück)",
    officialMinistry: "German Academic Exchange Service (DAAD) & Federal Foreign Office",
    announcementNotice: "DAAD-PPGG-50015559",
    announcementDate: "2026-05-01",
    applicationOpenDate: "2026-06-01",
    deadline: "2026-07-31",
    academicYear: "2026/2027",
    country: "Germany",
    countryCode: "DE",
    flagEmoji: "🇩🇪",
    degrees: ["Master"],
    fundingType: "Fully Funded",
    annualValueUSD: 36000,
    monthlyStipend: "€934 / month",
    fields: ["Social Sciences & Policy", "Business & Finance", "International Development"],
    status: "Expired",
    ieltsRequirement: "IELTS 6.5 or TOEFL iBT 88+ (German not required for English tracks)",
    gpaRequirement: "Above-average bachelor's degree (top 30% of graduating class)",
    workExperience: "Relevant internship or public sector / NGO work experience preferred",
    featured: true,
    acceptanceRate: "4.5%",
    overview: "The Helmut-Schmidt-Programme supports future leaders from developing countries who want to promote democracy and social justice in their home countries through Master's degrees in public policy and governance.",
    benefits: [
      "Exemption from tuition fees at selected prestigious German institutions",
      "Monthly scholarship payment of €934 per month",
      "Contributions to German health, accident, and personal liability insurance",
      "Appropriate travel allowance from your home country to Germany and back",
      "Free 6-month preparatory German language course in Germany"
    ],
    eligibility: [
      "Graduates from developing and emerging countries with a first university degree",
      "Bachelor's degree completed no more than six years before application date",
      "Relevant academic background in political science, economics, law, administration, or sociology"
    ],
    documents: [
      "DAAD application form signed",
      "Europass style CV with detailed academic and professional history",
      "Hand-signed letter of motivation (max 2 pages)",
      "Certified degree diploma and transcripts with official translations",
      "Two letters of recommendation"
    ],
    applicationSteps: [
      "Select up to two master's degree courses from participating German university list.",
      "Submit documents via university application portal during application window (June 1 - July 31).",
      "Selection committee evaluates between October and December."
    ],
    officialUrl: "https://www.daad.de/en/study-and-research-in-germany/scholarships/",
    nextCycleAdvisory: "Application window is June 1 to July 31 annually. The 2026 call is closed; 2027 call opens June 1, 2027."
  },
  {
    id: "daad-epos-germany",
    title: "DAAD EPOS Postgraduate Courses for Developing Countries",
    host: "German Academic Exchange Service (DAAD) & German Research Universities",
    officialMinistry: "Federal Ministry for Economic Cooperation and Development (BMZ) & DAAD",
    announcementNotice: "DAAD-EPOS-BMZ-2026",
    announcementDate: "2026-07-01",
    applicationOpenDate: "2026-08-01",
    deadline: "2026-12-15",
    academicYear: "2026/2027",
    country: "Germany",
    countryCode: "DE",
    flagEmoji: "🇩🇪",
    degrees: ["Master", "PhD"],
    fundingType: "Fully Funded",
    annualValueUSD: 38000,
    monthlyStipend: "Master: €934 | PhD: €1,300 / month",
    fields: ["Engineering & Tech", "Environmental Sciences", "Medicine & Health", "Business & Finance", "Social Sciences & Policy"],
    status: "Open",
    ieltsRequirement: "IELTS 6.0 - 6.5 or TOEFL 80+",
    gpaRequirement: "Upper 30% of bachelor class (German equivalent 2.5 or better)",
    workExperience: "At least 2 years of relevant professional experience required",
    featured: true,
    acceptanceRate: "5.2%",
    overview: "DAAD EPOS enables foreign graduates from developing countries from all disciplines with at least two years' professional experience to take a postgraduate or Master's degree at state-recognized German universities.",
    benefits: [
      "Full tuition waiver for the complete master or doctoral course",
      "Monthly payments of €934 for graduates or €1,300 for doctoral candidates",
      "Payments towards health, accident and personal liability insurance",
      "Travel allowance and one-off study allowance"
    ],
    eligibility: [
      "Citizens of developing countries listed on OECD-DAC list",
      "At least 2 years of professional work experience in relevant sector",
      "Academic degrees completed no longer than 6 years ago"
    ],
    documents: [
      "Signed DAAD application form",
      "Hand-signed Europass CV",
      "Letter of Motivation with clear personal and career incentives",
      "Official letters of recommendation from current employer",
      "Academic transcripts and degree certificate"
    ],
    applicationSteps: [
      "Choose an EPOS-eligible degree course from the official DAAD booklet.",
      "Apply directly to the respective German university.",
      "University nominates selected candidates to DAAD."
    ],
    officialUrl: "https://www.daad.de/en/information-services-for-higher-education-institutions/further-information-on-daad-programmes/epos/",
    nextCycleAdvisory: "Deadlines vary by program between August and December 2026."
  },
  {
    id: "deutschlandstipendium-germany",
    title: "Deutschlandstipendium National Scholarship Programme",
    host: "German Federal Government & Participating German Public Universities",
    officialMinistry: "Federal Ministry of Education and Research (BMBF), Germany",
    announcementNotice: "BMBF-DSTIP-2026",
    announcementDate: "2026-06-15",
    applicationOpenDate: "2026-07-01",
    deadline: "2026-10-31",
    academicYear: "2026/2027",
    country: "Germany",
    countryCode: "DE",
    flagEmoji: "🇩🇪",
    degrees: ["Bachelor", "Master"],
    fundingType: "Partial Funded",
    annualValueUSD: 4500,
    monthlyStipend: "€300 / month (tax-free, non-repayable)",
    fields: ["Computer Science & AI", "Engineering & Tech", "Business & Finance", "Medicine & Health", "Natural Sciences"],
    status: "Closing Soon",
    ieltsRequirement: "Language certificate accepted by host university (German or English)",
    gpaRequirement: "Excellent grades in high school (for Bachelor) or bachelor (for Master)",
    workExperience: "Civic engagement and social commitment heavily weighted",
    featured: false,
    acceptanceRate: "8.0%",
    overview: "The Deutschlandstipendium provides financial and non-material support to high-achieving and committed students from all over the world at all public universities in Germany. Co-funded 50% by Federal Govt and 50% by private donors.",
    benefits: [
      "€300 monthly cash stipend paid directly to the student for at least 2 semesters",
      "Mentoring programs, company internships, and networking with corporate donors",
      "Granted regardless of personal or parent income; does not affect BAföG"
    ],
    eligibility: [
      "Enrolled or admitted to a participating German university",
      "Open to undergraduate (Bachelor) and graduate (Master) students",
      "High academic performance, social engagement, and personal obstacles overcome"
    ],
    documents: [
      "University matriculation certificate or admission letter",
      "High school diploma (Bachelor) or Bachelor degree certificate (Master)",
      "Proof of special achievements, awards, and volunteer work",
      "Letter of motivation"
    ],
    applicationSteps: [
      "Apply directly through your German university's scholarship portal during their specific application call.",
      "University scholarship committee ranks candidates according to federal guidelines."
    ],
    officialUrl: "https://www.deutschlandstipendium.de/deutschlandstipendium/en/home/home_node.html",
    nextCycleAdvisory: "Call ends October 31 for Winter semester at most universities."
  },
  {
    id: "fulbright-foreign-student-usa",
    title: "Fulbright Foreign Student Program USA 2026/2027",
    host: "U.S. Department of State & Over 400 Top American Universities",
    officialMinistry: "U.S. Department of State - Bureau of Educational and Cultural Affairs",
    announcementNotice: "US-DOS-ECA-FULBRIGHT-2026",
    announcementDate: "2026-02-01",
    applicationOpenDate: "2026-02-15",
    deadline: "2026-05-15",
    academicYear: "2026/2027",
    country: "United States",
    countryCode: "US",
    flagEmoji: "🇺🇸",
    degrees: ["Master", "PhD"],
    fundingType: "Fully Funded",
    annualValueUSD: 65000,
    monthlyStipend: "$1,800 - $2,600 / month (varies by US state)",
    fields: ["Computer Science & AI", "Engineering & Tech", "Business & Finance", "Social Sciences & Policy", "Medicine & Health", "Natural Sciences"],
    status: "Expired",
    ieltsRequirement: "TOEFL iBT 80+ or IELTS 6.5+ (GRE funded by commission upon shortlisting)",
    gpaRequirement: "Minimum 3.5 / 4.0 GPA or equivalent First Division",
    workExperience: "1 to 2 years professional experience encouraged",
    featured: true,
    acceptanceRate: "3.2%",
    overview: "The Fulbright Foreign Student Program enables graduate students, young professionals and artists from abroad to study and conduct research in the United States at U.S. universities or other academic institutions.",
    benefits: [
      "Full tuition and mandatory university fees for up to 2 years (Master's) or 4 years (PhD)",
      "Generous monthly living stipend tailored to cost of living in host city",
      "Accident and sickness health benefits plan (ASPE)",
      "Round-trip international airfare between home country and the United States",
      "Pre-academic English training and professional enrichment seminars"
    ],
    eligibility: [
      "Citizens of over 160 eligible countries participating in binational Fulbright commissions",
      "Completed equivalent of a 4-year U.S. Bachelor's degree (16 years of education for Master's; 18 years for PhD)",
      "Strong academic record with demonstrated community leadership",
      "Agreement to return to home country for minimum 2 years on J-1 Exchange Visitor Visa"
    ],
    documents: [
      "Online application form via Fulbright US portal or bi-national commission",
      "Statement of Purpose (Study/Research Objective essay)",
      "Personal Statement highlighting personal background and leadership philosophy",
      "Official academic transcripts and degrees evaluated or notarized",
      "3 confidential letters of recommendation"
    ],
    applicationSteps: [
      "Apply through the Fulbright Commission or U.S. Embassy in your home country.",
      "Submit online application before national deadline.",
      "Shortlisted applicants participate in an in-depth panel interview.",
      "Nominated candidates take GRE/TOEFL with vouchers provided by Fulbright.",
      "Institute of International Education (IIE) places candidates in matched US universities."
    ],
    officialUrl: "https://foreign.fulbrightonline.org/",
    nextCycleAdvisory: "Official 2026 cycle deadline closed on May 15, 2026. Next official 2027/2028 cycle opens February 2027."
  },
  {
    id: "hubert-humphrey-usa",
    title: "Hubert H. Humphrey Fellowship Program (USA)",
    host: "U.S. Department of State & Institute of International Education (IIE)",
    officialMinistry: "U.S. Department of State, Bureau of Educational and Cultural Affairs",
    announcementNotice: "US-DOS-HHH-2026",
    announcementDate: "2026-04-01",
    applicationOpenDate: "2026-04-15",
    deadline: "2026-09-15",
    academicYear: "2026/2027",
    country: "United States",
    countryCode: "US",
    flagEmoji: "🇺🇸",
    degrees: ["Postdoc", "Master"],
    fundingType: "Fully Funded",
    annualValueUSD: 55000,
    monthlyStipend: "$2,200 / month maintenance allowance",
    fields: ["Social Sciences & Policy", "Business & Finance", "Medicine & Health", "Environmental Sciences"],
    status: "Expired",
    ieltsRequirement: "TOEFL iBT 71 or IELTS 6.0",
    gpaRequirement: "Undergraduate university degree with solid academic track",
    workExperience: "Minimum five years of substantial professional experience in public service",
    featured: false,
    acceptanceRate: "3.9%",
    overview: "The Hubert H. Humphrey Fellowship Program brings accomplished mid-career professionals from designated countries to the United States for an intensive 10-month period of non-degree academic study and related professional experiences.",
    benefits: [
      "Payment of tuition and fees at assigned host university",
      "Pre-academic English language training, if required",
      "A maintenance (living) allowance, including a one-time settling-in allowance",
      "Accident and sickness coverage",
      "Air travel to and from the United States",
      "A professional development allowance for field trips and conferences"
    ],
    eligibility: [
      "An undergraduate (first university or bachelor's) degree",
      "A minimum of five years of full-time professional experience",
      "Demonstrated leadership qualities and record of public service",
      "Citizenship in an eligible participating nation"
    ],
    documents: [
      "Online Embark application form",
      "Curriculum Vitae detailing 5+ years of policy/public leadership",
      "Two letters of reference",
      "Program plan explaining professional goals during fellowship"
    ],
    applicationSteps: [
      "Contact the Public Affairs Section of the U.S. Embassy or Binational Fulbright Commission.",
      "Submit complete online dossier before local embassy deadline.",
      "National interview and Washington DC board selection."
    ],
    officialUrl: "https://www.humphreyfellowship.org/",
    nextCycleAdvisory: "2026 application cycle closed Sept 15, 2026. The 2027 cycle opens April 2027."
  },
  {
    id: "knight-hennessy-stanford-usa",
    title: "Knight-Hennessy Scholars at Stanford University",
    host: "Stanford University, California, United States",
    officialMinistry: "Knight-Hennessy Scholars Foundation & Stanford University",
    announcementNotice: "STANFORD-KH-2026",
    announcementDate: "2026-06-01",
    applicationOpenDate: "2026-06-01",
    deadline: "2026-10-08",
    academicYear: "2026/2027",
    country: "United States",
    countryCode: "US",
    flagEmoji: "🇺🇸",
    degrees: ["Master", "PhD"],
    fundingType: "Fully Funded",
    annualValueUSD: 90000,
    monthlyStipend: "$4,000 USD / month stipend & living expenses",
    fields: ["Computer Science & AI", "Business & Finance", "Engineering & Tech", "Medicine & Health", "Social Sciences & Policy"],
    status: "Expired",
    ieltsRequirement: "TOEFL 100+ or IELTS 7.5 (based on Stanford department requirements)",
    gpaRequirement: "Exceptional academic performance (typically 3.8+ GPA / top 5%)",
    workExperience: "Independence of thought, purposeful leadership, and civic mindset",
    featured: true,
    acceptanceRate: "1.2%",
    overview: "Knight-Hennessy Scholars develops a community of future global leaders to address complex challenges through collaboration and innovation. Fully funds up to three years of graduate education at Stanford.",
    benefits: [
      "Full tuition and associated university fees for any Stanford graduate degree program",
      "A living and academic stipend (covering room, board, books, instructional materials, local transport)",
      "An annual economy flight to and from Stanford",
      "Dedicated leadership development curriculum at Denning House"
    ],
    eligibility: [
      "Earned first bachelor's degree within five years of intended Stanford enrollment",
      "Apply to and be accepted by a full-time Stanford graduate degree program",
      "Demonstrate independence of thought, purposeful leadership, and civic mindset"
    ],
    documents: [
      "Online Knight-Hennessy application",
      "Resume / CV (1-page)",
      "Two recommendation letters evaluating character and leadership",
      "Two essays (Connect the Dots & How will Knight-Hennessy help you)",
      "Two-minute video statement"
    ],
    applicationSteps: [
      "Submit online Knight-Hennessy application by October deadline.",
      "Separately apply to your chosen Stanford graduate degree program.",
      "Selected finalists attend Immersion Weekend in Stanford, California in February."
    ],
    officialUrl: "https://knight-hennessy.stanford.edu/",
    nextCycleAdvisory: "Deadline for Fall 2027 entry passed on October 8, 2026. Next call opens June 2027."
  },
  {
    id: "vanier-canada-graduate",
    title: "Vanier Canada Graduate Scholarships (Vanier CGS)",
    host: "Government of Canada & Canadian Universities (Toronto, UBC, McGill, Waterloo)",
    officialMinistry: "Vanier-Banting Secretariat, Government of Canada",
    announcementNotice: "GC-VANIER-CGS-2026",
    announcementDate: "2026-06-20",
    applicationOpenDate: "2026-07-01",
    deadline: "2026-11-01",
    academicYear: "2026/2027",
    country: "Canada",
    countryCode: "CA",
    flagEmoji: "🇨🇦",
    degrees: ["PhD"],
    fundingType: "Fully Funded",
    annualValueUSD: 38000,
    monthlyStipend: "$50,000 CAD per year ($4,166 CAD / month)",
    fields: ["Medicine & Health", "Natural Sciences", "Engineering & Tech", "Social Sciences & Policy"],
    status: "Closing Soon",
    ieltsRequirement: "IELTS 7.0 or TOEFL 100 (Canadian university standard)",
    gpaRequirement: "First-class average (equivalent to 3.7+ / 4.0 or A-)",
    workExperience: "Substantial research and leadership accomplishments",
    featured: true,
    acceptanceRate: "6.8%",
    overview: "The Vanier Canada Graduate Scholarships program helps Canadian institutions attract highly qualified doctoral students. It values three equal criteria: Academic Excellence, Research Potential, and Leadership.",
    benefits: [
      "$50,000 CAD per year for up to three years during doctoral studies",
      "Can be held at any accredited Canadian research university",
      "Full research autonomy and prestige as a Vanier Scholar",
      "Direct pathway towards post-graduation work permits and permanent residency in Canada"
    ],
    eligibility: [
      "Open to Canadian citizens, permanent residents, and foreign citizens",
      "Be nominated by only one Canadian institution which must have received a Vanier CGS quota",
      "Pursuing your first doctoral degree",
      "Completed no more than 20 months of doctoral studies as of May 1 of competition year"
    ],
    documents: [
      "ResearchNet online application form",
      "Two-page Research Proposal detailing methodology and significance",
      "Project References and Bibliography",
      "Leadership Reference Letter and two Academic Reference Assessments",
      "All official post-secondary transcripts"
    ],
    applicationSteps: [
      "Apply to and gain admission to a doctoral program at a Canadian university with Vanier quota.",
      "Inform graduate department to be considered for Vanier nomination.",
      "Complete dossier on ResearchNet portal before university internal deadline.",
      "Federal selection results announced in April."
    ],
    officialUrl: "https://vanier.gc.ca/en/home-accueil.html",
    nextCycleAdvisory: "Federal deadline is November 1, 2026. Institutional nomination required."
  },
  {
    id: "lester-pearson-canada",
    title: "Lester B. Pearson International Scholarship (Toronto)",
    host: "University of Toronto, Canada",
    officialMinistry: "University of Toronto & Government of Ontario",
    announcementNotice: "UOFT-PEARSON-2026/27",
    announcementDate: "2026-09-01",
    applicationOpenDate: "2026-09-15",
    deadline: "2026-11-30",
    academicYear: "2026/2027",
    country: "Canada",
    countryCode: "CA",
    flagEmoji: "🇨🇦",
    degrees: ["Bachelor"],
    fundingType: "Fully Funded",
    annualValueUSD: 54000,
    monthlyStipend: "Full room & board on campus included",
    fields: ["Computer Science & AI", "Business & Finance", "Engineering & Tech", "Medicine & Health", "Humanities & Arts"],
    status: "Open",
    ieltsRequirement: "IELTS 6.5 (min 6.0 in each band) or TOEFL 100",
    gpaRequirement: "Top 1-2% of high school graduating class (Straight A* / 95%+)",
    workExperience: "Demonstrated exceptional impact on high school and community",
    featured: true,
    acceptanceRate: "1.8%",
    overview: "The Lester B. Pearson International Scholarships at the University of Toronto are intended to recognize international students who demonstrate exceptional academic achievement and creativity and who are recognized as leaders within their school.",
    benefits: [
      "100% tuition coverage for four full years of undergraduate study",
      "Books, incidental and health insurance fees included",
      "Full university residence room and meal board support for four years"
    ],
    eligibility: [
      "International student requiring a study permit in Canada",
      "Currently in final year of secondary school or graduated no earlier than June 2026",
      "Nominated by your high school (each school can nominate only 1 student)"
    ],
    documents: [
      "Official high school nomination form",
      "OUAC 105 undergraduate application to University of Toronto",
      "Pearson online scholarship application essays",
      "School academic transcripts and predicted grades"
    ],
    applicationSteps: [
      "Receive nomination from your high school counselor by November 30.",
      "Apply to study at the University of Toronto through OUAC by December 15.",
      "Submit complete Pearson student application by January 15, 2027."
    ],
    officialUrl: "https://future.utoronto.ca/pearson/about/",
    nextCycleAdvisory: "School nomination deadline: Nov 30, 2026; Student application: Jan 15, 2027."
  },
  {
    id: "banting-postdoc-canada",
    title: "Banting Postdoctoral Fellowships (Canada)",
    host: "Government of Canada (CIHR, NSERC, SSHRC)",
    officialMinistry: "Vanier-Banting Secretariat & Government of Canada",
    announcementNotice: "GC-BANTING-PDF-2026",
    announcementDate: "2026-04-15",
    applicationOpenDate: "2026-05-01",
    deadline: "2026-09-17",
    academicYear: "2026/2027",
    country: "Canada",
    countryCode: "CA",
    flagEmoji: "🇨🇦",
    degrees: ["Postdoc"],
    fundingType: "Fully Funded",
    annualValueUSD: 52000,
    monthlyStipend: "$70,000 CAD / year for 2 years (taxable)",
    fields: ["Medicine & Health", "Natural Sciences", "Engineering & Tech", "Social Sciences & Policy"],
    status: "Expired",
    ieltsRequirement: "Demonstrated academic research proficiency in English or French",
    gpaRequirement: "PhD completed within preceding 3 years with tier-1 publications",
    workExperience: "Proven international research leadership and publication record",
    featured: false,
    acceptanceRate: "5.0%",
    overview: "The Banting Postdoctoral Fellowships program provides funding to the very best postdoctoral applicants, both nationally and internationally, who will positively contribute to the country's economic, social and research-based growth.",
    benefits: [
      "$70,000 CAD per year for two consecutive years",
      "Direct affiliation with top Canadian university research labs",
      "Full intellectual autonomy and high research prestige"
    ],
    eligibility: [
      "Canadian and international postdoctoral researchers",
      "Fulfill PhD requirements between September 15, 2023 and September 30, 2026",
      "Institutional endorsement from Canadian host university"
    ],
    documents: [
      "ResearchNet online application",
      "Significance of Research Proposal",
      "Institutional Synergy and Commitment statement",
      "Supervisor's statement and 3 referee assessment letters"
    ],
    applicationSteps: [
      "Identify and contact a host institution and supervisor in Canada.",
      "Obtain institutional commitment letter.",
      "Submit full proposal on ResearchNet before national deadline."
    ],
    officialUrl: "https://banting.fellowships-bourses.gc.ca/en/home-accueil.html",
    nextCycleAdvisory: "2026 call closed Sept 17, 2026. The 2027 call opens April 2027."
  },
  {
    id: "australia-awards-scholarships",
    title: "Australia Awards Scholarships 2026/2027",
    host: "Department of Foreign Affairs and Trade (DFAT), Australian Government",
    officialMinistry: "Department of Foreign Affairs and Trade (DFAT), Australia",
    announcementNotice: "DFAT-AAS-2026",
    announcementDate: "2026-02-01",
    applicationOpenDate: "2026-02-01",
    deadline: "2026-04-30",
    academicYear: "2026/2027",
    country: "Australia",
    countryCode: "AU",
    flagEmoji: "🇦🇺",
    degrees: ["Master", "Bachelor"],
    fundingType: "Fully Funded",
    annualValueUSD: 52000,
    monthlyStipend: "$3,000 AUD / month (Contribution to Living Expenses)",
    fields: ["Engineering & Tech", "Medicine & Health", "Environmental Sciences", "Social Sciences & Policy", "Business & Finance"],
    status: "Expired",
    ieltsRequirement: "IELTS overall 6.5 with no band less than 6.0 (or TOEFL iBT 84)",
    gpaRequirement: "Minimum 3.0 / 4.0 GPA or equivalent 70% in Bachelor's",
    workExperience: "Minimum 2 years of relevant professional experience",
    featured: true,
    acceptanceRate: "3.8%",
    overview: "Australia Awards Scholarships provide opportunities for people from developing countries, particularly in the Indo-Pacific region, to undertake full-time undergraduate or postgraduate study at participating Australian universities.",
    benefits: [
      "Full tuition fees for the entire duration of the academic course",
      "Return economy air travel to and from Australia",
      "Establishment allowance of $5,000 AUD upon arrival",
      "Contribution to Living Expenses (CLE) of $3,000 AUD every month",
      "Overseas Student Health Cover (OSHC) for medical care"
    ],
    eligibility: [
      "Citizen of an eligible Australia Awards participating country",
      "At least 18 years of age at the time of commencing the scholarship",
      "Not be a current Australian citizen or permanent resident",
      "Commit to returning to home country for at least two years after completion"
    ],
    documents: [
      "Certified copies of degree certificates and official academic transcripts",
      "Proof of citizenship (valid passport and national identity card)",
      "Curriculum Vitae outlining employment and volunteer history",
      "Development Impact Plan detailing how studies will benefit home country",
      "Valid IELTS or TOEFL test certificate"
    ],
    applicationSteps: [
      "Check country-specific eligibility criteria and priority study sectors on DFAT website.",
      "Submit application through Online Australia Awards Scholarships Information System (OASIS).",
      "Undergo regional shortlisting and panel interviews conducted by Australian missions.",
      "Receive provisional offer and university placement."
    ],
    officialUrl: "https://www.dfat.gov.au/people-to-people/australia-awards",
    nextCycleAdvisory: "Official 2026 intake closed April 30, 2026. Next official round opens February 1, 2027."
  },
  {
    id: "melbourne-research-scholarship",
    title: "Melbourne Research Scholarship & RTP (Australia)",
    host: "University of Melbourne & Australian Commonwealth Government",
    officialMinistry: "Department of Education (Australia) & University of Melbourne",
    announcementNotice: "AU-RTP-MELB-2026",
    announcementDate: "2026-07-01",
    applicationOpenDate: "2026-07-15",
    deadline: "2026-10-31",
    academicYear: "2026/2027",
    country: "Australia",
    countryCode: "AU",
    flagEmoji: "🇦🇺",
    degrees: ["Master", "PhD"],
    fundingType: "Fully Funded",
    annualValueUSD: 48000,
    monthlyStipend: "$37,000 AUD / year ($3,083 AUD / month)",
    fields: ["Medicine & Health", "Computer Science & AI", "Engineering & Tech", "Natural Sciences", "Social Sciences & Policy"],
    status: "Closing Soon",
    ieltsRequirement: "IELTS 6.5 (no band less than 6.0) or TOEFL 79",
    gpaRequirement: "First class honours (H1 / 80%+) or master's with substantial research thesis",
    workExperience: "Peer-reviewed publications significantly boost ranking",
    featured: true,
    acceptanceRate: "4.8%",
    overview: "The Melbourne Research Scholarship and Australian Government Research Training Program (RTP) provide full fee offsets, generous living stipends, and relocation grants for domestic and international graduate research students.",
    benefits: [
      "Full tuition fee offset for up to two years for Master's or four years for PhD",
      "Living allowance of $37,000 AUD per year with indexation",
      "Relocation grant of $2,000 AUD for students moving from outside Victoria",
      "Overseas Student Health Cover (OSHC) Single Membership for international students"
    ],
    eligibility: [
      "Applied for and meet entry requirements for Master by Research or PhD at Melbourne",
      "Outstanding academic record with prior research experience",
      "Open to all international nationalities"
    ],
    documents: [
      "Course application for graduate research candidature",
      "Detailed research proposal",
      "Academic transcripts and grading scale",
      "Referee reports and CV with publication list"
    ],
    applicationSteps: [
      "Check entry requirements and find an available research supervisor at Melbourne.",
      "Submit online candidature application; scholarship consideration is automatic."
    ],
    officialUrl: "https://scholarships.unimelb.edu.au/awards/melbourne-research-scholarships",
    nextCycleAdvisory: "Final round deadline is October 31, 2026 for early 2027 commencement."
  },
  {
    id: "destination-australia-2026",
    title: "Destination Australia Government Program",
    host: "Australian Government Department of Education & Regional Universities",
    officialMinistry: "Department of Education, Australian Government",
    announcementNotice: "AU-DEST-AUST-2026",
    announcementDate: "2026-08-10",
    applicationOpenDate: "2026-09-01",
    deadline: "2026-12-15",
    academicYear: "2026/2027",
    country: "Australia",
    countryCode: "AU",
    flagEmoji: "🇦🇺",
    degrees: ["Bachelor", "Master"],
    fundingType: "Partial Funded",
    annualValueUSD: 11000,
    monthlyStipend: "$15,000 AUD / year direct cash grant",
    fields: ["Agriculture & Vet", "Engineering & Tech", "Medicine & Health", "Environmental Sciences", "Business & Finance"],
    status: "Open",
    ieltsRequirement: "IELTS 6.0+ (standard university regional track)",
    gpaRequirement: "Credit average (65%+) or equivalent high school scores",
    workExperience: "Not required",
    featured: false,
    acceptanceRate: "10.5%",
    overview: "Destination Australia is the Australian Government's flagship program funding domestic and international students to study at tertiary education providers in regional Australia, providing $15,000 per student per year.",
    benefits: [
      "$15,000 AUD per year cash scholarship for up to 4 years",
      "Lower cost of living in beautiful regional Australian university towns",
      "Extra points toward Australian skilled migration and extended post-study work visa rights"
    ],
    eligibility: [
      "International student studying full-time at an eligible regional Australian campus",
      "Maintain continuous residential presence in a designated regional area"
    ],
    documents: [
      "Admission offer letter from participating regional institution",
      "Destination Australia scholarship statement of purpose",
      "Academic records and passport"
    ],
    applicationSteps: [
      "Apply to an eligible regional university (e.g. UNE, Charles Sturt, USQ, UTAS).",
      "Submit Destination Australia application directly to university financial aid office."
    ],
    officialUrl: "https://www.education.gov.au/destination-australia",
    nextCycleAdvisory: "Applications open through December 2026 for Semester 1 (Feb 2027) intake."
  },
  {
    id: "erasmus-mundus-joint-masters",
    title: "Erasmus Mundus Joint Master Degrees (EMJM) 2026/2027",
    host: "European Commission & European University Consortia",
    officialMinistry: "European Education and Culture Executive Agency (EACEA), European Commission",
    announcementNotice: "EU-EACEA-EMJM-2026/27",
    announcementDate: "2026-10-01",
    applicationOpenDate: "2026-10-15",
    deadline: "2027-01-15",
    academicYear: "2026/2027",
    country: "European Union",
    countryCode: "EU",
    flagEmoji: "🇪🇺",
    degrees: ["Master"],
    fundingType: "Fully Funded",
    annualValueUSD: 42000,
    monthlyStipend: "€1,400 / month (tax-free)",
    fields: ["Computer Science & AI", "Engineering & Tech", "Environmental Sciences", "Business & Finance", "Social Sciences & Policy"],
    status: "Open",
    ieltsRequirement: "IELTS 6.5 - 7.0 or TOEFL iBT 90+ (Depends on consortium)",
    gpaRequirement: "Bachelor's degree with good standing (equivalent to European B grade / 3.2+ GPA)",
    workExperience: "Not mandatory; internships and academic projects valued",
    featured: true,
    acceptanceRate: "5.1%",
    overview: "Erasmus Mundus Joint Masters are high-level integrated study programmes designed and delivered by an international partnership of higher education institutions across at least 3 European countries.",
    benefits: [
      "100% full tuition fee coverage, library, and laboratory access across all host universities",
      "Monthly scholarship allowance of €1,400 per month for the full 24-month duration (€33,600 total)",
      "Comprehensive worldwide medical and travel insurance policy",
      "Installation and travel allowance support",
      "Opportunity to live and study in 2 to 4 different European countries and earn a double or joint degree"
    ],
    eligibility: [
      "Open to students worldwide regardless of nationality",
      "Completed a first higher education degree (Bachelor's) or equivalent before program commencement",
      "Not have previously received an Erasmus Mundus Master Scholarship",
      "Fulfill specific academic background requirements set by chosen EMJM consortium"
    ],
    documents: [
      "Detailed Academic Curriculum Vitae (Europass format)",
      "Motivation Letter specifically addressed to consortium coordinator",
      "Certified degree diploma and academic transcript with official English translation",
      "Two letters of recommendation from academic professors",
      "Valid passport copy and English proficiency test report (IELTS/TOEFL)"
    ],
    applicationSteps: [
      "Browse the official EMJMD Catalogue of over 180 active Master programs.",
      "Select up to 3 different Erasmus Mundus programs of your interest.",
      "Submit applications directly to each program's specific web portal.",
      "Consortium selection boards evaluate applications between February and April."
    ],
    officialUrl: "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en",
    nextCycleAdvisory: "Active call! Program deadlines run from Dec 15, 2026 to Feb 15, 2027."
  },
  {
    id: "marie-curie-msca-eu",
    title: "Marie Skłodowska-Curie Actions (MSCA Doctoral Networks)",
    host: "European Commission & Horizon Europe Research Consortia",
    officialMinistry: "European Research Executive Agency (REA), European Commission",
    announcementNotice: "HORIZON-MSCA-DN-2026",
    announcementDate: "2026-05-28",
    applicationOpenDate: "2026-06-15",
    deadline: "2026-11-27",
    academicYear: "2026/2027",
    country: "European Union",
    countryCode: "EU",
    flagEmoji: "🇪🇺",
    degrees: ["PhD", "Postdoc"],
    fundingType: "Fully Funded",
    annualValueUSD: 55000,
    monthlyStipend: "€3,400 / month gross living allowance + mobility",
    fields: ["Computer Science & AI", "Engineering & Tech", "Natural Sciences", "Medicine & Health"],
    status: "Open",
    ieltsRequirement: "Demonstrated English proficiency in academic research",
    gpaRequirement: "Master's degree with honors in relevant scientific domain",
    workExperience: "Must not hold a doctoral degree; early-stage researcher",
    featured: true,
    acceptanceRate: "4.2%",
    overview: "MSCA Doctoral Networks implement doctoral programmes through partnerships between universities, research institutions, and enterprises across Europe, offering world-class training and employment contracts.",
    benefits: [
      "Full employment contract with social security and pension rights in host EU nation",
      "Living allowance of €3,400 / month plus mobility allowance of €600 / month",
      "Family allowance of €660 / month for researchers with family obligations",
      "Full research, training and networking costs covered for 36 months"
    ],
    eligibility: [
      "Open to researchers of any nationality",
      "Mobility rule: Must not have resided or carried out main activity in host country for more than 12 months in the 3 years before recruitment",
      "Hold a degree entitling them to embark on a doctoral programme"
    ],
    documents: [
      "Curriculum Vitae with research publications and projects",
      "Master's thesis abstract and academic transcripts",
      "Two reference letters",
      "Motivation letter tailored to the specific MSCA network project"
    ],
    applicationSteps: [
      "Browse open MSCA PhD positions on EURAXESS jobs portal.",
      "Submit online application directly to the recruiting consortium lead university.",
      "Interviews conducted by network principle investigators."
    ],
    officialUrl: "https://marie-sklodowska-curie-actions.ec.europa.eu/",
    nextCycleAdvisory: "Call deadline: November 27, 2026. Recruitment across EURAXESS."
  },
  {
    id: "mext-japan-government",
    title: "MEXT Japanese Government Scholarship (Research Students)",
    host: "Ministry of Education, Culture, Sports, Science and Technology (MEXT), Japan",
    officialMinistry: "Ministry of Education, Culture, Sports, Science and Technology (MEXT), Japan",
    announcementNotice: "MEXT-MONBU-GRAD-2026",
    announcementDate: "2026-04-10",
    applicationOpenDate: "2026-04-20",
    deadline: "2026-05-30",
    academicYear: "2026/2027",
    country: "Japan",
    countryCode: "JP",
    flagEmoji: "🇯🇵",
    degrees: ["Master", "PhD"],
    fundingType: "Fully Funded",
    annualValueUSD: 30000,
    monthlyStipend: "144,000 - 145,000 JPY / month",
    fields: ["Engineering & Tech", "Computer Science & AI", "Natural Sciences", "Medicine & Health", "Humanities & Arts"],
    status: "Expired",
    ieltsRequirement: "IELTS 6.0+ or English Proficiency Certificate from bachelor's university",
    gpaRequirement: "Minimum 2.30 out of 3.00 on MEXT calculation formula (approx 3.2/4.0)",
    workExperience: "Not required; fresh graduates actively welcomed",
    featured: true,
    acceptanceRate: "4.0%",
    overview: "The MEXT Scholarship is Japan's most prestigious governmental scholarship offering full coverage for international students to conduct graduate studies and research at world-renowned Japanese national universities.",
    benefits: [
      "100% exemption from entrance examination, matriculation fees, and university tuition",
      "Monthly allowance of 144,000 JPY for Master's or 145,000 JPY for PhD candidates",
      "Round-trip airfare ticket from the student's country of origin to Japan",
      "Initial 6-month intensive Japanese language training program included free of charge",
      "Subsidized university dormitory accommodation access"
    ],
    eligibility: [
      "National of a country that has diplomatic relations with Japan",
      "Born on or after April 2, 1991 (under 35 years old)",
      "Completed 16 years of school education (equivalent to a 4-year bachelor's degree)",
      "Willing to learn Japanese language and adapt to life in Japan"
    ],
    documents: [
      "Official MEXT Application Form and Placement Preference Application",
      "Field of Study and Research Plan (detailing research objectives in Japan)",
      "Academic transcripts for all years attended",
      "Graduation certificate or degree diploma",
      "Recommendation letter from the dean or academic advisor",
      "Medical Certificate from licensed physician"
    ],
    applicationSteps: [
      "Apply via Embassy Recommendation track (April/May) or University Recommendation track.",
      "Pass initial document screening, written exam, and interview at Japanese Embassy.",
      "Obtain Provisional Acceptance Letters from Japanese professors.",
      "MEXT Tokyo confirms official placement."
    ],
    officialUrl: "https://www.studyinjapan.go.jp/en/planning/scholarship/mext-scholarships/",
    nextCycleAdvisory: "2026 embassy intake closed on May 30, 2026. The 2027/2028 official cycle opens April 2027."
  },
  {
    id: "mext-undergraduate-japan",
    title: "MEXT Japanese Government Scholarship (Undergraduate Track)",
    host: "Ministry of Education, Culture, Sports, Science and Technology (MEXT), Japan",
    officialMinistry: "Ministry of Education, Culture, Sports, Science and Technology (MEXT), Japan",
    announcementNotice: "MEXT-MONBU-UGRAD-2026",
    announcementDate: "2026-04-10",
    applicationOpenDate: "2026-04-20",
    deadline: "2026-06-15",
    academicYear: "2026/2027",
    country: "Japan",
    countryCode: "JP",
    flagEmoji: "🇯🇵",
    degrees: ["Bachelor"],
    fundingType: "Fully Funded",
    annualValueUSD: 27000,
    monthlyStipend: "117,000 JPY / month",
    fields: ["Natural Sciences", "Engineering & Tech", "Social Sciences & Policy", "Humanities & Arts", "Medicine & Health"],
    status: "Expired",
    ieltsRequirement: "Japanese or English proficiency; written exam in Math/English at Embassy",
    gpaRequirement: "Minimum 80%+ or A grade in secondary high school completion",
    workExperience: "Not required",
    featured: false,
    acceptanceRate: "3.5%",
    overview: "MEXT Undergraduate Scholarship grants 5 years of full funding (including 1 year of intensive Japanese preparatory training) for outstanding international high school graduates to earn a Bachelor's degree in Japan.",
    benefits: [
      "100% full tuition, entrance exam, and matriculation fees paid",
      "Monthly living allowance of 117,000 JPY",
      "Round-trip airfare from home country to Japan",
      "One-year Japanese language and foundation study at Tokyo University of Foreign Studies or Osaka University"
    ],
    eligibility: [
      "Between 17 and 25 years of age",
      "Completed 12 years of formal school education (high school completion)",
      "Pass rigorous written exam in Mathematics, English, and Japanese/Sciences at Embassy"
    ],
    documents: [
      "MEXT Undergraduate application form",
      "High school graduation certificate and official grade transcripts",
      "Recommendation letter from high school principal or teacher",
      "Medical certificate"
    ],
    applicationSteps: [
      "Submit application to the Japanese Embassy in your country.",
      "Attend written examinations and interview in June/July.",
      "Embassy nominates to MEXT headquarters."
    ],
    officialUrl: "https://www.studyinjapan.go.jp/en/planning/scholarship/mext-scholarships/",
    nextCycleAdvisory: "2026 undergraduate intake closed on June 15, 2026. The 2027 cycle opens April 2027."
  },
  {
    id: "gks-graduate-korea",
    title: "Global Korea Scholarship (GKS Graduate Track) 2026/2027",
    host: "National Institute for International Education (NIIED), Ministry of Education, South Korea",
    officialMinistry: "Ministry of Education & NIIED, Republic of Korea",
    announcementNotice: "NIIED-GKS-GRAD-2026",
    announcementDate: "2026-02-05",
    applicationOpenDate: "2026-02-15",
    deadline: "2026-03-31",
    academicYear: "2026/2027",
    country: "South Korea",
    countryCode: "KR",
    flagEmoji: "🇰🇷",
    degrees: ["Master", "PhD"],
    fundingType: "Fully Funded",
    annualValueUSD: 32000,
    monthlyStipend: "1,000,000 - 1,500,000 KRW / month",
    fields: ["Computer Science & AI", "Engineering & Tech", "Business & Finance", "Natural Sciences", "Social Sciences & Policy"],
    status: "Expired",
    ieltsRequirement: "TOEFL, IELTS, or TOPIK preferred (not strictly mandatory; English waiver accepted)",
    gpaRequirement: "CGPA 2.64/4.0, 2.80/4.3, or 80%+ score on 100-point scale",
    workExperience: "Not required",
    featured: true,
    acceptanceRate: "4.8%",
    overview: "The Global Korea Scholarship (GKS) is designed to provide international students with opportunities to study at higher educational institutions in Korea for graduate degrees, to enhance international education exchange and mutual friendship.",
    benefits: [
      "Airfare: Actual economy class one-way tickets on arrival and departure",
      "Tuition: Full university tuition fees covered up to 5 million KRW/semester by NIIED and university",
      "Monthly stipend: 1,000,000 KRW for Master/PhD, plus 100,000 KRW research allowance",
      "Settlement allowance: 200,000 KRW one-time",
      "Free 1-year Korean language training course at designated Korean university language center",
      "National Health Insurance (NHIS) fully reimbursed"
    ],
    eligibility: [
      "Both applicant and parents must not hold Korean citizenship",
      "Under 40 years of age as of September 1 of award year",
      "Hold a bachelor's degree (for Master's) or master's degree (for PhD)",
      "Cumulative GPA of 80% or higher or in top 20% of graduating class"
    ],
    documents: [
      "Applicant Form, Personal Statement, and Statement of Purpose",
      "One recommendation letter in signed and sealed envelope",
      "GKS Applicant Agreement and Personal Medical Assessment",
      "Apostilled or Consular-verified degree certificate and academic transcripts",
      "Proof of citizenship and parent-child relationship document"
    ],
    applicationSteps: [
      "Choose between Embassy Track (apply via Korean Embassy) or University Track (apply direct to Korean university).",
      "Submit notarized/apostilled documents in February/March.",
      "First round selection by Embassy or University in March/April.",
      "Second round evaluation by NIIED selection committee in May.",
      "Final successful scholars announced in late June."
    ],
    officialUrl: "https://www.studyinkorea.go.kr/en/scholarship/gks_graduate.do",
    nextCycleAdvisory: "Graduate round closed on March 31, 2026. The 2027 official graduate call opens February 2027."
  },
  {
    id: "gks-undergraduate-korea",
    title: "Global Korea Scholarship (GKS Undergraduate Track)",
    host: "National Institute for International Education (NIIED), Ministry of Education, South Korea",
    officialMinistry: "Ministry of Education & NIIED, Republic of Korea",
    announcementNotice: "NIIED-GKS-UGRAD-2026",
    announcementDate: "2026-09-01",
    applicationOpenDate: "2026-09-10",
    deadline: "2026-10-20",
    academicYear: "2026/2027",
    country: "South Korea",
    countryCode: "KR",
    flagEmoji: "🇰🇷",
    degrees: ["Bachelor"],
    fundingType: "Fully Funded",
    annualValueUSD: 29000,
    monthlyStipend: "900,000 KRW / month + 200,000 KRW settlement",
    fields: ["Computer Science & AI", "Engineering & Tech", "Business & Finance", "Natural Sciences", "Humanities & Arts"],
    status: "Expired",
    ieltsRequirement: "English or TOPIK certificate preferred",
    gpaRequirement: "High school score 80%+ or rank in top 20% of class",
    workExperience: "Not required",
    featured: false,
    acceptanceRate: "4.1%",
    overview: "GKS Undergraduate provides four-year Bachelor degree scholarships (plus one preparatory year of Korean language) for talented foreign high school graduates to study at leading universities across South Korea.",
    benefits: [
      "100% full undergraduate tuition paid across all 4 years",
      "Round-trip airfare ticket",
      "Monthly allowance of 900,000 KRW",
      "Full 1-year Korean language training tuition at university language center",
      "Medical insurance and degree completion grant (100,000 KRW)"
    ],
    eligibility: [
      "Foreign nationality (applicant and both parents)",
      "Under 25 years of age",
      "Graduated from high school as of February 28 of award year",
      "GPA above 80% on 100-point scale"
    ],
    documents: [
      "Application Form and Personal Statement",
      "Study Plan essay",
      "One recommendation letter",
      "Apostilled high school graduation certificate and transcript",
      "Proof of citizenship"
    ],
    applicationSteps: [
      "Submit documents to Korean Embassy or designated regional university in September/October.",
      "Pass embassy screening and NIIED second round.",
      "Final results declared in December."
    ],
    officialUrl: "https://www.studyinkorea.go.kr/en/scholarship/gks_undergraduate.do",
    nextCycleAdvisory: "2026 Undergraduate round closed October 20, 2026. The 2027 cycle opens September 2027."
  },
  {
    id: "kaist-graduate-scholarship",
    title: "KAIST International Graduate Scholarship (South Korea)",
    host: "Korea Advanced Institute of Science and Technology (KAIST)",
    officialMinistry: "Ministry of Science and ICT (MSIT), South Korea & KAIST",
    announcementNotice: "KAIST-INTL-2026/27",
    announcementDate: "2026-08-15",
    applicationOpenDate: "2026-09-01",
    deadline: "2026-12-22",
    academicYear: "2026/2027",
    country: "South Korea",
    countryCode: "KR",
    flagEmoji: "🇰🇷",
    degrees: ["Master", "PhD"],
    fundingType: "Fully Funded",
    annualValueUSD: 30000,
    monthlyStipend: "Master: 350,000 KRW | PhD: 400,000 KRW + Lab Research Stipend (1,200,000+ KRW)",
    fields: ["Computer Science & AI", "Engineering & Tech", "Natural Sciences", "Business & Finance"],
    status: "Open",
    ieltsRequirement: "IELTS 6.5 or TOEFL iBT 83 (waiver if educated in English)",
    gpaRequirement: "Minimum 3.3 / 4.0 GPA or equivalent 85%+",
    workExperience: "Prior research and strong STEM foundation prioritized",
    featured: true,
    acceptanceRate: "6.2%",
    overview: "KAIST is Korea's top STEM university. All admitted international students receive full tuition exemptions and monthly stipends funded by KAIST and university research laboratory grants.",
    benefits: [
      "Full tuition waiver for 4 semesters (Master's) or 8 semesters (PhD)",
      "Monthly stipend of 350,000 KRW (Master's) / 400,000 KRW (PhD)",
      "Additional research lab assistantship stipend averaging 1,000,000 - 1,500,000 KRW/month",
      "National Health Insurance premium supported by KAIST"
    ],
    eligibility: [
      "Applicants holding foreign citizenship",
      "Earned or scheduled to earn a bachelor's degree before semester start",
      "Strong background in mathematics, computing, and applied sciences"
    ],
    documents: [
      "KAIST online application form",
      "Statement of Purpose (academic goals and research proposal)",
      "Two letters of recommendation from academic professors",
      "Certified degree certificates and official transcripts",
      "English proficiency report or English medium certificate"
    ],
    applicationSteps: [
      "Create an account on the KAIST Graduate Admissions Portal.",
      "Fill out application form and select 'KAIST Scholarship' funding option.",
      "Upload scanned documents and pay the application fee.",
      "Admissions committee reviews applications in January/February."
    ],
    officialUrl: "https://admission.kaist.ac.kr/graduate/international",
    nextCycleAdvisory: "Active call! Spring/Fall intake deadline is December 22, 2026."
  },
  {
    id: "turkiye-burslari-scholarships",
    title: "Türkiye Bursları Government Scholarships 2026/2027",
    host: "Presidency for Turks Abroad and Related Communities (YTB), Republic of Türkiye",
    officialMinistry: "Presidency for Turks Abroad and Related Communities (YTB), Republic of Türkiye",
    announcementNotice: "YTB-TURKIYE-BURSLARI-2026",
    announcementDate: "2026-01-05",
    applicationOpenDate: "2026-01-10",
    deadline: "2026-02-20",
    academicYear: "2026/2027",
    country: "Turkey",
    countryCode: "TR",
    flagEmoji: "🇹🇷",
    degrees: ["Bachelor", "Master", "PhD"],
    fundingType: "Fully Funded",
    annualValueUSD: 24000,
    monthlyStipend: "Undergraduate: 3,500 TRY | Master: 5,000 TRY | PhD: 6,500 TRY",
    fields: ["Medicine & Health", "Engineering & Tech", "Computer Science & AI", "Business & Finance", "Social Sciences & Policy", "Humanities & Arts"],
    status: "Expired",
    ieltsRequirement: "Not Required (English certificate needed only if selecting English-medium program)",
    gpaRequirement: "Undergrad: 70% | Master/PhD: 75% | Health Sciences/Medicine: 90%",
    workExperience: "Not required",
    featured: true,
    acceptanceRate: "5.5%",
    overview: "Türkiye Scholarships is a government-funded, competitive higher education scholarship program for outstanding international students to pursue full-time degrees at top universities in Turkey.",
    benefits: [
      "Guaranteed university and department placement without separate university application fee",
      "100% full university tuition fee coverage throughout the program",
      "Free university student dormitory accommodation with meals",
      "One-year intensive Turkish Language Course (C1 level) completely free",
      "One-time round-trip flight ticket to Turkey and return flight after graduation",
      "Comprehensive universal health insurance coverage"
    ],
    eligibility: [
      "Citizens of all countries across the globe",
      "Age limits: Under 21 for Bachelor's, under 30 for Master's, under 35 for PhD",
      "Minimum academic achievement: 70% for undergraduate, 75% for graduate, 90% for Medicine/Dentistry/Pharmacy",
      "Not currently enrolled in a Turkish university at the intended study level"
    ],
    documents: [
      "Valid national identity card or international passport",
      "Recent passport-style photograph",
      "National or international examination scores (SAT, GRE, GMAT if applicable)",
      "Diploma or temporary graduation certificate",
      "Official academic transcripts showing grades/GPA",
      "Letter of Intent (Motivation essay) and Letter of Recommendation"
    ],
    applicationSteps: [
      "Create an account on the Türkiye Scholarships Application System (TBBS).",
      "Fill in personal, academic, and social activities details.",
      "Select up to 12 university and department preferences.",
      "Submit application between January 10 and February 20.",
      "Shortlisted candidates attend face-to-face interviews at Turkish embassies worldwide."
    ],
    officialUrl: "https://www.turkiyeburslari.gov.tr/",
    nextCycleAdvisory: "2026 cycle closed February 20, 2026. The 2027 official round opens January 10, 2027."
  },
  {
    id: "chinese-government-scholarship-csc",
    title: "Chinese Government Scholarship - Bilateral & High Level (CSC)",
    host: "China Scholarship Council (CSC) & Top Chinese Universities (Tsinghua, Peking, Fudan, ZJU)",
    officialMinistry: "Ministry of Education of the People's Republic of China & CSC",
    announcementNotice: "CSC-MOE-CHINA-2026",
    announcementDate: "2025-12-15",
    applicationOpenDate: "2026-01-01",
    deadline: "2026-03-31",
    academicYear: "2026/2027",
    country: "China",
    countryCode: "CN",
    flagEmoji: "🇨🇳",
    degrees: ["Bachelor", "Master", "PhD"],
    fundingType: "Fully Funded",
    annualValueUSD: 28000,
    monthlyStipend: "Bachelor: 2,500 CNY | Master: 3,000 CNY | PhD: 3,500 CNY / month",
    fields: ["Engineering & Tech", "Computer Science & AI", "Medicine & Health", "Business & Finance", "Natural Sciences"],
    status: "Expired",
    ieltsRequirement: "IELTS 6.0+ (English taught) or HSK 4/5 (Chinese taught); English Proficiency Certificate accepted",
    gpaRequirement: "Minimum 3.0 / 4.0 GPA or 75%+",
    workExperience: "Not required",
    featured: true,
    acceptanceRate: "7.2%",
    overview: "Chinese Government Scholarships (Type A Bilateral and Type B High Level Graduate) provide full tuition, on-campus accommodation, monthly stipend, and comprehensive medical insurance for international students.",
    benefits: [
      "100% tuition waiver for bachelor, master, and doctoral programs",
      "Free university dormitory room or accommodation subsidy (700 - 1,000 CNY/month)",
      "Monthly stipend: 2,500 CNY (Bachelor), 3,000 CNY (Master's), 3,500 CNY (PhD)",
      "Comprehensive Medical Insurance Scheme for International Students in China",
      "Free 1-year Chinese language preparatory course for Chinese-medium degrees"
    ],
    eligibility: [
      "Non-Chinese citizen with a valid foreign passport",
      "Age limits: Under 25 for Bachelor, under 35 for Master, under 40 for PhD",
      "Good physical and mental health (Foreigner Physical Examination Form required)"
    ],
    documents: [
      "CSC Online Application Form (Campus China System)",
      "Notarized highest diploma certificate and academic transcripts",
      "Study Plan or Research Proposal (minimum 800 words)",
      "Two recommendation letters from professors or associate professors",
      "Foreigner Physical Examination Form completed within past 6 months",
      "Non-Criminal Record (Police Clearance) Certificate"
    ],
    applicationSteps: [
      "Apply online via CSC Study in China Portal (Type A via Embassy agency code or Type B via university agency code).",
      "Apply simultaneously to target Chinese universities' international student portals.",
      "Obtain pre-admission letter or professor acceptance letter.",
      "Final scholarship awards confirmed by CSC in June/July."
    ],
    officialUrl: "https://www.campuschina.org/",
    nextCycleAdvisory: "2026 cycle closed on March 31, 2026. The 2027/2028 official call opens December 2026."
  },
  {
    id: "swedish-institute-sisgp",
    title: "Swedish Institute Scholarships for Global Professionals (SISGP)",
    host: "Swedish Institute & Ministry for Foreign Affairs of Sweden",
    officialMinistry: "Swedish Institute & Ministry for Foreign Affairs, Sweden",
    announcementNotice: "SI-SISGP-2026/27",
    announcementDate: "2026-10-15",
    applicationOpenDate: "2026-10-20",
    deadline: "2027-02-28",
    academicYear: "2026/2027",
    country: "Sweden",
    countryCode: "SE",
    flagEmoji: "🇸🇪",
    degrees: ["Master"],
    fundingType: "Fully Funded",
    annualValueUSD: 40000,
    monthlyStipend: "12,000 SEK / month",
    fields: ["Computer Science & AI", "Environmental Sciences", "Engineering & Tech", "Business & Finance", "Social Sciences & Policy"],
    status: "Open",
    ieltsRequirement: "IELTS Academic 6.5 (no section below 5.5) or TOEFL iBT 90",
    gpaRequirement: "Demonstrated academic capability corresponding to Swedish Bachelor's degree",
    workExperience: "Minimum 3,000 hours of demonstrated work experience",
    featured: true,
    acceptanceRate: "3.1%",
    overview: "The Swedish Institute Scholarship for Global Professionals aims to develop future global leaders that will contribute to the United Nations 2030 Agenda for Sustainable Development and positive development in their home countries.",
    benefits: [
      "Full tuition fee coverage paid directly to the Swedish university",
      "Monthly living allowance of 12,000 SEK throughout the study period",
      "Travel grant of 15,000 SEK (one-off payment)",
      "Comprehensive health and accident insurance by Kammarkollegiet",
      "Membership in the SI Network for Future Global Leaders (NFGL)"
    ],
    eligibility: [
      "Citizen of an eligible SI country (e.g., South Africa, Nigeria, Philippines, Turkey, Vietnam, Colombia, etc.)",
      "Have a minimum of 3,000 hours of demonstrated work experience from up to three organizations",
      "Have applied for an eligible Master's programme at a Swedish university via Universityadmissions.se"
    ],
    documents: [
      "Completed SI CV template",
      "Two letters of reference on official SI template",
      "Proof of work and leadership experience on official SI template",
      "Copy of valid international passport"
    ],
    applicationSteps: [
      "Apply for eligible master's programmes on Universityadmissions.se (Oct - Jan).",
      "Pay university application fee or submit fee exemption.",
      "Submit dedicated SI scholarship application during February portal window.",
      "SI announces scholarship recipients in April."
    ],
    officialUrl: "https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/",
    nextCycleAdvisory: "Active call! Master admissions open until Jan 15, 2027; SI portal window open Feb 10-28, 2027."
  },
  {
    id: "swiss-government-excellence",
    title: "Swiss Government Excellence Scholarships 2026/2027",
    host: "Federal Commission for Scholarships for Foreign Students (FCS), Switzerland",
    officialMinistry: "State Secretariat for Education, Research and Innovation (SERI), Switzerland",
    announcementNotice: "SERI-FCS-SWISS-2026",
    announcementDate: "2026-08-01",
    applicationOpenDate: "2026-08-10",
    deadline: "2026-11-30",
    academicYear: "2026/2027",
    country: "Switzerland",
    countryCode: "CH",
    flagEmoji: "🇨🇭",
    degrees: ["PhD", "Postdoc"],
    fundingType: "Fully Funded",
    annualValueUSD: 48000,
    monthlyStipend: "1,920 CHF / month",
    fields: ["Natural Sciences", "Engineering & Tech", "Medicine & Health", "Computer Science & AI"],
    status: "Open",
    ieltsRequirement: "Proficiency in study language (English, German, or French)",
    gpaRequirement: "Master's degree completed with high distinction before July 31",
    workExperience: "Proven independent research capability with academic supervisor letter",
    featured: true,
    acceptanceRate: "5.0%",
    overview: "The Swiss Government Excellence Scholarships are aimed at young researchers from abroad who have completed a master's degree or PhD to conduct doctoral or postdoctoral research in any academic field at Swiss cantonal universities or federal institutes of technology.",
    benefits: [
      "Monthly stipend of 1,920 CHF (PhD) or 3,500 CHF (Postdoc)",
      "Mandatory Swiss health insurance costs covered by FCS",
      "Flight allowance (lump sum) for scholars from non-EU countries",
      "Housing allowance of 300 CHF (paid once at start) and public transport half-fare card"
    ],
    eligibility: [
      "Master's degree achieved before July 31 of award year",
      "Born after December 31, 1989 (under 35 years old for PhD)",
      "Mandatory letter from an academic host professor in Switzerland confirming supervision"
    ],
    documents: [
      "FCS Application form with photograph",
      "Full Curriculum Vitae",
      "Letter of Motivation and 5-page Research Proposal",
      "Host Professor Commitment Letter on official letterhead",
      "Two confidential letters of recommendation on FCS forms"
    ],
    applicationSteps: [
      "Contact a professor at a Swiss university (ETH, EPFL, Basel, Zurich, Geneva) and secure supervision.",
      "Obtain application package from Swiss Embassy in your home country.",
      "Submit 3 physical sets of dossier to Swiss Embassy before country deadline (Oct - Dec 2026)."
    ],
    officialUrl: "https://www.sbfi.admin.ch/sbfi/en/home/education/scholarships-and-grants/swiss-government-excellence-scholarships.html",
    nextCycleAdvisory: "Embassy deadlines vary between October 31 and December 15, 2026."
  },
  {
    id: "eth-zurich-esop",
    title: "ETH Zurich Excellence Scholarship & Opportunity Programme (ESOP)",
    host: "ETH Zurich (Swiss Federal Institute of Technology), Switzerland",
    officialMinistry: "Rectorate & ETH Foundation, Switzerland",
    announcementNotice: "ETH-ESOP-2026/27",
    announcementDate: "2026-10-15",
    applicationOpenDate: "2026-11-01",
    deadline: "2026-12-15",
    academicYear: "2026/2027",
    country: "Switzerland",
    countryCode: "CH",
    flagEmoji: "🇨🇭",
    degrees: ["Master"],
    fundingType: "Fully Funded",
    annualValueUSD: 35000,
    monthlyStipend: "12,000 CHF per semester (24,000 CHF / year)",
    fields: ["Computer Science & AI", "Engineering & Tech", "Natural Sciences"],
    status: "Open",
    ieltsRequirement: "IELTS Academic 7.0 or TOEFL iBT 100",
    gpaRequirement: "Top 10% of bachelor's degree program (Grade A / Equivalent)",
    workExperience: "Pre-proposal for Master's thesis required",
    featured: false,
    acceptanceRate: "2.9%",
    overview: "ETH Zurich supports outstanding master's students with the Excellence Scholarship & Opportunity Programme (ESOP). The scholarship covers the full costs of study and living expenses, allowing students to focus fully on their research.",
    benefits: [
      "Full tuition waiver at ETH Zurich",
      "Stipend of 12,000 CHF per semester for living and study expenses (24,000 CHF/year)",
      "Special mentorship and networking events organized by the ETH Foundation"
    ],
    eligibility: [
      "Very good result in Bachelor's degree (top 10% of Bachelor programme = grade A)",
      "Applying for a regular Master's degree programme at ETH Zurich"
    ],
    documents: [
      "Online master application to ETH Zurich",
      "ESOP Pre-Proposal for Master's thesis (using official ETH guidelines)",
      "Two independent recommendation letters from professors",
      "Curriculum Vitae"
    ],
    applicationSteps: [
      "Submit application online via eApply portal for ETH Master's program.",
      "Select ESOP scholarship checkbox and upload thesis pre-proposal by December 15.",
      "Decisions announced by end of March."
    ],
    officialUrl: "https://ethz.ch/students/en/studies/financial/scholarships/excellencescholarship.html",
    nextCycleAdvisory: "Application window open November 1 to December 15, 2026."
  },
  {
    id: "eiffel-excellence-france",
    title: "Eiffel Excellence Scholarship Programme (Campus France)",
    host: "French Ministry for Europe and Foreign Affairs & French Higher Education Institutions",
    officialMinistry: "Ministry for Europe and Foreign Affairs, Republic of France",
    announcementNotice: "CAMPUS-FR-EIFFEL-2026/27",
    announcementDate: "2026-10-01",
    applicationOpenDate: "2026-10-01",
    deadline: "2027-01-10",
    academicYear: "2026/2027",
    country: "France",
    countryCode: "FR",
    flagEmoji: "🇫🇷",
    degrees: ["Master", "PhD"],
    fundingType: "Fully Funded",
    annualValueUSD: 32000,
    monthlyStipend: "Master: €1,181 / month | PhD: €1,800 / month",
    fields: ["Engineering & Tech", "Computer Science & AI", "Business & Finance", "Social Sciences & Policy", "Environmental Sciences"],
    status: "Open",
    ieltsRequirement: "English or French proficiency depending on chosen university curriculum",
    gpaRequirement: "Top tier academic record (First Class / Mention Très Bien)",
    workExperience: "Not mandatory",
    featured: true,
    acceptanceRate: "6.0%",
    overview: "The Eiffel Excellence Scholarship Program was established by the French Ministry for Europe and Foreign Affairs to enable French higher education institutions to attract top foreign students to Master's and PhD programs.",
    benefits: [
      "Monthly allowance of €1,181 for Master's or €1,800 for PhD students",
      "Direct international round-trip airfare ticket covered by Campus France",
      "National health insurance and supplemental mutual insurance",
      "Cultural activities allowance, local transport subsidy, and housing support access"
    ],
    eligibility: [
      "Non-French nationality (dual nationality with France is not eligible)",
      "Age limits: Up to 27 years old for Master's level; up to 32 years old for PhD level",
      "Must be nominated directly by an accredited French higher education institution"
    ],
    documents: [
      "Curriculum Vitae in French or English",
      "Professional Project essay explaining reasons for studying in France",
      "Academic transcripts of all higher education years",
      "Proof of language proficiency (DELF/DALF for French or IELTS/TOEFL for English)"
    ],
    applicationSteps: [
      "Contact the international relations office of your preferred French university.",
      "The French university evaluates your profile and agrees to submit your Eiffel application.",
      "University submits dossier to Campus France by January 10, 2027.",
      "Results announced in April."
    ],
    officialUrl: "https://www.campusfrance.org/en/the-eiffel-scholarship-program",
    nextCycleAdvisory: "Active call! Internal university deadlines fall between mid-Nov and Dec 2026; Campus France cutoff Jan 10, 2027."
  },
  {
    id: "maeci-italy-grants",
    title: "Italian Government Grants for Foreign Citizens (MAECI)",
    host: "Ministry of Foreign Affairs and International Cooperation (MAECI), Italy",
    officialMinistry: "Ministry of Foreign Affairs and International Cooperation (MAECI), Italy",
    announcementNotice: "MAECI-ITALY-2026",
    announcementDate: "2026-05-15",
    applicationOpenDate: "2026-05-20",
    deadline: "2026-06-14",
    academicYear: "2026/2027",
    country: "Italy",
    countryCode: "IT",
    flagEmoji: "🇮🇹",
    degrees: ["Master", "PhD"],
    fundingType: "Fully Funded",
    annualValueUSD: 16000,
    monthlyStipend: "€900 / month (paid every three months)",
    fields: ["Architecture & Design", "Engineering & Tech", "Humanities & Arts", "Business & Finance", "Social Sciences & Policy"],
    status: "Expired",
    ieltsRequirement: "B2 English (IELTS 6.0+) for English courses, or B2 Italian for Italian courses",
    gpaRequirement: "First-cycle bachelor degree with good academic standing",
    workExperience: "Not required",
    featured: false,
    acceptanceRate: "6.5%",
    overview: "The Ministry of Foreign Affairs and International Cooperation (MAECI) offers grants in favor of foreign citizens and Italian citizens living abroad (IRE) to foster international cooperation in cultural, scientific, and technological fields.",
    benefits: [
      "Direct monthly allowance of €900 paid into Italian bank account",
      "Exemption from university enrollment and tuition fees (at most public Italian institutions)",
      "Comprehensive health and medical insurance policy during grant period"
    ],
    eligibility: [
      "Foreign citizens of designated partner countries",
      "Age limits: Under 28 years old for Master's; under 30 for PhD",
      "Hold appropriate qualification required for admission to Italian public university"
    ],
    documents: [
      "Valid international passport",
      "Official degree certificate and transcripts with Declaration of Value (DOV) or CIMEA",
      "Motivation letter and CV",
      "Language proficiency certificate (B2 level)"
    ],
    applicationSteps: [
      "Register on 'Study in Italy' portal (studyinitaly.esteri.it).",
      "Fill in online form and select study course at an Italian university.",
      "Selection committee at Italian Embassy evaluates dossiers."
    ],
    officialUrl: "https://studyinitaly.esteri.it/en/call-for-procedure",
    nextCycleAdvisory: "2026 round closed on June 14, 2026. The 2027 official round opens May 2027."
  },
  {
    id: "polimi-merit-italy",
    title: "Politecnico di Milano Merit-Based Scholarships (Italy)",
    host: "Politecnico di Milano, Italy",
    officialMinistry: "Politecnico di Milano & Ministry of Universities and Research (MUR), Italy",
    announcementNotice: "POLIMI-MERIT-2026/27",
    announcementDate: "2026-09-01",
    applicationOpenDate: "2026-09-15",
    deadline: "2027-03-05",
    academicYear: "2026/2027",
    country: "Italy",
    countryCode: "IT",
    flagEmoji: "🇮🇹",
    degrees: ["Master"],
    fundingType: "Partial Funded",
    annualValueUSD: 18000,
    monthlyStipend: "€833 - €1,000 / month (Platinum & Gold tracks)",
    fields: ["Engineering & Tech", "Computer Science & AI", "Architecture & Design"],
    status: "Open",
    ieltsRequirement: "IELTS 6.0 or TOEFL 78",
    gpaRequirement: "Cumulative GPA above 80% / 3.2 out of 4.0",
    workExperience: "Portfolio mandatory for Architecture/Design applicants",
    featured: false,
    acceptanceRate: "8.5%",
    overview: "Politecnico di Milano awards merit-based scholarships (Platinum, Gold, and Silver) to top international candidates admitted to Laurea Magistrale (Master of Science) programs taught in English.",
    benefits: [
      "Platinum: €10,000 gross per year + 100% full tuition waiver",
      "Gold: €5,000 gross per year + 100% full tuition waiver",
      "Silver: 100% full university tuition fee waiver for the two-year program"
    ],
    eligibility: [
      "Graduated or graduating from a bachelor's program outside Italy",
      "Submitted complete application to Politecnico di Milano Master of Science before cutoff"
    ],
    documents: [
      "Academic transcripts and Bachelor's degree certificate",
      "Detailed curriculum vitae and motivation statement",
      "Course description / syllabus of prior university courses",
      "Design portfolio (for Architecture and Design applicants)"
    ],
    applicationSteps: [
      "Submit online application to Polimi Master of Science.",
      "All admitted candidates with complete files are automatically considered for merit scholarships."
    ],
    officialUrl: "https://www.polimi.it/en/international-prospective-students/laurea-magistrale-programmes-equivalent-to-master-of-science/scholarships",
    nextCycleAdvisory: "Active call! Round 1 & Round 2 cutoffs: Nov 2026 & March 2027."
  },
  {
    id: "singa-singapore-phd",
    title: "Singapore International Graduate Award (SINGA)",
    host: "Agency for Science, Technology and Research (A*STAR), NTU, NUS, SUTD & SMU",
    officialMinistry: "Agency for Science, Technology and Research (A*STAR), Singapore",
    announcementNotice: "ASTAR-SINGA-2026/27",
    announcementDate: "2026-06-01",
    applicationOpenDate: "2026-06-15",
    deadline: "2026-12-01",
    academicYear: "2026/2027",
    country: "Singapore",
    countryCode: "SG",
    flagEmoji: "🇸🇬",
    degrees: ["PhD"],
    fundingType: "Fully Funded",
    annualValueUSD: 46000,
    monthlyStipend: "$2,700 - $3,200 SGD / month",
    fields: ["Computer Science & AI", "Engineering & Tech", "Natural Sciences", "Medicine & Health"],
    status: "Open",
    ieltsRequirement: "IELTS 6.5 or TOEFL 85 (waiver if undergraduate medium was English)",
    gpaRequirement: "First-class honours or equivalent high academic standing",
    workExperience: "Strong passion for biomedical sciences, physical science or engineering research",
    featured: true,
    acceptanceRate: "5.5%",
    overview: "The Singapore International Graduate Award (SINGA) is a collaboration between A*STAR, NTU, NUS, SUTD, and SMU. PhD training will be carried out in your chosen lab at A*STAR Research Institutes or one of the top universities.",
    benefits: [
      "Full tuition fees covered for 4 years of PhD studies",
      "Monthly stipend of $2,700 SGD, increasing to $3,200 SGD after passing Qualifying Exam",
      "One-time airfare grant of up to $1,500 SGD",
      "One-time settling-in allowance of $1,000 SGD"
    ],
    eligibility: [
      "Open for application to all international graduates with a passion for research",
      "Excellent academic results in Bachelor's or Master's degrees",
      "Good reports from academic referees"
    ],
    documents: [
      "Valid passport copy",
      "Official Bachelor's and Master's academic transcripts (in English)",
      "Two recommendation reports completed online by academic referees",
      "Curriculum Vitae"
    ],
    applicationSteps: [
      "Browse A*STAR Research Institutes and University projects.",
      "Submit online application on the A*STAR SINGA portal before December 1, 2026.",
      "Shortlisted candidates attend virtual panel interview."
    ],
    officialUrl: "https://www.a-star.edu.sg/Scholarships/for-graduate-studies/singapore-international-graduate-award-singa",
    nextCycleAdvisory: "Active call! Deadline for August 2027 intake is December 1, 2026."
  },
  {
    id: "goi-ies-ireland",
    title: "Government of Ireland International Education Scholarships (GOI-IES)",
    host: "Higher Education Authority (HEA) & Irish Universities (Trinity, UCD, Galway, UCC)",
    officialMinistry: "Department of Further and Higher Education, Research, Innovation and Science, Ireland",
    announcementNotice: "HEA-GOI-IES-2026",
    announcementDate: "2025-12-10",
    applicationOpenDate: "2026-01-05",
    deadline: "2026-03-13",
    academicYear: "2026/2027",
    country: "Ireland",
    countryCode: "IE",
    flagEmoji: "🇮🇪",
    degrees: ["Master", "PhD"],
    fundingType: "Fully Funded",
    annualValueUSD: 28000,
    monthlyStipend: "€10,000 stipend for one study year",
    fields: ["Computer Science & AI", "Business & Finance", "Engineering & Tech", "Medicine & Health", "Social Sciences & Policy"],
    status: "Expired",
    ieltsRequirement: "IELTS 6.5 (minimum 6.0 in each band) or TOEFL 90",
    gpaRequirement: "First-class honours / GPA 3.5+ out of 4.0",
    workExperience: "Demonstrated potential as an ambassador for Irish higher education",
    featured: true,
    acceptanceRate: "4.6%",
    overview: "Under the GOI-IES scheme, 60 scholarships are awarded each year for one year of study at Master's or PhD level to successful non-EU/EEA candidates who have an offer of a place at an eligible Irish higher education institution.",
    benefits: [
      "A €10,000 stipend for one year's study",
      "A full tuition fee waiver of all tuition and other registration costs at the Irish institution",
      "Prestigious designation as a Government of Ireland International Scholar"
    ],
    eligibility: [
      "Non-EU/EEA passport holders",
      "Have an active offer from an eligible Irish Higher Education Institution",
      "Exemplary academic credentials and excellent communication skills"
    ],
    documents: [
      "Official university conditional or unconditional offer letter",
      "Academic transcripts and degree diplomas",
      "Two letters of reference on official letterheads",
      "Statement of Purpose addressing 3 evaluation criteria"
    ],
    applicationSteps: [
      "Apply and secure an offer from an accredited Irish university.",
      "Submit online application via HEA portal before mid-March cutoff.",
      "Independent assessment panel selects 60 scholars in June."
    ],
    officialUrl: "https://hea.ie/funding-governance-performance/funding/student-finance/government-of-ireland-international-education-scholarships/",
    nextCycleAdvisory: "2026 round closed March 13, 2026. The 2027/2028 official call opens December 2026."
  },
  {
    id: "nl-scholarship-netherlands",
    title: "NL Scholarship (formerly Holland Scholarship)",
    host: "Dutch Ministry of Education, Culture and Science & Dutch Research Universities",
    officialMinistry: "Ministry of Education, Culture and Science (OCW), Netherlands & Nuffic",
    announcementNotice: "NUFFIC-NL-SCHOLAR-2026",
    announcementDate: "2026-10-01",
    applicationOpenDate: "2026-10-15",
    deadline: "2027-02-01",
    academicYear: "2026/2027",
    country: "Netherlands",
    countryCode: "NL",
    flagEmoji: "🇳🇱",
    degrees: ["Bachelor", "Master"],
    fundingType: "Partial Funded",
    annualValueUSD: 6000,
    monthlyStipend: "€5,000 / €10,000 lump sum grant in first study year",
    fields: ["Engineering & Tech", "Business & Finance", "Computer Science & AI", "Environmental Sciences", "Social Sciences & Policy"],
    status: "Open",
    ieltsRequirement: "IELTS 6.5 or TOEFL 90 (Dutch university admission standard)",
    gpaRequirement: "Grade point average equivalent to Dutch 7.5/10 or US 3.3/4.0",
    workExperience: "Not required",
    featured: false,
    acceptanceRate: "11.0%",
    overview: "The NL Scholarship is financed by the Dutch Ministry of Education, Culture and Science as well as Dutch research universities and universities of applied sciences for international students from outside the EEA.",
    benefits: [
      "€5,000, €10,000 or €15,000 contribution towards living expenses or tuition",
      "Received in the first year of undergraduate or master's studies",
      "Direct connection with Dutch universities' international student network"
    ],
    eligibility: [
      "Nationality is non-EEA",
      "Applying for a full-time Bachelor's or Master's programme at a participating Dutch institution",
      "Do not hold a degree from an education institution in the Netherlands"
    ],
    documents: [
      "Admission letter from participating Dutch university (Delft, Amsterdam, Leiden, Wageningen, etc.)",
      "NL Scholarship motivation essay",
      "Academic transcripts and curriculum vitae"
    ],
    applicationSteps: [
      "Apply to a participating Dutch university via Studielink.",
      "Check university-specific NL scholarship instructions and submit motivation letter.",
      "Institutions select recipients and notify by spring."
    ],
    officialUrl: "https://www.studyinnl.org/finances/nl-scholarship",
    nextCycleAdvisory: "Active call! Deadlines are either February 1, 2027 or May 1, 2027 depending on university."
  },
  {
    id: "stipendium-hungaricum-programme",
    title: "Stipendium Hungaricum Scholarship Programme 2026/2027",
    host: "Tempus Public Foundation & Hungarian Ministry of Foreign Affairs and Trade",
    officialMinistry: "Ministry of Foreign Affairs and Trade of Hungary & Tempus Public Foundation",
    announcementNotice: "TPF-STIPENDIUM-2026/27",
    announcementDate: "2026-10-15",
    applicationOpenDate: "2026-11-01",
    deadline: "2027-01-15",
    academicYear: "2026/2027",
    country: "Hungary",
    countryCode: "HU",
    flagEmoji: "🇭🇺",
    degrees: ["Bachelor", "Master", "PhD"],
    fundingType: "Fully Funded",
    annualValueUSD: 22000,
    monthlyStipend: "Bachelor/Master: 43,700 HUF | PhD: 140,000 - 180,000 HUF / month",
    fields: ["Medicine & Health", "Computer Science & AI", "Engineering & Tech", "Business & Finance", "Natural Sciences"],
    status: "Open",
    ieltsRequirement: "IELTS 5.5 - 6.5 or equivalent (Institutional language exam also available)",
    gpaRequirement: "Minimum 70% or GPA 2.8/4.0 in previous degree/high school",
    workExperience: "Not required",
    featured: true,
    acceptanceRate: "12.5%",
    overview: "Stipendium Hungaricum is the Hungarian Government's prestigious higher education scholarship program offering full tuition, accommodation contribution, monthly stipend, and health insurance across 30+ Hungarian universities.",
    benefits: [
      "100% exemption from the payment of tuition fees",
      "Monthly stipend: 43,700 HUF for Bachelor/Master, 140,000 HUF (first 4 semesters) to 180,000 HUF for PhD",
      "Free dormitory place or accommodation contribution of 40,000 HUF/month",
      "Health insurance coverage up to 65,000 HUF/year per person"
    ],
    eligibility: [
      "Citizens of over 90 eligible partner countries/territories",
      "Appropriate educational qualifications (high school diploma for Bachelor; bachelor's for Master; master's for PhD)",
      "Nominated by the Sending Partner authority in your country"
    ],
    documents: [
      "Online application form on DreamApply portal",
      "Motivation letter (minimum 1 page in Times New Roman 12pt)",
      "Proof of language proficiency",
      "School certificates and certified English translations",
      "Medical certificate from licensed physician",
      "Copy of identification document / passport"
    ],
    applicationSteps: [
      "Submit online application on the DreamApply Stipendium Hungaricum platform by January 15, 2027.",
      "Apply simultaneously to your country's Sending Partner for nomination.",
      "Take online entrance exam/interview organized by Hungarian universities in March-May.",
      "Final award decisions published in June/July."
    ],
    officialUrl: "https://stipendiumhungaricum.hu/",
    nextCycleAdvisory: "Active call! Applications open through January 15, 2027."
  },
  {
    id: "manaaki-new-zealand-scholarships",
    title: "Manaaki New Zealand Scholarships",
    host: "Ministry of Foreign Affairs and Trade (MFAT), New Zealand",
    officialMinistry: "Ministry of Foreign Affairs and Trade (MFAT), New Zealand",
    announcementNotice: "MFAT-MANAAKI-NZ-2026",
    announcementDate: "2026-01-10",
    applicationOpenDate: "2026-02-01",
    deadline: "2026-02-28",
    academicYear: "2026/2027",
    country: "New Zealand",
    countryCode: "NZ",
    flagEmoji: "🇳🇿",
    degrees: ["Master", "PhD"],
    fundingType: "Fully Funded",
    annualValueUSD: 45000,
    monthlyStipend: "$531 NZD per week living allowance",
    fields: ["Environmental Sciences", "Agriculture & Vet", "Engineering & Tech", "Social Sciences & Policy"],
    status: "Expired",
    ieltsRequirement: "IELTS 6.5 (minimum 6.0 in each band) or TOEFL 90",
    gpaRequirement: "Minimum B grade average or 70%+ in Bachelor's degree",
    workExperience: "At least 1 year full-time or 2 years part-time relevant work experience",
    featured: false,
    acceptanceRate: "3.3%",
    overview: "Manaaki New Zealand Scholarships represent the New Zealand Government's official development assistance, funding eligible scholars from partner developing nations to undertake postgraduate study at top New Zealand universities.",
    benefits: [
      "Full tuition fees covered for the entire duration of the course",
      "Living allowance of $531 NZD per week to cover basic living expenses",
      "An establishment allowance of $3,000 NZD on arrival",
      "Medical and travel insurance while in New Zealand",
      "Return economy airfare from home country to New Zealand"
    ],
    eligibility: [
      "Citizen of an eligible Manaaki country (Pacific, Southeast Asia, Africa, Latin America)",
      "Minimum 18 years of age at course start",
      "Commit to return to home country for at least two years post-study to contribute to economic development"
    ],
    documents: [
      "Completed online eligibility questionnaire and application",
      "Official degree certificates and transcripts",
      "Proof of citizenship and work experience",
      "Relevance of study essay showing development impact on home country"
    ],
    applicationSteps: [
      "Check country eligibility and priority sectors on MFAT website.",
      "Complete online application during February submission window.",
      "Shortlisted candidates take psychological reasoning test and panel interview."
    ],
    officialUrl: "https://www.nzscholarships.govt.nz/",
    nextCycleAdvisory: "2026 round closed on February 28, 2026. The 2027 official round opens February 1, 2027."
  },
  {
    id: "qatar-university-scholarships",
    title: "Qatar University International Student Scholarships",
    host: "Qatar University, Doha, State of Qatar",
    officialMinistry: "Ministry of Education and Higher Education, State of Qatar",
    announcementNotice: "QATAR-UNIV-INTL-2026",
    announcementDate: "2026-09-01",
    applicationOpenDate: "2026-09-15",
    deadline: "2026-11-15",
    academicYear: "2026/2027",
    country: "Qatar",
    countryCode: "QA",
    flagEmoji: "🇶🇦",
    degrees: ["Bachelor", "Master"],
    fundingType: "Fully Funded",
    annualValueUSD: 26000,
    monthlyStipend: "500 QAR / month + Free university housing & meals",
    fields: ["Computer Science & AI", "Engineering & Tech", "Business & Finance", "Medicine & Health", "Social Sciences & Policy"],
    status: "Open",
    ieltsRequirement: "IELTS 5.5+ (or TOEFL 61) for English tracks",
    gpaRequirement: "High school average 95%+ (Bachelor) or Bachelor GPA 3.0+ (Master)",
    workExperience: "Not required",
    featured: false,
    acceptanceRate: "4.5%",
    overview: "Qatar University provides competitive academic merit scholarships for international applicants applying from outside Qatar to pursue Bachelor's or Master's degrees at its Doha campus.",
    benefits: [
      "100% full university tuition fee exemption",
      "Free student dormitory accommodation (including double room, laundry, and meals)",
      "Free annual round-trip flight ticket to Doha and home country",
      "Exemption from textbook fees"
    ],
    eligibility: [
      "High school grade certificate with distinction (minimum 95% for Bachelor)",
      "Meet language requirements of chosen faculty",
      "Good conduct and medical clearance"
    ],
    documents: [
      "Attested high school certificate and official grades transcript",
      "Valid international passport copy",
      "Medical examination report",
      "Two letters of recommendation"
    ],
    applicationSteps: [
      "Apply for undergraduate or graduate admission on Qatar University Banner portal.",
      "Submit international scholarship electronic application within the designated period.",
      "Selected candidates notified in January."
    ],
    officialUrl: "http://www.qu.edu.qa/students/admission/scholarships",
    nextCycleAdvisory: "Active call! Spring/Fall international application window closes November 15, 2026."
  },
  {
    id: "mbzuai-fellowships-uae",
    title: "MBZUAI Artificial Intelligence Full Fellowships (UAE)",
    host: "Mohamed bin Zayed University of Artificial Intelligence, Abu Dhabi, UAE",
    officialMinistry: "Ministry of Education & Advanced Technology Research Council (ATRC), UAE",
    announcementNotice: "MBZUAI-FELLOW-2026/27",
    announcementDate: "2026-09-01",
    applicationOpenDate: "2026-09-01",
    deadline: "2027-01-15",
    academicYear: "2026/2027",
    country: "United Arab Emirates",
    countryCode: "AE",
    flagEmoji: "🇦🇪",
    degrees: ["Master", "PhD"],
    fundingType: "Fully Funded",
    annualValueUSD: 55000,
    monthlyStipend: "8,000 AED / month (Master's) | 10,000 AED / month (PhD)",
    fields: ["Computer Science & AI", "Engineering & Tech"],
    status: "Open",
    ieltsRequirement: "IELTS 6.5 (minimum 6.0 in each band) or TOEFL 90",
    gpaRequirement: "Minimum 3.2 / 4.0 GPA in relevant STEM field (Computer Science, Math, Electrical Eng)",
    workExperience: "Strong Python programming and machine learning research background",
    featured: true,
    acceptanceRate: "3.8%",
    overview: "MBZUAI is the world's first graduate research university dedicated to Artificial Intelligence. 100% of admitted international students receive a full scholarship covering all tuition, stipends, housing, and health insurance.",
    benefits: [
      "100% full tuition fee coverage for entire Master's (2 years) or PhD (4 years) duration",
      "Monthly living allowance of 8,000 AED (Master's) or 10,000 AED (PhD)",
      "Free on-campus single apartment housing at Masdar City campus",
      "Comprehensive UAE health insurance and annual round-trip flight ticket home",
      "Access to world-class supercomputing clusters and GPUs"
    ],
    eligibility: [
      "Bachelor's degree in STEM (Computer Science, Data Science, Math, Physics, Electrical Eng)",
      "Minimum CGPA of 3.2 out of 4.0",
      "Complete MBZUAI online screening exam in Math & Coding"
    ],
    documents: [
      "Degree certificates and official transcripts",
      "Statement of Purpose (500-1,000 words)",
      "Research Proposal (for PhD applicants)",
      "Two or three referee letters",
      "Valid IELTS / TOEFL score report"
    ],
    applicationSteps: [
      "Submit online application via MBZUAI admissions portal.",
      "Take online Math (Linear Algebra, Calculus, Probability) and Coding assessment.",
      "Pass technical interview with faculty members."
    ],
    officialUrl: "https://mbzuai.ac.ae/study/admissions/",
    nextCycleAdvisory: "Active call! International application deadline for Fall 2027 intake is January 15, 2027."
  }
];

// Top study destinations metadata with comprehensive country coverage
const DESTINATIONS_DATA = [
  {
    name: "United Kingdom",
    code: "GB",
    flag: "🇬🇧",
    image: "assets/images/dest-uk.jpg",
    scholarshipCount: "850+",
    avgLivingCost: "£1,100 / mo",
    postStudyVisa: "2 Years Graduate Route",
    featuredScholarships: ["Chevening", "Gates Cambridge", "Commonwealth", "Rhodes"],
    description: "Home to world-leading universities with prestigious 1-year Master's programs and extensive government and trust funding."
  },
  {
    name: "Germany",
    code: "DE",
    flag: "🇩🇪",
    image: "assets/images/dest-germany.jpg",
    scholarshipCount: "620+",
    avgLivingCost: "€934 / mo",
    postStudyVisa: "18 Months Job Seeker Visa",
    featuredScholarships: ["DAAD Helmut-Schmidt", "DAAD EPOS", "Deutschlandstipendium"],
    description: "Zero tuition fees at almost all public universities, world-class engineering, and generous DAAD stipends for internationals."
  },
  {
    name: "United States",
    code: "US",
    flag: "🇺🇸",
    image: "assets/images/dest-usa.jpg",
    scholarshipCount: "1,200+",
    avgLivingCost: "$1,500 / mo",
    postStudyVisa: "1 to 3 Years OPT (STEM)",
    featuredScholarships: ["Fulbright Program", "Knight-Hennessy Stanford", "Hubert Humphrey"],
    description: "The world's highest research funding, Ivy League prestige, and generous graduate teaching & research assistantships."
  },
  {
    name: "Canada",
    code: "CA",
    flag: "🇨🇦",
    image: "assets/images/dest-canada.jpg",
    scholarshipCount: "540+",
    avgLivingCost: "$1,350 CAD / mo",
    postStudyVisa: "Up to 3 Years PGWP",
    featuredScholarships: ["Vanier CGS", "Lester B. Pearson", "Banting Fellowships"],
    description: "Welcoming multicultural environment, world top 50 institutions, and transparent permanent residency pathways."
  },
  {
    name: "Australia",
    code: "AU",
    flag: "🇦🇺",
    image: "assets/images/dest-australia.jpg",
    scholarshipCount: "480+",
    avgLivingCost: "$1,600 AUD / mo",
    postStudyVisa: "2 to 4 Years Post-Study Work",
    featuredScholarships: ["Australia Awards", "Melbourne Research RTP", "Destination Australia"],
    description: "High quality of life, leading research universities, and comprehensive government-backed living stipends."
  },
  {
    name: "European Union",
    code: "EU",
    flag: "🇪🇺",
    image: "assets/images/dest-europe.jpg",
    scholarshipCount: "750+",
    avgLivingCost: "€1,000 / mo",
    postStudyVisa: "1 Year EU Job Search",
    featuredScholarships: ["Erasmus Mundus EMJM", "Marie Curie MSCA", "Eiffel France"],
    description: "Multi-country study experiences, joint Master's degrees, and 100% tax-free European Commission allowances."
  },
  {
    name: "Japan",
    code: "JP",
    flag: "🇯🇵",
    image: "assets/images/dest-japan.jpg",
    scholarshipCount: "380+",
    avgLivingCost: "120,000 JPY / mo",
    postStudyVisa: "Designated Activities Visa",
    featuredScholarships: ["MEXT Research Students", "MEXT Undergraduate"],
    description: "Pioneering technological leadership, peaceful society, and full government coverage from flight to graduation."
  },
  {
    name: "South Korea",
    code: "KR",
    flag: "🇰🇷",
    image: "assets/images/dest-korea.jpg",
    scholarshipCount: "410+",
    avgLivingCost: "1,100,000 KRW / mo",
    postStudyVisa: "D-10 Job Search Visa",
    featuredScholarships: ["GKS Graduate", "GKS Undergraduate", "KAIST Fellowships"],
    description: "Global AI & semiconductor powerhouse, vibrant cultural ecosystem, and full NIIED government scholarships."
  }
];

// Currency exchange rates relative to USD
const CURRENCY_RATES = {
  USD: { symbol: "$", rate: 1.0, label: "USD ($)" },
  EUR: { symbol: "€", rate: 0.92, label: "EUR (€)" },
  GBP: { symbol: "£", rate: 0.79, label: "GBP (£)" },
  CAD: { symbol: "C$", rate: 1.36, label: "CAD (C$)" },
  AUD: { symbol: "A$", rate: 1.52, label: "AUD (A$)" },
  PKR: { symbol: "₨", rate: 278.0, label: "PKR (₨)" },
  INR: { symbol: "₹", rate: 83.5, label: "INR (₹)" }
};

// Export to window and module
if (typeof window !== 'undefined') {
  window.SCHOLARSHIPS_DATA = SCHOLARSHIPS_DATA;
  window.DESTINATIONS_DATA = DESTINATIONS_DATA;
  window.CURRENCY_RATES = CURRENCY_RATES;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SCHOLARSHIPS_DATA, DESTINATIONS_DATA, CURRENCY_RATES };
}

