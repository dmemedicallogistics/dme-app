import type { LucideIcon } from 'lucide-react';
import { Bath, Package, CircleDot, Droplets, Accessibility, Shield, Baby } from 'lucide-react';

export interface Category {
  slug: string;
  icon: LucideIcon;
  title: string;
  /** One line for cards and the products index. */
  summary: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  items: string[];
  whoFor: string[];
  /** What a provider or family needs to send so we can get started. */
  needs: string[];
  coverage: string;
  faqs: { q: string; a: string }[];
}

export const CATEGORIES: Category[] = [
  {
    slug: 'bath-safety',
    icon: Bath,
    title: 'Bath Safety Equipment',
    summary: 'Shower chairs, transfer benches, raised toilet seats and commodes that help prevent falls at home.',
    seoTitle: 'Bath Safety Equipment in Chicagoland | Shower Chairs & Transfer Benches – DME Medical Logistics',
    seoDescription: 'Shower chairs, tub transfer benches, raised toilet seats and bedside commodes delivered to the home across Chicagoland. We verify insurance and request prior approval when needed.',
    intro: 'The bathroom is where many falls at home happen. We supply the equipment that makes bathing and toileting safer, matched to the patient\u2019s height, weight and bathroom, and delivered ready to use.',
    items: [
      'Shower chairs and bath stools, with or without a backrest',
      'Tub transfer benches',
      'Raised toilet seats, with or without arms',
      'Bedside commodes (3-in-1)',
      'Bathtub and toilet safety rails',
    ],
    whoFor: [
      'Patients going home after surgery or a hospital stay',
      'Older adults with balance or strength concerns',
      'Anyone who has trouble getting in and out of the tub or off the toilet',
    ],
    needs: [
      'A prescription or signed order from the patient\u2019s doctor',
      'The patient\u2019s height and weight, so the item\u2019s weight rating fits',
      'A copy of the insurance card',
    ],
    coverage: 'Illinois Medicaid covers many bath safety items with a doctor\u2019s order, and some need prior approval, which we request. Private plans vary, and some bath items are not covered. We confirm coverage and tell you about any cost before anything ships.',
    faqs: [
      { q: 'How do I know which shower chair is right?', a: 'Tell us the patient\u2019s height, weight and whether they shower in a tub or a stall. We match the item to those details and its weight rating.' },
      { q: 'Do you install anything?', a: 'No. We do not do in-home installation. Everything we supply ships ready to use.' },
    ],
  },
  {
    slug: 'incontinence-supplies',
    icon: Package,
    title: 'Incontinence Supplies',
    summary: 'Adult briefs, pull-ups, pads and underpads delivered monthly in plain packaging.',
    seoTitle: 'Incontinence Supplies Delivered Monthly in Chicagoland | Adult Briefs & Pull-Ups – DME Medical Logistics',
    seoDescription: 'Adult briefs, protective underwear (pull-ups), bladder control pads and underpads in youth, adult and bariatric sizes, delivered monthly to the home across Chicagoland.',
    intro: 'Incontinence supplies are one of our core specialties. We fit the right product and size, deliver it to the home each month in plain packaging, and check in before every refill so nothing runs out.',
    items: [
      'Adult briefs (tab-style)',
      'Protective underwear (pull-ups)',
      'Youth and bariatric sizes',
      'Bladder control pads and liners',
      'Disposable underpads (chux)',
    ],
    whoFor: [
      'Adults and children over 3 with bladder or bowel incontinence',
      'Patients cared for at home by family or a home health agency',
      'Caregivers who want supplies to arrive on a schedule',
    ],
    needs: [
      'A signed order from the patient\u2019s doctor with the product, quantity per month and diagnosis',
      'Waist and hip measurements, height and weight, so the size fits',
      'A copy of the insurance card',
    ],
    coverage: 'Illinois Medicaid covers incontinence supplies with a doctor\u2019s order, up to monthly limits; larger amounts need prior approval, which we request. Many private plans do not cover incontinence supplies, and we check before anything ships. See our Illinois Medicaid page for how Medicaid orders work.',
    faqs: [
      { q: 'How do I know what size to order?', a: 'Sizes go by waist and hip measurements. Send us those along with height and weight, and we match the product. Smaller adults often fit youth sizes better.' },
      { q: 'How often are supplies delivered?', a: 'Once a month. We contact the patient or caregiver before each delivery to confirm the supplies are still needed and nothing has changed.' },
      { q: 'Is the packaging discreet?', a: 'Yes. Supplies arrive in plain boxes.' },
    ],
  },
  {
    slug: 'ostomy-supplies',
    icon: CircleDot,
    title: 'Ostomy Supplies',
    summary: 'Pouches, skin barriers and accessories shipped monthly so nothing runs out.',
    seoTitle: 'Ostomy Supplies Delivered in Chicagoland | Pouches & Skin Barriers – DME Medical Logistics',
    seoDescription: 'Ostomy pouches, skin barriers, flanges and accessories delivered monthly to the home across Chicagoland, with refills coordinated for you.',
    intro: 'We supply the ostomy products the patient already uses or that their care team prescribes, and we coordinate monthly refills so supplies arrive before they run low.',
    items: [
      'Drainable and closed pouches',
      'One-piece and two-piece systems',
      'Skin barriers, flanges and wafers',
      'Barrier rings, paste and adhesive removers',
      'Belts and other accessories',
    ],
    whoFor: [
      'Patients with a colostomy, ileostomy or urostomy',
      'Patients going home after ostomy surgery',
    ],
    needs: [
      'A signed order with the products, sizes and quantity per month',
      'The brand and product numbers the patient uses now, if known',
      'A copy of the insurance card',
    ],
    coverage: 'Ostomy supplies are commonly covered by Illinois Medicaid and private plans with a doctor\u2019s order, within monthly quantity limits. We confirm the patient\u2019s coverage before the first shipment.',
    faqs: [
      { q: 'Can I keep the brand I already use?', a: 'In most cases, yes. Send us the brand and product numbers and we check availability and coverage.' },
    ],
  },
  {
    slug: 'urological-supplies',
    icon: Droplets,
    title: 'Urological & Catheter Supplies',
    summary: 'Intermittent and external catheters, collection devices and drainage bags, shipped discreetly.',
    seoTitle: 'Catheter & Urological Supplies in Chicagoland | Intermittent & External Catheters – DME Medical Logistics',
    seoDescription: 'Intermittent catheters, male external catheters, female urinary collection devices and drainage bags delivered to the home across Chicagoland.',
    intro: 'We supply sterile catheter and collection supplies to the home, matched to the patient\u2019s order and shipped discreetly, with refills coordinated each month.',
    items: [
      'Intermittent catheters, straight and coude tip',
      'Male external catheters',
      'Female urinary collection devices',
      'Leg bags and bedside drainage bags',
      'Catheter lubricant',
    ],
    whoFor: [
      'Patients who self-catheterize',
      'Patients with urinary retention or incontinence managed with a catheter',
    ],
    needs: [
      'A signed order with the catheter type, size and number used per day',
      'The diagnosis supporting the order',
      'A copy of the insurance card',
    ],
    coverage: 'Catheter supplies are commonly covered by Illinois Medicaid and private plans with a doctor\u2019s order. Some items and higher quantities need prior approval, which we request. We confirm coverage before anything ships.',
    faqs: [
      { q: 'How many catheters can a patient get each month?', a: 'It depends on the doctor\u2019s order and the plan\u2019s monthly limit. We check both before the first shipment and request approval when more are needed.' },
    ],
  },
  {
    slug: 'mobility-aids',
    icon: Accessibility,
    title: 'Mobility Aids',
    summary: 'Canes, quad canes, walkers, rollators and crutches.',
    seoTitle: 'Walkers, Rollators & Canes in Chicagoland | Mobility Aids – DME Medical Logistics',
    seoDescription: 'Canes, quad canes, walkers, rollators and crutches delivered to the home across Chicagoland.',
    intro: 'Everyday walking aids that help patients get around safely, sized to the patient and delivered ready to use. They pair naturally with our bath safety line.',
    items: [
      'Canes and quad canes',
      'Standard and wheeled walkers',
      'Rollators with a seat',
      'Walker seats and platform attachments',
      'Forearm and underarm crutches',
    ],
    whoFor: [
      'Patients recovering from surgery or an injury',
      'Older adults with balance or strength concerns',
    ],
    needs: [
      'A prescription or signed order from the patient\u2019s doctor',
      'The patient\u2019s height and weight',
      'A copy of the insurance card',
    ],
    coverage: 'Illinois Medicaid and many private plans cover walking aids with a doctor\u2019s order. We confirm coverage and tell you about any cost before anything ships.',
    faqs: [
      { q: 'Do you rent equipment?', a: 'No. Everything we supply is purchased, and it ships ready to use.' },
    ],
  },
  {
    slug: 'breast-pumps',
    icon: Baby,
    title: 'Breast Pumps',
    summary: 'Electric and manual breast pumps for new and expecting mothers, shipped to the home.',
    seoTitle: 'Breast Pumps Through Illinois Medicaid and Insurance in Chicagoland – DME Medical Logistics',
    seoDescription: 'Electric and manual breast pumps for new and expecting mothers, delivered to the home across Chicagoland. We check your coverage before anything ships.',
    intro: 'We supply breast pumps to new and expecting mothers and ship them to the home, so the pump is ready when the baby arrives.',
    items: [
      'Double electric breast pumps',
      'Manual breast pumps',
      'Replacement parts and accessories',
    ],
    whoFor: [
      'Expecting mothers in the last weeks of pregnancy',
      'New mothers who are breastfeeding',
    ],
    needs: [
      'A prescription from the mother\u2019s doctor, midwife or nurse practitioner',
      'The expected or actual delivery date',
      'A copy of the insurance card',
    ],
    coverage: 'Illinois Medicaid covers one breast pump a year with a prescription, and most private plans cover one per pregnancy. We confirm coverage before anything ships.',
    faqs: [
      { q: 'When can I get my pump?', a: 'Many plans let you get it before the baby is born. Call us with your due date and we check what your plan allows.' },
    ],
  },
  {
    slug: 'walking-boots-and-braces',
    icon: Shield,
    title: 'Walking Boots & Braces',
    summary: 'Ready-made walking boots and knee and ankle braces for recovery after an injury or surgery.',
    seoTitle: 'Walking Boots & Braces in Chicagoland – DME Medical Logistics',
    seoDescription: 'Ready-made walking boots and knee and ankle braces delivered to the home across Chicagoland. We verify insurance before anything ships.',
    intro: 'Ready-made (off-the-shelf) walking boots and braces for patients recovering from a fracture, sprain or surgery. We do not supply custom-made orthotics.',
    items: [
      'Tall and short walking boots',
      'Knee immobilizers and knee braces',
      'Ankle braces',
    ],
    whoFor: [
      'Patients recovering from a foot or ankle fracture, sprain or surgery',
    ],
    needs: [
      'A prescription or signed order naming the item and which side',
      'The patient\u2019s shoe size, or the measurements on the order',
      'A copy of the insurance card',
    ],
    coverage: 'Illinois Medicaid covers many ready-made boots and braces with a doctor\u2019s order, and some need prior approval, which we request. Private plans vary. We check the patient\u2019s plan and tell you about any cost before anything ships.',
    faqs: [
      { q: 'Do you make custom orthotics?', a: 'No. We supply ready-made boots and braces only.' },
    ],
  },
];

export function findCategory(slug: string): Category | undefined {
  return CATEGORIES.find(c => c.slug === slug);
}
