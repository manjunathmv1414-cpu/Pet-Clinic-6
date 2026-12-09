import React from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  DoctorsPage,
  DoctorProfilePage,
  ServicesPage,
  ServiceDetailPage,
  DiagnosticsPage,
  SurgeryTreatmentPage,
  PreventiveHealthcarePage,
} from './pages/ClinicalPages';
import {
  FacilitiesPage,
  BlogPage,
  BlogArticlePage,
  FaqsPage,
  BookAppointmentPage,
  ContactPage,
  PrivacyPolicyPage,
  TermsPage,
  NotFoundPage,
} from './pages/ClinicUtilityPages';

function PageView() {
  const { path } = useRouter();

  if (path === '/' || path === '') {
    return <HomePage />;
  }
  if (path === '/about') {
    return <AboutPage />;
  }
  if (path === '/doctors') {
    return <DoctorsPage />;
  }
  if (path.startsWith('/doctors/')) {
    const slug = path.replace('/doctors/', '');
    return <DoctorProfilePage slug={slug} />;
  }
  if (path === '/services') {
    return <ServicesPage />;
  }
  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '');
    return <ServiceDetailPage slug={slug} />;
  }
  if (path === '/diagnostics') {
    return <DiagnosticsPage />;
  }
  if (path === '/surgery-and-treatment') {
    return <SurgeryTreatmentPage />;
  }
  if (path === '/preventive-healthcare') {
    return <PreventiveHealthcarePage />;
  }
  if (path === '/facilities') {
    return <FacilitiesPage />;
  }
  if (path === '/blog') {
    return <BlogPage />;
  }
  if (path.startsWith('/blog/')) {
    const slug = path.replace('/blog/', '');
    return <BlogArticlePage slug={slug} />;
  }
  if (path === '/faqs') {
    return <FaqsPage />;
  }
  if (path === '/book-appointment') {
    return <BookAppointmentPage />;
  }
  if (path === '/contact') {
    return <ContactPage />;
  }
  if (path === '/privacy-policy') {
    return <PrivacyPolicyPage />;
  }
  if (path === '/terms-and-conditions') {
    return <TermsPage />;
  }

  return <NotFoundPage />;
}

export default function App() {
  return (
    <RouterProvider>
      <Layout>
        <PageView />
      </Layout>
    </RouterProvider>
  );
}
