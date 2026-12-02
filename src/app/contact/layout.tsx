import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Discuss Your Requirement | Contact Orizon Consulting Group',
  description:
    'Submit your organizational objectives or business challenges for confidential partner review. Orizon Consulting Group, Kathmandu, Nepal.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
