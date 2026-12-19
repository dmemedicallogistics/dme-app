import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import ForProviders from './ForProviders.tsx';
import ForPatients from './ForPatients.tsx';
import PrivacyPolicy from './PrivacyPolicy.tsx';
import Products from './Products.tsx';
import ProductCategory from './ProductCategory.tsx';
import IllinoisMedicaid from './IllinoisMedicaid.tsx';
import { CATEGORIES, findCategory } from './lib/categories';

import Login from './Login.tsx';
import Signup from './Signup.tsx';
import Portal from './Portal.tsx';
import PendingApproval from './PendingApproval.tsx';
import Admin from './Admin.tsx';
import AccountSettings from './AccountSettings.tsx';
import ForgotPassword from './ForgotPassword.tsx';
import ResetPassword from './ResetPassword.tsx';

import './index.css';

const path = window.location.pathname.replace(/\/+$/, '') || '/';

// Per-route SEO titles & descriptions
const SEO: Record<string, { title: string; description: string }> = {
  '/providers': {
    title: 'For Healthcare Providers | DME Referrals in Chicagoland – DME Medical Logistics',
    description: 'Refer DME patients in under 3 minutes. We verify insurance, handle prior authorization, and deliver bath safety, incontinence, ostomy, catheter, and mobility supplies within 48 hours. Fax or phone referrals.',
  },
  '/patients': {
    title: 'For Patients & Caregivers | Home Medical Supplies – DME Medical Logistics',
    description: 'Bath safety, incontinence, ostomy, catheter, and mobility supplies delivered to your home in Chicagoland. One phone call — we work with your doctor and insurance. Call (630) 885-0414.',
  },
  '/products': {
    title: 'Home Medical Supplies in Chicagoland | Products – DME Medical Logistics',
    description: 'Bath safety, incontinence, ostomy, catheter and mobility supplies, breast pumps, and walking boots and braces, delivered to the home across Chicagoland.',
  },
  '/illinois-medicaid': {
    title: 'Illinois Medicaid Medical Supplies in Chicagoland – DME Medical Logistics',
    description: 'Licensed Illinois HME supplier enrolled with Illinois Medicaid. We verify eligibility, request prior approval when needed, and deliver medical supplies to the home across Chicagoland.',
  },
  ...Object.fromEntries(CATEGORIES.map(c => [`/products/${c.slug}`, { title: c.seoTitle, description: c.seoDescription }])),
  '/privacy': {
    title: 'Privacy Policy & Terms of Use | DME Medical Logistics',
    description: 'How DME Medical Logistics collects, uses, and protects patient and referral information, in accordance with HIPAA Privacy and Security Rules.',
  },
};
const seo = SEO[path];
if (seo) {
  document.title = seo.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', seo.description);
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://www.dmemedicallogistics.com${path}`);
}

const categorySlug = path.startsWith('/products/') ? path.slice('/products/'.length) : '';
const category = categorySlug ? findCategory(categorySlug) : undefined;

let component;
if (category) {
  component = <ProductCategory category={category} />;
} else if (path === '/products') {
  component = <Products />;
} else if (path === '/illinois-medicaid') {
  component = <IllinoisMedicaid />;
} else if (path === '/providers') {
  component = <ForProviders />;
} else if (path === '/patients') {
  component = <ForPatients />;
} else if (path === '/privacy') {
  component = <PrivacyPolicy />;
} else if (path === '/portal/account') {
  component = <AccountSettings />;
} else if (path === '/dashboard') {
  window.location.replace('/admin');
  component = <Admin />;
} else if (path === '/login') {
  component = <Login />;
} else if (path === '/signup') {
  component = <Signup />;
} else if (path === '/forgot-password') {
  component = <ForgotPassword />;
} else if (path === '/reset-password') {
  component = <ResetPassword />;
} else if (path === '/portal') {
  component = <Portal />;
} else if (path === '/pending-approval') {
  component = <PendingApproval />;
} else if (path === '/admin') {
  component = <Admin />;
} else {
  component = <App />;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {component}
  </StrictMode>
);
