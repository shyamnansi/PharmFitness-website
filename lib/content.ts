// All copy for the site. Lines marked DRAFT were written for the redesign
// and need Shyam's sign-off; everything else comes from the live site or his Instagram.

export const APPLY_URL = "/apply";
export const INSTAGRAM_URL = "https://www.instagram.com/pharm.fitness/";

export const nav = [
  { label: "About", href: "/about" },
  { label: "How it works", href: "/#how" },
  { label: "Programmes", href: "/#programmes" },
  { label: "Testimonials", href: "/testimonials" },
];

export const hero = {
  title: "Build the body you deserve",
  line: "One-to-one nutrition and training for professionals.",
};

export const meetShyam = {
  title: "Meet Shyam",
  role: "Certified nutritionist. Registered pharmacist. Coach.",
  paragraphs: [
    "I build personalised online nutrition and training plans for professionals who want sustainable, long-lasting results, combining clinical pharmacy expertise with 19 years of training.",
    "Our plan will adapt to your lifestyle, not the other way round. The goal: tools, knowledge and habits that outlast any single programme.",
    "Every plan is built on peer-reviewed evidence and lived experience: what the data says, how strong the evidence is, and what’s specific to you.",
  ],
  credentials: [
    { role: "Registered pharmacist", value: "MPharm" },
    { role: "Nutritionist", value: "Certified" },
    { role: "Personal trainer", value: "PFCA Level 3" },
  ],
};

export type Result = { slug: string; name: string; detail: string; after: string; quote?: string };
export const results: Result[] = [
  { slug: "paige", name: "Paige", detail: "Weight loss", after: "20 weeks", quote: "In such a better place, not just physically but mentally too." },
  { slug: "sagaar", name: "Sagaar", detail: "Fat loss and strength", after: "20 weeks", quote: "I didn’t have to give up the foods that I grew up on." },
  { slug: "sue", name: "Sue", detail: "Health and fat loss", after: "18 weeks", quote: "Shyam was motivational and set a plan which I could follow easily." },
  // Pete added 26 Nov: 6-month transformation. Goal line is a DRAFT read from the photos; no quote yet (ask Shyam).
  { slug: "pete", name: "Pete", detail: "Fat loss", after: "6 months" },
  { slug: "shyam", name: "Shyam", detail: "His own cut", after: "32 weeks", quote: "Nutrition isn’t about being perfect. It’s about a balance you can keep." }, // DRAFT, adapted from his Madrid post
];

export const goals = [
  { slug: "health", title: "Improve overall health", line: "More energy, better sleep and healthier markers, with food you enjoy." }, // DRAFT
  { slug: "body", title: "Improve body composition", line: "Lose fat and build muscle together, measured by more than the scales." }, // DRAFT
  { slug: "fat", title: "Lose body fat", line: "Sustainable fat loss built on whole foods, satiety and the right deficit for your week." },
  { slug: "muscle", title: "Build muscle and strength", line: "Progressive training and enough fuel to grow, then a plan to keep it." }, // DRAFT
  { slug: "perf", title: "Enhance performance", line: "Fuel and training for Hyrox, running and race day." }, // DRAFT
];

export const steps = [
  { when: "Today", title: "Apply", text: "A short form about your goal and your week. Shyam reads every one himself.", image: "apply" },
  { when: "Within 48 hours", title: "Discovery call", text: "Thirty minutes, free. A deep dive into your goals, training history, lifestyle and preferences, and you decide together if it’s the right fit.", image: "call" }, // 48h: confirm with Shyam
  { when: "Week one", title: "Build the plan", text: "Nutrition and training written from scratch around your life.", image: "plan" },
  { when: "Every week", title: "Coach and refine", text: "A 1:1 check-in, the plan adjusted when it needs to be, and WhatsApp to Shyam in between.", image: "coach" },
];

export const programmes = {
  title: "Monthly, three or six months",
  line: "All three include the full coaching. Six months adds the part most diets skip: coming off the diet and keeping the result.",
  note: "All-in-one packages. No hidden costs, no upsells. Application only: Shyam keeps intake small so he can answer every client himself.",
  plans: [
    {
      // Monthly added 26 Nov. Same core coaching as 3 months, paid month by month (confirm any differences with Shyam).
      label: "Pay monthly", name: "Monthly", button: "Apply for monthly", lit: false, apply: "/apply?programme=monthly",
      items: ["Customised nutrition plan", "Fully personalised training plan", "Weekly 1:1 check-in calls", "24/7 WhatsApp support"],
    },
    {
      label: "All-in-one package", name: "3 months", button: "Apply for 3 months", lit: false, apply: "/apply?programme=3",
      items: ["Customised nutrition plan", "Fully personalised training plan", "Weekly 1:1 check-in calls", "24/7 WhatsApp support"],
    },
    {
      label: "All-in-one package", name: "6 months", button: "Apply for 6 months", lit: true, badge: "Recommended", apply: "/apply?programme=6",
      items: ["Everything in 3 months", "Sustainability and maintenance phase", "Lifestyle integration coaching", "Long-term progression strategy"],
    },
  ],
  price: "Price shared on your call", // confirm with Shyam
};

// Latest posts from @pharm.fitness (taken 9 Nov 2026). On the live site this list
// would come from the Instagram Graph API (or Behold), refreshed hourly.
// fit "contain": landscape or square posts are shown whole over a blurred copy
// instead of being cropped to the tall frame (a before/after would split down the middle).
export const posts: { code: string; date: string; text: string; fit?: "contain" }[] = [
  { code: "Dc8pq8WRg89", date: "6 Sep", text: "Fit for the occasion." },
  { code: "DdhJsXQF7iW", date: "20 Sep", text: "ATHLOS LDN26", fit: "contain" },
  { code: "DdlauuSR5do", date: "22 Sep", text: "Nobody transforms by waiting until they feel ready." },
  { code: "De7cIGqRFI2", date: "25 Oct", text: "Your gut health impacts more than just digestion." },
  { code: "DeSDitsgnHW", date: "9 Oct", text: "What a day it was at my first PFCA PT Club!" },
  { code: "DeCHPKCCmSE", date: "3 Oct", text: "Just a flat white and a afternoon in London" },
  { code: "DdpBll1l8s0", date: "23 Sep", text: "My client’s 3 month transformation.", fit: "contain" },
];

// ---------------------------------------------------------------- Testimonials page
// Words are verbatim from the live testimonials page. Tags are drawn from each quote.

export const testimonialsPage = {
  title: "Outcomes, not opinions.",
  line: "Real clients. Real changes. The numbers and the words behind the work.",
};

// The four before-and-after programmes (photos in public/images/results).
export const transformations: { slug: string; name: string; weeks?: number; length?: string; goal: string }[] = [
  { slug: "paige", name: "Paige", weeks: 20, goal: "Body recomposition" },
  { slug: "sagaar", name: "Sagaar", weeks: 20, goal: "Fat loss and strength" },
  { slug: "sue", name: "Sue", weeks: 18, goal: "Improve health and fat loss" },
  { slug: "pete", name: "Pete", length: "6 months", goal: "Fat loss" }, // goal DRAFT, confirm with Shyam
  { slug: "shyam", name: "Shyam", weeks: 32, goal: "His own programme" },
];

export const testimonials: { name: string; tag: string; quote: string[] }[] = [
  { name: "Paige", tag: "Weight loss", quote: ["Almost a year ago I started with Shyam when I was 82kg, struggling mentally, unmotivated and honestly just not feeling like myself. Today I’m 72kg and in such a better place, not just physically but mentally too. Shyam has supported me and helped me become a happier, healthier and more confident version of myself and not letting me let go of the journey. My son gets a better version of me now too and that means more than anything."] },
  { name: "Sagaar", tag: "7 months", quote: ["Working with Shyam for the past 7 months has been a game changer. Shyam built a plan that aligned with my routine and preferences. I didn’t have to give up the foods that I grew up on, that way the diet was easy to follow and sustainable. Beyond the plan, Shyam’s support, motivation, accountability and attention to detail is what has made all the difference. Shyam is a true professional. He is someone who genuinely cares and is invested in his client’s success."] },
  { name: "Sue", tag: "Diabetes and cholesterol", quote: ["Working with Shyam has been an inspiration. I started this journey because I was becoming confused with conflicting information about health, diabetes and high cholesterol as all diets conflicted. Shyam was motivational and set a plan which I could follow easily."] },
  { name: "Vishnu", tag: "Wedding preparation", quote: ["I was preparing for my wedding and you made the whole process easy to adhere to alongside your daily check-ins which kept me accountable. The nutrition plan incorporated my favourite foods whilst making it feel like I wasn’t dieting at all.", "You understood my needs and what my goals were, and I made amazing progress. You gave me the insights needed to not only prepare for my wedding but for maintaining this going forward day-to-day."] },
  { name: "Rajeev", tag: "Vegetarian", quote: ["Working with Shyam has been one of the best decisions I’ve made for my health and fitness. As a vegetarian, I always found it difficult to follow nutrition plans that were realistic and sustainable, but Shyam created a professional, high-quality nutrition plan tailored perfectly around my preferences and lifestyle. Thanks to his guidance, I’ve lost a significant amount of weight and feel much healthier, fitter, and more confident overall."] },
  { name: "Deepak", tag: "Long-term habits", quote: ["The nutrition plans were clear, professional, and fitted around my own preferences, so it never felt restrictive. The biggest thing for me was the support and accountability. Shyam was always there to check in, motivate me, and keep me on track. Over time, my habits improved and I’ve built a much better approach to nutrition that I know will help my health long-term."] },
  { name: "Faheem", tag: "Eczema and gut health", quote: ["Shyam’s approach was really tailored to me, especially as I have eczema. His pharma knowledge helped give me clarity on foods that supported gut health and overall wellbeing. The plan was focused on weight loss and boosting immunity, but it never felt restrictive. He kept me accountable and motivated throughout, and his support made the process much easier."] },
  { name: "Shakir", tag: "Over 10kg lost", quote: ["Thanks to Shyam for helping me on my fitness journey. I was able to lose over 10kg with relative ease, without cravings or starving myself, whilst still enjoying what I eat.", "This has certainly changed my life for the best and possibly lessons that I will take to my grave. It has become my new lifestyle, and I am loving every bit of my journey."] },
];

// ---------------------------------------------------------------- Apply page
// From the live contact page. Em dashes replaced (11 Nov rule).

export const applyPage = {
  title: "Apply to work together.",
  line: "Pharm Fitness is application-only and intake is limited. Shyam reads every form himself, so expect a personal reply within 48 hours.",
  consent: "By submitting, you agree to be contacted by Pharm Fitness about your application.",
};

export const applyOptions = {
  goal: ["Fat loss & body composition", "Build muscle & strength", "Sports performance / Hyrox", "Health & longevity", "Other / not sure yet"],
  experience: ["New to training", "1–3 years consistent training", "3–5 years consistent training", "5+ years consistent training"],
  programme: ["Monthly coaching", "3 month programme", "6 month programme", "Not sure, discuss on the call"],
  start: ["Immediately", "Within 1 month", "Within 3 months", "Just exploring"],
};

// ---------------------------------------------------------------- Close (all pages)
export const close = {
  eyebrow: "Limited monthly intake",
  title: "Start with the application",
  note: "30-minute discovery call. No fee. No obligation.",
};

// ---------------------------------------------------------------- About page
// From the live About and home pages; em dashes replaced.

export const aboutPage = {
  title: "I’m Shyam.",
  line: "Nineteen years of training and coaching. A decade in pharmacy. One mission: to give working professionals the body, energy and confidence they were promised when they got serious about their goals.",
  forWho: {
    title: "You’ve built success in your career through discipline. Time to apply it to your health.",
    text: [
      "I work with a small number of 1:1 clients at a time. Doctors, lawyers, founders, surgeons. People with demanding jobs, demanding schedules, and a non-negotiable desire to feel and look like the strongest version of themselves.",
      "I’m a Registered Pharmacist (MPharm) and Certified Nutritionist who’s spent the last nineteen years training, eating and learning what actually works.",
    ],
  },
  approach: {
    title: "Evidence and experience",
    text: [
      "My coaching sits on two things: peer-reviewed evidence and lived experience. I bring both perspectives to your coaching: the practitioner who reads the research and understands the science, and the lifelong lifter who has lived inside his own plan.",
      "Every plan I write is reviewed the same way: what does the data say, what’s the strength of the evidence, and what’s specific to this person.",
    ],
  },
  credentials: [
    { role: "Certified Nutritionist", value: "Independent practitioner" },
    { role: "MPharm", value: "Master of Pharmacy" },
    { role: "GPhC", value: "Registered Pharmacist, General Pharmaceutical Council" },
    { role: "PFCA Level 3", value: "Personal trainer" },
    { role: "19 years", value: "Personal training and nutrition practice" },
  ],
  close: {
    title: "Want to work together?",
    line: "Book a 30-minute call. No pressure, no pitch. We’ll talk about where you are, where you want to be, and whether what I do can get you there.",
  },
};

// Answers marked DRAFT go beyond what the live site says and need Shyam's sign-off.
export const faqs: { q: string; a: string }[] = [
  { q: "How does online coaching work?", a: "Everything is one-to-one and remote. You get a nutrition and training plan I write for you, a weekly 1:1 check-in call with me, and 24/7 WhatsApp support in between. I'm based in the Midlands and coach clients worldwide." },
  { q: "What happens after I apply?", a: "I read every application myself and reply within 48 hours. If it looks like a fit, you book a free 30-minute discovery call: a deep dive into your goals, training history, lifestyle and preferences. I write your plan after that." },
  { q: "How do the weekly check-ins work?", a: "Once a week we have a 1:1 call to review your progress, adjust the plan and answer the questions a generic programme can't. Between calls you can message me on WhatsApp." },
  { q: "When do I find out the price?", a: "On your discovery call, before you commit to anything. Both programmes are all-in-one packages, with no hidden costs and no upsells." },
  { q: "Will I have to give up the foods I like?", a: "No. Plans are whole-food focused and built around your likes, dislikes and preferences, including the food you grew up on. Vegetarian plans are no problem." },
  { q: "Can I still eat out and travel?", a: "Yes. Plans are flexible for social events, and you can message me for help before a meal out, a trip or an event." },
  { q: "Do I need a gym?", a: "No. Your training plan is written for where and how you train, whether that's a gym, at home or preparing for an event like Hyrox." }, // DRAFT
  { q: "How much time will it take each week?", a: "Your training is planned around your schedule rather than the other way round, and the weekly check-in is a short call. We'll agree a realistic week together on your discovery call." }, // DRAFT
  { q: "Monthly, three months or six?", a: "Monthly gives you the full coaching, paid month by month. Three months covers the full coaching as one package. Six months adds a sustainability and maintenance phase, lifestyle integration and a long-term progression strategy, so the result lasts after the programme ends. You can decide on your call." },
];
