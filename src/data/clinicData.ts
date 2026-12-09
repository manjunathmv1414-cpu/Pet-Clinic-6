import heroVetDogCatImg from '../assets/images/hero_vet_dog_cat_1795252348170.jpg';
import welcomeVetCareImg from '../assets/images/welcome_vet_care_1795252346358.jpg';
import serviceDiagnosticsLabImg from '../assets/images/service_diagnostics_lab_1795252345665.jpg';
import servicePreventiveDentalImg from '../assets/images/service_preventive_dental_1795252346015.jpg';
import serviceSurgeryRecoveryImg from '../assets/images/service_surgery_recovery_1795252345143.jpg';
import facilityWaitingLoungeImg from '../assets/images/facility_waiting_lounge_1795252344683.jpg';
import doctorPortraitLeadImg from '../assets/images/doctor_portrait_lead_1795252349159.jpg';
import doctorPortraitFelineImg from '../assets/images/doctor_portrait_feline_1795252346052.jpg';
import blogSeniorDogImg from '../assets/images/blog_senior_dog_1795252346080.jpg';
import blogCatNutritionImg from '../assets/images/blog_cat_nutrition_1795252346422.jpg';

export const MEDIA = {
  heroVetDogCat: heroVetDogCatImg,
  welcomeVetCare: welcomeVetCareImg,
  serviceDiagnosticsLab: serviceDiagnosticsLabImg,
  servicePreventiveDental: servicePreventiveDentalImg,
  serviceSurgeryRecovery: serviceSurgeryRecoveryImg,
  facilityWaitingLounge: facilityWaitingLoungeImg,
  doctorPortraitLead: doctorPortraitLeadImg,
  doctorPortraitFeline: doctorPortraitFelineImg,
  blogSeniorDog: blogSeniorDogImg,
  blogCatNutrition: blogCatNutritionImg,
} as const;

export const CLINIC_INFO = {
  name: 'Verbena Veterinary',
  fullName: 'Verbena Veterinary Clinic',
  tagline: 'Compassionate companion animal medicine grounded in clinical clarity.',
  addressLine: 'Clinic street address confirmed upon opening',
  cityRegion: 'Dedicated companion animal clinic — location details updated prior to launch',
  phoneDisplay: 'Direct clinic reception line (published at opening)',
  emailDisplay: 'care@verbenaveterinary.example',
  whatsappLabel: 'Clinic Reception Enquiry',
  hours: [
    { day: 'Monday – Friday', time: '08:30 – 19:00' },
    { day: 'Saturday', time: '09:00 – 16:00' },
    { day: 'Sunday & Public Holidays', time: 'Urgent triage guidance / By arrangement' },
  ],
  verificationNotice:
    'All clinic addresses, statutory veterinary registrations, facility availability, and authorised client testimonials are published only once formally verified by clinic leadership.',
} as const;

export interface VeterinaryService {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: 'Preventive' | 'Diagnostics' | 'Surgical & Dental' | 'Life-Stage & Urgent';
  summary: string;
  overview: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  dedicatedPagePath?: string;
  benefits: string[];
  procedureSteps: { title: string; detail: string }[];
  preparation: string[];
  typicalDuration: string;
}

export const VETERINARY_SERVICES: VeterinaryService[] = [
  {
    slug: 'general-veterinary-consultation',
    number: '01',
    title: 'General Veterinary Consultation',
    shortTitle: 'General Consultation',
    category: 'Preventive',
    summary:
      'Unhurried nose-to-tail clinical assessments designed to understand your pet’s baseline health, behaviour, and comfort.',
    overview:
      'Every consultation begins with quiet observation and attentive listening. We examine cardiovascular, respiratory, oral, dermatological, and musculoskeletal health at your pet’s pace—explaining our findings in plain language and agreeing on realistic next steps together.',
    image: MEDIA.welcomeVetCare,
    imageAlt: 'Veterinarian greeting a calm golden retriever during a general consultation',
    featured: true,
    benefits: [
      'Calm, fear-reduced examination rooms designed separately for dogs and cats',
      'Thorough physical assessment across major organ systems',
      'Written clinical summary and transparent treatment recommendations',
      'Time dedicated to answering every question before you leave',
    ],
    procedureSteps: [
      {
        title: 'Medical History & Observation',
        detail: 'We review appetite, energy, mobility, and subtle home changes while your pet settles in.',
      },
      {
        title: 'Gentle Nose-to-Tail Examination',
        detail: 'Auscultation of heart and lungs, oral check, abdominal palpation, coat and joint evaluation.',
      },
      {
        title: 'Shared Care Discussion',
        detail: 'Clear walkthrough of clinical observations, optional diagnostics, and practical home guidance.',
      },
    ],
    preparation: [
      'Bring prior vaccination booklets or medical records if transferring from another practice.',
      'Note any current medications, supplements, or dietary brands.',
      'Transport cats in a secure, covered carrier lined with a familiar scent blanket.',
    ],
    typicalDuration: '30 – 45 minutes',
  },
  {
    slug: 'pet-diagnostics-laboratory-testing',
    number: '02',
    title: 'Pet Diagnostics & Laboratory Testing',
    shortTitle: 'Diagnostics & Lab',
    category: 'Diagnostics',
    summary:
      'Timely clinical investigations including blood panels, urinalysis, microscopy, and imaging to guide accurate treatment decisions.',
    overview:
      'Because pets instinctively mask discomfort, objective diagnostic information helps us identify underlying concerns early. Our diagnostic workflow pairs careful physical exams with laboratory testing and imaging so care plans are grounded in clinical evidence.',
    image: MEDIA.serviceDiagnosticsLab,
    imageAlt: 'Veterinarian reviewing diagnostic imaging scans alongside a calm cat',
    featured: true,
    dedicatedPagePath: '/diagnostics',
    benefits: [
      'Evidence-based clinical decision making rather than guesswork',
      'Baseline organ screening prior to anaesthesia or senior life stages',
      'Gentle low-stress sample collection techniques',
      'Direct clinician explanation of every result and reference range',
    ],
    procedureSteps: [
      {
        title: 'Targeted Diagnostic Planning',
        detail: 'Selecting only the tests clinically relevant to your pet’s symptoms or life stage.',
      },
      {
        title: 'Low-Stress Collection & Imaging',
        detail: 'Calm handling during blood draws, cytology, or non-invasive imaging sessions.',
      },
      {
        title: 'Result Interpretation & Care Plan',
        detail: 'Walking you through findings visually and outlining clear medical or dietary steps.',
      },
    ],
    preparation: [
      'Ask reception if an 8-hour food fast is advised for specific blood chemistry panels (water remains available).',
      'Bring a fresh morning urine sample if requested during booking.',
      'Let us know if your pet prefers quiet spaces or gentle pre-visit calming support.',
    ],
    typicalDuration: '30 – 60 minutes',
  },
  {
    slug: 'preventive-healthcare',
    number: '03',
    title: 'Preventive Healthcare',
    shortTitle: 'Preventive Care',
    category: 'Preventive',
    summary:
      'Structured annual and semi-annual wellness reviews tailored to age, breed predisposition, and indoor or outdoor lifestyle.',
    overview:
      'Preventive medicine protects quality of life long before symptoms appear. We partner with families to build sensible parasite protection, weight monitoring, behavioural check-ins, and age-appropriate screening schedules.',
    image: MEDIA.servicePreventiveDental,
    imageAlt: 'Veterinarian performing a gentle wellness check with a stethoscope on a terrier dog',
    dedicatedPagePath: '/preventive-healthcare',
    benefits: [
      'Early detection of metabolic, cardiac, and joint changes',
      'Customised parasite prevention suited to regional exposure risks',
      'Life-stage roadmaps from puppy and kitten milestones through senior years',
      'Reduces avoidable urgent interventions through consistent baseline tracking',
    ],
    procedureSteps: [
      {
        title: 'Lifestyle & Risk Profile',
        detail: 'Evaluating travel, social interaction, garden exposure, and indoor habits.',
      },
      {
        title: 'Comprehensive Wellness Check',
        detail: 'Body condition scoring, coat health, dental grading, and organ screening.',
      },
      {
        title: 'Annual Prevention Calendar',
        detail: 'Clear reminder schedule for boosters, parasite care, and next wellness review.',
      },
    ],
    preparation: [
      'Track any minor changes in drinking habits, coat quality, or sleep patterns.',
      'Bring current parasite prevention packaging to confirm dosing intervals.',
    ],
    typicalDuration: '30 – 40 minutes',
  },
  {
    slug: 'vaccination',
    number: '04',
    title: 'Vaccination',
    shortTitle: 'Vaccinations',
    category: 'Preventive',
    summary:
      'Individualised core and lifestyle-based immunisation protocols preceded by a full clinical health check.',
    overview:
      'Vaccination is never a hurried routine injection. Before administering any vaccine, our veterinarian conducts a thorough physical assessment to ensure your dog or cat is completely healthy, tailoring core and non-core vaccines to genuine exposure needs.',
    image: MEDIA.heroVetDogCat,
    imageAlt: 'Veterinarian comforting a golden retriever and a cat in a bright clinic room',
    benefits: [
      'Evidence-led schedules aligned with modern veterinary immunisation guidelines',
      'Full physical examination included at every vaccination visit',
      'Gentle administration techniques with positive reinforcement',
      'Clear digital and printed immunisation records for boarding or travel',
    ],
    procedureSteps: [
      {
        title: 'Pre-Vaccination Health Assessment',
        detail: 'Confirming normal temperature, hydration, and immune readiness.',
      },
      {
        title: 'Tailored Protocol Selection',
        detail: 'Discussing core protections and lifestyle vaccines relevant to your pet.',
      },
      {
        title: 'Post-Visit Observation Advice',
        detail: 'Practical guidance on mild normal responses and when to contact the clinic.',
      },
    ],
    preparation: [
      'Bring existing vaccination certificates or breeder records.',
      'Allow a quiet evening at home following vaccination visits.',
    ],
    typicalDuration: '20 – 30 minutes',
  },
  {
    slug: 'dental-care',
    number: '05',
    title: 'Dental Care',
    shortTitle: 'Dental Care',
    category: 'Surgical & Dental',
    summary:
      'Oral examinations, periodontal health management, ultrasonic scaling, polishing, and practical home dental coaching.',
    overview:
      'Oral discomfort is one of the most overlooked sources of chronic pain in companion animals. We assess gums, enamel, and periodontal health during every wellness check and provide structured dental treatment alongside realistic home-care routines.',
    image: MEDIA.servicePreventiveDental,
    imageAlt: 'Veterinarian examining a calm dog during a dental and wellness assessment',
    benefits: [
      'Addresses plaque, tartar, gingivitis, and hidden subgingival discomfort',
      'Protects long-term heart, liver, and kidney health linked to oral inflammation',
      'Step-by-step home brushing and dental diet guidance tailored to pet temperament',
      'Careful pain management and post-procedure comfort monitoring',
    ],
    procedureSteps: [
      {
        title: 'Oral Health Grading',
        detail: 'Visual assessment of gingivitis, tartar build-up, and tooth stability.',
      },
      {
        title: 'Comprehensive Dental Procedure',
        detail: 'Where clinically indicated, full-mouth charting, ultrasonic scaling, and polishing under monitored anaesthesia.',
      },
      {
        title: 'Home Maintenance Coaching',
        detail: 'Demonstrating stress-free brushing or veterinary-approved dental adjuncts.',
      },
    ],
    preparation: [
      'For initial dental assessments, no fasting is required.',
      'For scheduled dental procedures, our team provides written fasting and morning arrival instructions.',
    ],
    typicalDuration: '30 min assessment / Day-stay procedure',
  },
  {
    slug: 'surgical-procedures',
    number: '06',
    title: 'Surgical Procedures',
    shortTitle: 'Surgical Care',
    category: 'Surgical & Dental',
    summary:
      'Dedicated soft-tissue and routine surgical care prioritising anaesthetic safety, multimodal pain control, and calm recovery.',
    overview:
      'Entrusting your pet for surgery requires complete confidence. Every surgical patient receives individualized pre-anaesthetic screening, continuous physiological monitoring, tailored analgesia, and a quiet, temperature-controlled recovery space.',
    image: MEDIA.serviceSurgeryRecovery,
    imageAlt: 'Pristine modern veterinary surgical and treatment suite bathed in clean clinical light',
    dedicatedPagePath: '/surgery-and-treatment',
    benefits: [
      'Pre-anaesthetic health screening tailored to age and clinical status',
      'Dedicated surgical suite with strict aseptic protocols',
      'Continuous vital-sign monitoring throughout anaesthesia and recovery',
      'Clear written discharge care and direct follow-up check-ins',
    ],
    procedureSteps: [
      {
        title: 'Pre-Surgical Consultation & Screening',
        detail: 'Reviewing surgical goals, bloodwork, and exact recovery expectations.',
      },
      {
        title: 'Monitored Procedure & Analgesia',
        detail: 'Aseptic surgical care supported by individualised anaesthetic protocols.',
      },
      {
        title: 'Quiet Recovery & Discharge Handover',
        detail: 'Close observation until fully comfortable, followed by a nurse-led home-care briefing.',
      },
    ],
    preparation: [
      'Follow the written pre-operative fasting times provided by our clinical team.',
      'Prepare a quiet, warm, low-jump resting space at home prior to collection.',
      'Confirm any regular daily medications with our veterinarian before surgery morning.',
    ],
    typicalDuration: 'Day admission with scheduled discharge',
  },
  {
    slug: 'pet-dermatology',
    number: '07',
    title: 'Pet Dermatology',
    shortTitle: 'Dermatology',
    category: 'Diagnostics',
    summary:
      'Structured investigation and long-term management of itchy skin, recurrent ear infections, allergies, and coat concerns.',
    overview:
      'Chronic itching, paw licking, and recurring ear irritation affect both your pet’s sleep and daily comfort. We move beyond temporary symptom relief by systematically identifying environmental, dietary, parasitic, or infectious triggers.',
    image: MEDIA.blogCatNutrition,
    imageAlt: 'Healthy glossy-coated shorthair cat sitting calmly in sunlit home interior',
    benefits: [
      'Root-cause dermatological workups including cytology and coat microscopy',
      'Structured dietary elimination trials and environmental allergen guidance',
      'Gentle ear care protocols to prevent painful recurrence',
      'Sustainable maintenance plans that fit everyday family life',
    ],
    procedureSteps: [
      {
        title: 'Detailed Skin & Ear History',
        detail: 'Mapping seasonality, diet, home environment, and prior responses.',
      },
      {
        title: 'Microscopic & Cytology Evaluation',
        detail: 'Checking for secondary bacterial, yeast, or parasitic involvement.',
      },
      {
        title: 'Targeted Relief & Barrier Support',
        detail: 'Combining soothing therapy with long-term trigger management.',
      },
    ],
    preparation: [
      'Avoid medicated baths or ear cleaners for 48 hours prior to assessment unless advised otherwise.',
      'Bring photographs of flare-ups if symptoms come and go.',
    ],
    typicalDuration: '30 – 45 minutes',
  },
  {
    slug: 'nutrition-and-wellness',
    number: '08',
    title: 'Nutrition & Wellness',
    shortTitle: 'Nutrition & Wellness',
    category: 'Preventive',
    summary:
      'Evidence-based dietary guidance for growth, healthy weight management, sensitive digestion, and medical conditions.',
    overview:
      'Navigating pet food marketing can feel overwhelming. Our nutrition consultations provide objective, science-backed guidance calibrated to caloric requirements, life stage, body condition score, and any kidney, gastrointestinal, or joint needs.',
    image: MEDIA.blogCatNutrition,
    imageAlt: 'Glossy-coated cat beside ceramic food and water bowls on stone surface',
    benefits: [
      'Objective body condition and muscle condition scoring',
      'Calorie-calculated feeding plans for gentle, sustainable weight balance',
      'Therapeutic diet support for urinary, renal, allergic, or digestive care',
      'Clear transition schedules to avoid gastrointestinal upset',
    ],
    procedureSteps: [
      {
        title: 'Current Diet Audit',
        detail: 'Reviewing primary meals, treats, chews, and feeding routines.',
      },
      {
        title: 'Metabolic & Body Assessment',
        detail: 'Assessing ideal target weight and hydration habits.',
      },
      {
        title: 'Tailored Nutrition Plan',
        detail: 'Practical daily gram portions and follow-up weight check-ins.',
      },
    ],
    preparation: [
      'Take photos of the ingredient list and nutrition panel on your pet’s current food bags.',
      'Estimate daily treats and table extras honestly—it helps us calibrate accurately.',
    ],
    typicalDuration: '30 minutes',
  },
  {
    slug: 'emergency-veterinary-care',
    number: '09',
    title: 'Urgent & Emergency Veterinary Care',
    shortTitle: 'Urgent Care',
    category: 'Life-Stage & Urgent',
    summary:
      'Prompt clinical triage, stabilisation, and compassionate urgent assessment during clinic hours with clear after-hours guidance.',
    overview:
      'When an unexpected injury, sudden illness, or toxin exposure occurs, calm clinical triage matters most. During operating hours we prioritise urgent assessments, and we maintain transparent guidance on trusted 24-hour emergency referral pathways outside clinic hours.',
    image: MEDIA.serviceDiagnosticsLab,
    imageAlt: 'Veterinarian assessing diagnostic information for urgent companion animal care',
    benefits: [
      'Immediate triage assessment upon arrival for urgent symptoms',
      'Clear telephone guidance before you travel to the clinic',
      'Focused stabilisation, pain relief, and rapid diagnostic checks',
      'Honest coordination with specialty or 24-hour hospital teams when required',
    ],
    procedureSteps: [
      {
        title: 'Rapid Triage & Stabilisation',
        detail: 'Assessing breathing, circulation, pain, and neurological alertness immediately.',
      },
      {
        title: 'Focused Urgent Diagnostics',
        detail: 'Identifying acute causes swiftly so targeted treatment begins without delay.',
      },
      {
        title: 'Transparent Care & Referral Plan',
        detail: 'Clear updates at every step, including seamless overnight transfer if needed.',
      },
    ],
    preparation: [
      'Call ahead whenever possible so our team can prepare a quiet triage space.',
      'If toxin ingestion is suspected, bring the packaging or a clear photo of the label.',
      'Keep injured pets warm, quiet, and safely supported during transport.',
    ],
    typicalDuration: 'Prioritised immediately during clinic hours',
  },
  {
    slug: 'senior-pet-care',
    number: '10',
    title: 'Senior Pet Care',
    shortTitle: 'Senior Pet Care',
    category: 'Life-Stage & Urgent',
    summary:
      'Dignified, proactive healthcare supporting mobility, comfort, organ function, and cognitive wellbeing in ageing dogs and cats.',
    overview:
      'Ageing is not a disease—it is a life stage that deserves thoughtful, proactive comfort. Through twice-yearly senior reviews, arthritis management, blood pressure checks, and home-adaptation advice, we help older pets enjoy calm, comfortable golden years.',
    image: MEDIA.blogSeniorDog,
    imageAlt: 'Peaceful senior golden retriever resting comfortably by a sunlit architectural window',
    benefits: [
      'Twice-yearly baseline screening to spot subtle kidney, thyroid, or cardiac shifts',
      'Multimodal mobility and osteoarthritis comfort plans',
      'Blood pressure, vision, and cognitive wellness assessments',
      'Compassionate quality-of-life discussions anchored in dignity and warmth',
    ],
    procedureSteps: [
      {
        title: 'Comfort & Mobility Review',
        detail: 'Evaluating stair navigation, rising stiffness, sleep quality, and appetite.',
      },
      {
        title: 'Senior Organ & Blood Pressure Check',
        detail: 'Gentle screening tailored to older canine and feline physiology.',
      },
      {
        title: 'Personalised Comfort Roadmap',
        detail: 'Combining nutrition, home ergonomics, and medical support as needed.',
      },
    ],
    preparation: [
      'Short phone videos of your pet walking or rising at home are enormously helpful.',
      'Note changes in thirst, nighttime restlessness, or reluctance to jump.',
    ],
    typicalDuration: '40 – 50 minutes',
  },
];

export interface DoctorProfile {
  slug: string;
  roleTitle: string;
  department: 'Preventive & General' | 'Diagnostics & Internal' | 'Surgery & Dental' | 'Feline Care';
  credentialsNotice: string;
  shortBio: string;
  fullPhilosophy: string;
  areasOfExpertise: string[];
  consultationFocus: string[];
  portrait: string;
  portraitAlt: string;
  preferredServiceSlug: string;
}

export const DOCTOR_PROFILES: DoctorProfile[] = [
  {
    slug: 'medical-director-companion-medicine',
    roleTitle: 'Lead Veterinarian — Companion Animal Medicine',
    department: 'Preventive & General',
    credentialsNotice: 'Verified clinician name, degree & statutory registration published upon clinic launch',
    shortBio:
      'Leads clinical standards across preventive healthcare, internal medicine consultations, and fear-reduced patient handling for dogs and cats.',
    fullPhilosophy:
      'Great veterinary medicine combines diagnostic rigour with unhurried empathy. Every consultation is structured so pet parents understand not just what we recommend, but why it matters for their companion’s long-term comfort.',
    areasOfExpertise: [
      'Preventive Companion Animal Medicine',
      'Chronic Disease & Senior Wellness Management',
      'Fear-Reduced Clinical Handling',
      'Client Education & Care Planning',
    ],
    consultationFocus: [
      'Comprehensive annual & senior wellness reviews',
      'Complex multi-system medical assessments',
      'Second-opinion care plan walkthroughs',
    ],
    portrait: MEDIA.doctorPortraitLead,
    portraitAlt: 'Editorial portrait of Lead Veterinarian in tailored deep plum clinical coat',
    preferredServiceSlug: 'general-veterinary-consultation',
  },
  {
    slug: 'feline-medicine-diagnostics-clinician',
    roleTitle: 'Senior Clinician — Feline Medicine & Diagnostics',
    department: 'Feline Care',
    credentialsNotice: 'Verified clinician name, degree & statutory registration published upon clinic launch',
    shortBio:
      'Dedicated to calm feline consultations, in-house diagnostic interpretation, and subtle early-stage metabolic and dermatological care.',
    fullPhilosophy:
      'Cats communicate discomfort quietly. By creating acoustically calm spaces, reading subtle feline body language, and pairing gentle exams with accurate diagnostics, we transform how cats and their families experience veterinary visits.',
    areasOfExpertise: [
      'Feline-Friendly Clinical Consultations',
      'Diagnostic Imaging & Laboratory Interpretation',
      'Veterinary Dermatology & Allergy Management',
      'Feline Renal & Endocrine Care',
    ],
    consultationFocus: [
      'Low-stress feline health checks & senior cat screening',
      'Diagnostic imaging and bloodwork interpretation',
      'Chronic skin, coat, and ear investigations',
    ],
    portrait: MEDIA.doctorPortraitFeline,
    portraitAlt: 'Editorial portrait of Senior Feline Clinician in botanical teal scrubs holding a calm ginger cat',
    preferredServiceSlug: 'pet-diagnostics-laboratory-testing',
  },
  {
    slug: 'surgical-dental-care-clinician',
    roleTitle: 'Veterinary Clinician — Surgery & Dental Care',
    department: 'Surgery & Dental',
    credentialsNotice: 'Verified clinician name, degree & statutory registration published upon clinic launch',
    shortBio:
      'Oversees soft-tissue surgical protocols, comprehensive veterinary dentistry, individualised anaesthetic safety, and post-operative pain management.',
    fullPhilosophy:
      'Surgical and dental care should never feel intimidating for families. From pre-anaesthetic screening through warm recovery and clear discharge notes, every detail is engineered for safety and gentle healing.',
    areasOfExpertise: [
      'Soft-Tissue Veterinary Surgery',
      'Preventive & Restorative Periodontal Dentistry',
      'Individualised Anaesthesia & Pain Management',
      'Post-Operative Recovery Protocols',
    ],
    consultationFocus: [
      'Pre-surgical consultations and risk reviews',
      'Comprehensive oral and periodontal evaluations',
      'Post-operative healing assessments',
    ],
    portrait: MEDIA.welcomeVetCare,
    portraitAlt: 'Veterinary clinician comforting a golden retriever in a sunlit consultation suite',
    preferredServiceSlug: 'surgical-procedures',
  },
];

export interface ClinicFacility {
  id: string;
  name: string;
  zone: string;
  summary: string;
  details: string[];
  image: string;
  imageAlt: string;
}

export const CLINIC_FACILITIES: ClinicFacility[] = [
  {
    id: 'waiting-lounge',
    name: 'Calm Pet-Friendly Waiting Lounge',
    zone: 'Arrival & Reception',
    summary:
      'Acoustic zoning, natural daylight, and thoughtful visual separation between canine and feline seating help lower anxiety from the moment you arrive.',
    details: [
      'Elevated carrier rests for cats away from floor-level foot traffic',
      'Non-slip architectural flooring designed for senior joints',
      'Soft lighting and pheromone-diffused calm zones',
    ],
    image: MEDIA.facilityWaitingLounge,
    imageAlt: 'Sunlit modern veterinary clinic waiting lounge with curved white walls and deep plum seating',
  },
  {
    id: 'consultation-suites',
    name: 'Private Consultation Suites',
    zone: 'Clinical Assessment',
    summary:
      'Unhurried, quiet examination rooms featuring cushioned floor mats for floor-level dog exams and warm padded tables for smaller companions.',
    details: [
      'Dedicated canine and feline examination spaces',
      'Warm ambient daylight with acoustic privacy doors',
      'Direct digital display screens to review care plans together',
    ],
    image: MEDIA.welcomeVetCare,
    imageAlt: 'Minimalist consultation suite with veterinarian kneeling beside a relaxed dog',
  },
  {
    id: 'diagnostic-suite',
    name: 'Diagnostic & Laboratory Suite',
    zone: 'Clinical Investigations',
    summary:
      'Equipped to support timely in-house laboratory assessments and diagnostic imaging review, helping clinicians make informed decisions without unnecessary waiting.',
    details: [
      'Dedicated sample preparation and microscopy workbench',
      'Quiet imaging setup designed for gentle positioning',
      'Digital diagnostic display for visual pet-parent walkthroughs',
    ],
    image: MEDIA.serviceDiagnosticsLab,
    imageAlt: 'Modern veterinary diagnostic suite with digital imaging monitor and calm cat',
  },
  {
    id: 'treatment-surgical',
    name: 'Treatment & Surgical Suite',
    zone: 'Procedures & Dentistry',
    summary:
      'A dedicated clinical environment structured around strict hygiene protocols, modern surgical lighting, and individualised anaesthetic monitoring.',
    details: [
      'Clean-zone surgical and dental preparation separation',
      'Dedicated vital-sign monitoring throughout procedures',
      'Structured instrument sterilisation workflow',
    ],
    image: MEDIA.serviceSurgeryRecovery,
    imageAlt: 'Spotless modern veterinary surgical suite with overhead surgical lamp and botanical teal cabinetry',
  },
  {
    id: 'recovery-spaces',
    name: 'Quiet Recovery Spaces',
    zone: 'Post-Procedure Comfort',
    summary:
      'Warm, closely observed recovery enclosures positioned within direct line-of-sight of our clinical nursing team for peaceful waking.',
    details: [
      'Separate low-noise recovery areas for dogs and cats',
      'Active thermal comfort and soft supportive bedding',
      'Continuous post-procedure comfort and pain scoring',
    ],
    image: MEDIA.blogSeniorDog,
    imageAlt: 'Serene resting space with soft natural light and supportive bedding',
  },
];

export const CARE_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Book an Appointment',
    description:
      'Choose a convenient consultation window online or by phone, sharing your pet’s species, age, and any calm-handling preferences.',
  },
  {
    step: '02',
    title: 'Visit the Clinic',
    description:
      'Arrive to a quiet, daylight-filled lounge with thoughtful separation for dogs and cats so your pet settles comfortably.',
  },
  {
    step: '03',
    title: 'Veterinary Assessment',
    description:
      'Receive an unhurried, gentle physical examination and any clinically relevant diagnostics explained step by step.',
  },
  {
    step: '04',
    title: 'Recommended Care Plan',
    description:
      'Review clear options, transparent expectations, and written clinical guidance tailored to your pet and family routine.',
  },
  {
    step: '05',
    title: 'Follow-up Guidance',
    description:
      'Ongoing post-visit support, recovery check-ins, and timely reminders for preventive care milestones.',
  },
];

export interface BlogArticle {
  slug: string;
  title: string;
  category: 'Preventive Care' | 'Urgent Signs' | 'Nutrition' | 'Dental Health' | 'Senior Care' | 'Dermatology';
  readTime: string;
  publishedLabel: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  keyTakeaway: string;
  sections: { heading: string; body: string }[];
  relatedServiceSlug: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'essential-vaccinations-for-dogs-and-cats',
    title: 'Essential Vaccinations for Dogs and Cats: Building Lifelong Protection',
    category: 'Preventive Care',
    readTime: '5 min read',
    publishedLabel: 'Veterinary Care Guide',
    excerpt:
      'How core and lifestyle vaccinations work together across puppy, kitten, and adult stages—and why every booster starts with a full health exam.',
    image: MEDIA.heroVetDogCat,
    imageAlt: 'Veterinarian sitting warmly with a golden retriever and a British shorthair cat',
    keyTakeaway:
      'Modern vaccination schedules are never one-size-fits-all. Core vaccines protect against severe, widespread diseases, while lifestyle vaccines are selected based on travel, boarding, and outdoor exposure.',
    sections: [
      {
        heading: 'Core vs. Lifestyle Immunisation',
        body: 'Core vaccines are recommended for nearly every dog and cat regardless of lifestyle because the diseases they guard against are serious and widespread. Lifestyle (non-core) vaccines are discussed individually based on whether your pet visits parks, kennels, grooming salons, or outdoor woodland areas.',
      },
      {
        heading: 'Why Puppies and Kittens Need a Primary Series',
        body: 'Young animals inherit temporary antibodies from their mother that gradually fade over the first 16 weeks of life. A staged primary series ensures that once maternal antibodies wane, your puppy or kitten builds durable, independent immunity without gaps in protection.',
      },
      {
        heading: 'The Value of the Pre-Vaccination Health Check',
        body: 'Before any vaccination is given, a thorough clinical exam checks heart rate, coat condition, dental health, and weight trends. That annual conversation often uncovers subtle health shifts long before they become uncomfortable.',
      },
    ],
    relatedServiceSlug: 'vaccination',
  },
  {
    slug: 'preventive-healthcare-for-senior-pets',
    title: 'Preventive Healthcare for Senior Pets: Supporting Their Golden Years',
    category: 'Senior Care',
    readTime: '6 min read',
    publishedLabel: 'Life-Stage Guide',
    excerpt:
      'Recognising subtle shifts in joint comfort, hydration, and organ health so ageing dogs and cats stay active, settled, and pain-free.',
    image: MEDIA.blogSeniorDog,
    imageAlt: 'Peaceful senior golden retriever resting beside a sunlit window',
    keyTakeaway:
      'Because companion animals age faster than humans, transitioning to twice-yearly wellness checks around age seven helps catch manageable kidney, thyroid, dental, and joint changes early.',
    sections: [
      {
        heading: 'When Is a Pet Considered Senior?',
        body: 'Most cats and small-to-medium dogs enter their senior years around seven to eight years of age, while giant dog breeds benefit from senior screening slightly earlier, around five to six years old.',
      },
      {
        heading: 'Subtle Signs Often Mistaken for “Just Slowing Down”',
        body: 'Hesitating before jumping onto a sofa, sleeping more deeply, stiffness after naps, or drinking slightly more water are frequently signs of treatable joint discomfort or early metabolic changes rather than inevitable ageing.',
      },
      {
        heading: 'Simple Home Adjustments That Make a Difference',
        body: 'Non-slip rugs on smooth floors, raised food and water bowls, warm orthopaedic bedding away from draughts, and low-entry litter trays for senior cats dramatically improve everyday comfort alongside veterinary care.',
      },
    ],
    relatedServiceSlug: 'senior-pet-care',
  },
  {
    slug: 'understanding-pet-nutrition',
    title: 'Understanding Pet Nutrition: Reading Beyond the Front of the Bag',
    category: 'Nutrition',
    readTime: '5 min read',
    publishedLabel: 'Nutrition Guide',
    excerpt:
      'How to evaluate complete-and-balanced nutrition, calibrate daily portions accurately, and transition diets smoothly without digestive upset.',
    image: MEDIA.blogCatNutrition,
    imageAlt: 'Healthy shorthair cat sitting beside minimalist ceramic bowls',
    keyTakeaway:
      'Maintaining a lean, healthy body condition score is one of the most impactful preventive steps a pet parent can take for joint longevity and metabolic health.',
    sections: [
      {
        heading: 'Complete Nutrition Over Marketing Buzzwords',
        body: 'Front-of-pack imagery rarely reflects nutritional completeness. Look for diets formulated to meet recognised nutritional adequacy standards for your pet’s specific life stage—growth, adult maintenance, or senior support.',
      },
      {
        heading: 'Measuring Portions and Accounting for Treats',
        body: 'Using a simple kitchen scale rather than an estimated scoop prevents gradual weight creep. Keeping treats below 10% of daily calories preserves nutritional balance while still rewarding positive training.',
      },
      {
        heading: 'Transitioning to a New Food Gently',
        body: 'Introduce dietary changes gradually over 7 to 10 days—starting with 25% new food mixed with 75% current food—so gut flora adapts comfortably.',
      },
    ],
    relatedServiceSlug: 'nutrition-and-wellness',
  },
  {
    slug: 'signs-your-pet-may-need-veterinary-attention',
    title: 'Signs Your Pet May Need Veterinary Attention Sooner Rather Than Later',
    category: 'Urgent Signs',
    readTime: '4 min read',
    publishedLabel: 'Clinical Triage Guide',
    excerpt:
      'A practical guide to distinguishing mild watch-and-wait changes from symptoms that warrant prompt veterinary assessment.',
    image: MEDIA.serviceDiagnosticsLab,
    imageAlt: 'Veterinarian reviewing diagnostic scans next to a calm cat',
    keyTakeaway:
      'Trust your instinct—you know your pet’s normal routine best. Laboured breathing, repeated vomiting, collapse, straining to urinate, or suspected toxin exposure always warrant immediate veterinary guidance.',
    sections: [
      {
        heading: 'Urgent Symptoms That Need Prompt Assessment',
        body: 'Difficulty breathing, pale or blue-tinged gums, sudden collapse, inability to pass urine (especially in male cats), bloated or painful abdomen, persistent vomiting, or ingestion of chocolate, grapes, lilies, or human medication should be assessed promptly.',
      },
      {
        heading: 'Subtle Changes Worth Booking a Near-Term Visit',
        body: 'Gradual appetite decline lasting more than 24–48 hours, unexplained weight shifts, increased thirst, hiding in cats, bad breath, or new lumps should be scheduled for a calm diagnostic review.',
      },
      {
        heading: 'Preparing for an Urgent Call',
        body: 'Keep your clinic’s reception number saved, note when symptoms began, and never administer human painkillers—many common household medications are highly toxic to dogs and cats.',
      },
    ],
    relatedServiceSlug: 'emergency-veterinary-care',
  },
  {
    slug: 'dental-health-for-dogs-and-cats',
    title: 'Dental Health for Dogs and Cats: Protecting More Than Just Their Smile',
    category: 'Dental Health',
    readTime: '5 min read',
    publishedLabel: 'Oral Care Guide',
    excerpt:
      'Why periodontal care starts early, signs of hidden oral discomfort, and gentle ways to introduce toothbrushing at home.',
    image: MEDIA.servicePreventiveDental,
    imageAlt: 'Veterinarian performing a gentle examination on an attentive dog',
    keyTakeaway:
      'Pets rarely stop eating even with painful dental disease. Checking gum margins regularly and building gentle daily brushing habits protects both comfort and systemic health.',
    sections: [
      {
        heading: 'Looking Past Fresh Breath',
        body: 'Persistent bad breath, reddish gum lines, yellow-brown tartar along the back molars, or preferring to chew on one side are early indicators of periodontal inflammation.',
      },
      {
        heading: 'Building a Stress-Free Brushing Habit',
        body: 'Always use pet-specific enzymatic toothpaste (never human toothpaste). Start by letting your dog or cat taste the paste off a finger, gradually introducing soft strokes along the outer cheek teeth over several weeks.',
      },
      {
        heading: 'When Professional Veterinary Dentistry Helps',
        body: 'Once tartar hardens beneath the gumline, brushing alone cannot remove it. Professional veterinary scaling and polishing restores healthy gum tissue so home care becomes effective again.',
      },
    ],
    relatedServiceSlug: 'dental-care',
  },
  {
    slug: 'common-pet-skin-and-coat-concerns',
    title: 'Common Pet Skin and Coat Concerns: Finding Relief Beyond the Itch',
    category: 'Dermatology',
    readTime: '5 min read',
    publishedLabel: 'Dermatology Guide',
    excerpt:
      'Understanding seasonal allergies, ear irritation, and coat dullness—and why methodical diagnosis prevents recurring flare-ups.',
    image: MEDIA.welcomeVetCare,
    imageAlt: 'Veterinarian greeting a golden retriever with a healthy coat in a sunlit clinic room',
    keyTakeaway:
      'Skin flare-ups often look similar on the surface whether caused by parasites, pollen, food sensitivities, or mild infections. Stepwise veterinary diagnostics uncover the true driver.',
    sections: [
      {
        heading: 'Recognising Early Skin Discomfort',
        body: 'Frequent paw chewing, rubbing the face against carpets, head shaking, flaky skin, or thinned fur around the tail base are classic signals that the skin barrier is irritated.',
      },
      {
        heading: 'Why Ear Health Is Linked to Skin Health',
        body: 'The ear canal is lined with specialised skin. Recurrent ear infections are frequently a sign of underlying environmental or dietary sensitivities rather than isolated moisture alone.',
      },
      {
        heading: 'Supporting a Healthy Skin Barrier',
        body: 'Consistent parasite prevention, gentle soap-free veterinary shampoos, and omega-3 fatty acids—guided by a clinician’s diagnosis—help keep skin resilient year-round.',
      },
    ],
    relatedServiceSlug: 'pet-dermatology',
  },
];

export interface FaqItem {
  category: 'Appointments & Visits' | 'Preventive Care' | 'Diagnostics & Surgery' | 'Urgent & Senior Care';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'Appointments & Visits',
    question: 'How should I prepare my cat or anxious dog for their first visit?',
    answer:
      'For cats, leave the carrier out at home a few days ahead with a familiar blanket inside and cover the carrier lightly during travel. For nervous dogs, let our reception team know when booking so we can welcome you directly into a quiet consultation suite and move at your dog’s pace.',
  },
  {
    category: 'Appointments & Visits',
    question: 'What should I bring to an initial veterinary consultation?',
    answer:
      'Please bring any previous vaccination records, recent laboratory results, names of current medications or supplements, and the brand of food your pet eats. Short videos of subtle home behaviours—such as limping or coughing—are also very helpful.',
  },
  {
    category: 'Preventive Care',
    question: 'How often does a healthy adult dog or cat need a wellness examination?',
    answer:
      'Most healthy adult pets benefit from a comprehensive nose-to-tail clinical check once a year. Once pets reach their senior years (typically around age seven), we recommend twice-yearly reviews to detect subtle age-related changes early.',
  },
  {
    category: 'Preventive Care',
    question: 'Do indoor-only cats still need veterinary check-ups and vaccinations?',
    answer:
      'Yes. Indoor cats can still develop dental disease, urinary changes, weight shifts, and kidney or thyroid conditions that show minimal outward signs early on. Core vaccinations and annual examinations remain essential for long-term feline health.',
  },
  {
    category: 'Diagnostics & Surgery',
    question: 'Will I receive a clear explanation of options and expected costs before testing or treatment?',
    answer:
      'Always. Before proceeding with diagnostics, dental procedures, or surgery, our veterinarian explains the clinical purpose of each recommendation and provides a transparent estimate so you can make confident, informed decisions.',
  },
  {
    category: 'Diagnostics & Surgery',
    question: 'How do you keep pets comfortable during and after surgical or dental procedures?',
    answer:
      'Every patient undergoes a pre-anaesthetic assessment, receives individualised multimodal pain management, and is continuously monitored by trained clinical staff through anaesthesia and warm, quiet recovery.',
  },
  {
    category: 'Urgent & Senior Care',
    question: 'What should I do if my pet needs urgent care outside standard opening hours?',
    answer:
      'During clinic opening hours, please call reception immediately so we can triage and prepare for your arrival. Outside operating hours, our telephone greeting and website provide direct contact details for verified 24-hour emergency veterinary hospitals.',
  },
  {
    category: 'Urgent & Senior Care',
    question: 'How can I tell if my senior pet is experiencing joint discomfort?',
    answer:
      'Watch for reluctance to climb stairs or jump into the car, stiffness after resting, grooming less along the lower back (in cats), or slowing down on walks. Modern mobility plans—combining nutrition, home ergonomics, and gentle therapy—can noticeably restore daily comfort.',
  },
];

export interface AuthorisedFeedbackEntry {
  id: string;
  quote: string;
  authorLabel: string;
  petContext: string;
  serviceCategory: string;
  verificationStatus: string;
  isTemplatePreview?: boolean;
}

export const INITIAL_FEEDBACK_ENTRIES: AuthorisedFeedbackEntry[] = [
  {
    id: 'standard-1',
    quote:
      'Verified pet parent testimonials and authorised companion portraits are published here exclusively with written client consent. We never display fabricated reviews.',
    authorLabel: 'Clinic Transparency Standard',
    petContext: 'Verified Consent Policy · Dogs & Cats',
    serviceCategory: 'General Consultation & Preventive Care',
    verificationStatus: 'Ready for verified client stories',
    isTemplatePreview: true,
  },
  {
    id: 'standard-2',
    quote:
      'After every appointment, families are invited to share honest feedback about their pet’s comfort, communication clarity, and clinical care—with permission always requested before publishing a name or photograph.',
    authorLabel: 'Post-Visit Feedback Invitation',
    petContext: 'Authorised Pet Parent Stories',
    serviceCategory: 'Diagnostics, Dental & Surgical Care',
    verificationStatus: 'Published only with written permission',
    isTemplatePreview: true,
  },
];
