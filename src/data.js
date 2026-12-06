import {
  Leaf, Bone, Droplets, Wind, Brain, Heart, Sparkles, Activity, Flame, Filter,
  HeartHandshake, ShieldCheck, Salad, Sprout, Waves, Hand, Sun, Video, PhoneCall,
  Pill, Eye, Flower2,
} from 'lucide-react'

/* ------------------------------------------------------------------ *
 *  EDIT EVERYTHING HERE – the whole website reads from this file.
 * ------------------------------------------------------------------ */

export const SITE = {
  name: 'Vayu Veda Wellness Centre',
  shortName: 'Vayu Veda',
  tagline: 'Holistic Healing & Ayurvedic Centre',
  doctor: 'Dr. Shubham',
  phoneDisplay: '+91 95828 75653',
  phone: '+919582875653',
  whatsapp: '919582875653',
  email: 'vayuveda1@gmail.com',
  addressLines: ['F-2/74, Sector-11,', 'Rohini, Delhi'],
  addressOneLine: 'F-2/74, Sector-11, Rohini, Delhi',
  instagram: 'https://www.instagram.com/vayuvedawellness',
  instagramHandle: '@vayuvedawellness',
  facebook: 'https://www.facebook.com/search/top?q=Vayuveda%20wellness',
  facebookName: 'Vayuveda wellness',
  mapQuery: 'F-2/74 Sector 11 Rohini Delhi',
}

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Consultation' },
  { id: 'conditions', label: 'Conditions' },
  { id: 'therapies', label: 'Therapies' },
  { id: 'doctor', label: 'Doctor' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
]

/* ---------------- Services (how patients can consult) ---------------- */
export const SERVICES = [
  {
    icon: Video,
    title: 'Video Consultation',
    text: 'Consult the doctor face-to-face over video call from the comfort of your home.',
  },
  {
    icon: PhoneCall,
    title: 'On-Call Consultation',
    text: 'Prefer a simple phone call? Discuss your health and get guidance over a call.',
  },
  {
    icon: Pill,
    title: 'All Ayurvedic Medicines',
    text: 'Genuine Ayurvedic medicines prescribed and provided according to your condition.',
  },
]

/* ---------------- Conditions, grouped by category ---------------- */
export const CATEGORIES = [
  {
    id: 'metabolic',
    icon: Activity,
    title: 'Diabetes, Thyroid & PCOS',
    blurb: 'Hormonal and metabolic conditions managed at the root through medicines, diet and lifestyle.',
    items: ['Diabetes', 'Thyroid', 'PCOS'],
  },
  {
    icon: Filter,
    id: 'kidney',
    title: 'Kidney & Urinary Health',
    blurb: 'Support for kidney function and urinary-tract problems.',
    items: ['Kidney stone', 'High creatinine', 'Low GFR', 'UTI'],
  },
  {
    icon: Flame,
    id: 'liver-gut',
    title: 'Liver & Digestive Health',
    blurb: 'From gut metabolism to liver care, because good digestion is the foundation of health.',
    items: ['Fatty liver', 'Liver cirrhosis', 'Gut metabolism', 'Gastritis', 'Hyperacidity', 'Constipation', 'Piles'],
  },
  {
    icon: Sparkles,
    id: 'skin',
    title: 'Skin Disorders',
    blurb: 'Treating skin problems from within, by purifying the blood and balancing the body.',
    items: ['Psoriasis', 'Eczema', 'Acne'],
  },
  {
    icon: Heart,
    id: 'heart',
    title: 'Heart Health',
    blurb: 'Ayurvedic support for heart-related issues along with your ongoing care.',
    items: ['Heart related issues', 'Low ejection fraction'],
  },
  {
    icon: Bone,
    id: 'pain',
    title: 'Bone, Joint & Pain',
    blurb: 'Relief for stiffness and chronic pain with medicines and local therapies.',
    items: ['Knee pain', 'Back pain', 'Sciatica pain', 'Cervical pain'],
  },
  {
    icon: Brain,
    id: 'neuro',
    title: 'Neurological Care',
    blurb: 'Supportive Ayurvedic care for nervous-system conditions.',
    items: ['Parkinson', 'Migraine'],
  },
  {
    icon: Wind,
    id: 'immunity',
    title: 'Allergy & Immunity',
    blurb: 'Build resistance and ease allergy-related troubles naturally.',
    items: ['Allergic rhinitis', 'Immunity'],
  },
  {
    icon: HeartHandshake,
    id: 'sexual',
    title: 'Sexual Health',
    blurb: 'Private, respectful and confidential consultation for both men and women.',
    items: ['Male sexual health', 'Female sexual health'],
  },
]

export const ALL_CONCERNS = CATEGORIES.flatMap((c) => c.items)

/* ---------------- Therapies at the centre ---------------- */
export const THERAPY_GROUPS = [
  {
    icon: Droplets,
    title: 'Oleation & Sudation',
    sub: 'Snehana · Swedana',
    items: [
      { n: 'Abhyanga + Swedan' },
      { n: 'Pizhichil', t: 'Full body / Local' },
      { n: 'Nadi Sweda', t: 'Full / Local' },
      { n: 'Shashtishali Sweda' },
      { n: 'Patra Pinda Sweda (PPS)', t: 'Full / Local' },
      { n: 'Churna Pinda Sweda (CPS)', t: 'Full / Local' },
      { n: 'Valuka Sweda' },
    ],
  },
  {
    icon: Waves,
    title: 'Vasti Therapies',
    sub: 'Medicated vasti · Local pooling',
    items: [
      { n: 'Kashaya Vasti' },
      { n: 'Matra Vasti / Taila Vasti' },
      { n: 'Janu Vasti', t: 'Knee' },
      { n: 'Greeva Vasti', t: 'Neck' },
      { n: 'Kati Vasti', t: 'Lower back' },
    ],
  },
  {
    icon: Eye,
    title: 'Head, Eyes & Nose',
    sub: 'Shiro · Netra · Nasya',
    items: [
      { n: 'Shirodhara' },
      { n: 'Nasya' },
      { n: 'Netra Tarpana / Seka' },
    ],
  },
  {
    icon: Leaf,
    title: 'Local Applications',
    sub: 'Dhara · Lepa · Upanaha',
    items: [
      { n: 'Kashaya Dhara' },
      { n: 'Avagaha' },
      { n: 'Lepa' },
      { n: 'Upanaha / Pichu' },
    ],
  },
]

export const WHY = [
  { icon: Sprout, title: 'Root-cause approach', text: 'We look beyond symptoms to find and treat the underlying imbalance in your body.' },
  { icon: Leaf, title: 'Personalised treatment', text: 'No two bodies are alike. Your medicines and plan are built around your constitution.' },
  { icon: Salad, title: 'Diet & lifestyle guidance', text: 'Simple, practical food and routine changes that you can follow at home.' },
  { icon: Hand, title: 'Personal attention', text: 'Unhurried consultations where you are heard, understood and guided at every step.' },
]

export const STEPS = [
  { icon: Hand, title: 'Book your slot', text: 'Call, WhatsApp or fill the form below. We confirm your timing quickly.' },
  { icon: Video, title: 'Consult the doctor', text: 'By video call, phone call, or in person at our Rohini centre.' },
  { icon: Pill, title: 'Get your plan & medicines', text: 'Ayurvedic medicines, therapies, diet and routine made for you.' },
  { icon: ShieldCheck, title: 'Follow-up & recovery', text: 'Regular reviews so your plan keeps adapting as you improve.' },
]

export const MARQUEE = [
  'Video Consultation', 'Diabetes', 'Kidney Health', 'Psoriasis', 'Liver Care', 'Abhyanga', 'Shirodhara',
  'Thyroid', 'PCOS', 'Knee Pain', 'Sciatica', 'Nasya', 'Migraine', 'Immunity', 'Pizhichil', 'Eczema',
]

export const FAQS = [
  { q: 'Can I consult the doctor online?', a: 'Yes. We offer both video-call and on-call consultations, so you can consult from home. You can also visit us at our centre in Sector-11, Rohini, Delhi.' },
  { q: 'Do you provide the medicines too?', a: 'Yes. We provide Ayurvedic medicines as prescribed for your condition, along with diet and lifestyle guidance.' },
  { q: 'How is Ayurvedic treatment different from conventional medicine?', a: 'Ayurveda takes a personalised and holistic approach. Instead of only managing symptoms, it aims to find and correct the root imbalance using herbal medicines, diet, lifestyle changes and therapies.' },
  { q: 'What happens during the first consultation?', a: 'The doctor will take your medical history and reports, understand your lifestyle, diet and sleep, and decide a plan best suited to you. Please keep your recent reports and current medicine list ready.' },
  { q: 'How long does it take to see results?', a: 'It varies with the condition, its duration and how closely the plan is followed. Some people feel improvement in a few weeks, while long-standing conditions may need longer.' },
  { q: 'Can I take Ayurvedic treatment along with my current medicines?', a: 'In many cases yes. Please tell the doctor about every medicine you are taking so that the plan is safe and complementary. Never stop prescribed medicines without medical advice.' },
  { q: 'How do I book an appointment?', a: 'Call us on +91 95828 75653, message us on WhatsApp, or use the appointment form on this page. We will confirm your timing.' },
]

