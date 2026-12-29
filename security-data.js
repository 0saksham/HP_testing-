/* ==========================================================================
   Centralized Security & Long-Term Support Plans Configuration
   Single source of truth for comparison table, discount banner,
   detailed plan cards, and order summary / inquiry modal.
   All monetary values are stored in integer cents (USD).
   ========================================================================== */

(function (global) {
  'use strict';

  const SECURITY_PLANS = Object.freeze([
    Object.freeze({
      id: 'basic',
      name: 'Basic Plan',
      currency: 'USD',
      durationYears: 5,
      deviceLimit: 5,
      unlimitedDevices: false,
      coverageShort: '5 years / up to 5 devices',
      durationLabel: '5 Years of Support',
      devicesLabel: 'Up to 5 devices',
      originalPriceCents: 124999,
      discountPercentage: 20,
      savingsCents: 25000,
      finalPriceCents: 99999,
      iconType: 'shield-check',
      emphasized: false,
      buttonLabel: 'Choose Basic Plan',
      features: Object.freeze([
        'Full system diagnostics and optimization',
        'Printer support and troubleshooting anytime',
        'Support for multiple devices, including computers, printers, scanners, etc.',
        'Advanced security monitoring',
        'Malware and virus protection',
        'Remote technical support for lifetime',
        'System update and driver management',
        'Priority technician access',
      ]),
    }),
    Object.freeze({
      id: 'standard',
      name: 'Standard Plan',
      currency: 'USD',
      durationYears: 10,
      deviceLimit: 10,
      unlimitedDevices: false,
      coverageShort: '10 years / up to 10 devices',
      durationLabel: '10 Years of Support',
      devicesLabel: 'Up to 10 devices',
      originalPriceCents: 199999,
      discountPercentage: 25,
      savingsCents: 50000,
      finalPriceCents: 149999,
      iconType: 'shield-devices',
      emphasized: true,
      buttonLabel: 'Choose Standard Plan',
      features: Object.freeze([
        'Virus removal',
        'Error troubleshooting',
        '“How-to” assistance',
        'Software installation and configuration',
        'Connectivity assistance',
        'Block unwanted third-party tracking',
        'Phishing and identity theft protection',
      ]),
    }),
    Object.freeze({
      id: 'advance',
      name: 'Advance Plan',
      currency: 'USD',
      durationYears: 15,
      deviceLimit: null,
      unlimitedDevices: true,
      coverageShort: '15 years / unlimited devices',
      durationLabel: '15 Years of Support',
      devicesLabel: 'Unlimited devices',
      originalPriceCents: 399999,
      discountPercentage: 25,
      savingsCents: 100000,
      finalPriceCents: 299999,
      iconType: 'shield-layers',
      emphasized: false,
      buttonLabel: 'Choose Advance Plan',
      features: Object.freeze([
        'Printers help or computer-related support',
        'Virus removal',
        'Error troubleshooting',
        '“How-to” assistance',
        'Software installation and configuration',
        'Connectivity assistance',
        'Block unwanted third-party tracking',
        'Phishing and identity theft protection',
        'Software application usage assistance',
        'Software configuration and installation assistance',
        'Printer migration assistance',
        'Printer connectivity assistance',
        'Printer security assistance',
      ]),
    }),
  ]);

  const SECURITY_FAQS = Object.freeze([
    {
      id: 'faq-discount',
      question: 'How are long-term discounts applied?',
      answer: 'Long-term discounts are automatically included in the displayed prices. No coupon code is required.',
    },
    {
      id: 'faq-devices',
      question: 'How many devices are covered under each plan?',
      answer: 'Basic Plan covers up to 5 devices. Standard Plan covers up to 10 devices. Advance Plan covers unlimited devices.',
    },
    {
      id: 'faq-duration',
      question: 'How long does each support plan last?',
      answer: 'Basic Plan provides 5 years of support. Standard Plan provides 10 years of support. Advance Plan provides 15 years of support.',
    },
    {
      id: 'faq-final-price',
      question: 'What is the final checkout price?',
      answer: 'The final checkout prices are $999.99 for the Basic Plan, $1,499.99 for the Standard Plan, and $2,999.99 for the Advance Plan.',
    },
    {
      id: 'faq-coupon',
      question: 'Do I need a coupon code?',
      answer: 'No. All displayed long-term discounts are applied automatically.',
    },
    {
      id: 'faq-printer-security',
      question: 'Which plan includes printer security assistance?',
      answer: 'The Advance Plan includes printer security assistance, printer connectivity assistance, and printer migration assistance.',
    },
    {
      id: 'faq-help',
      question: 'How can I get help choosing a plan?',
      answer: 'Visit our Support page to contact the support team for assistance with selecting a plan.',
    },
  ]);

  function formatUsdFromCents(cents) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(cents / 100);
  }

  function getPlanById(planId) {
    return SECURITY_PLANS.find((plan) => plan.id === planId) || null;
  }

  global.HP_SECURITY_DATA = Object.freeze({
    plans: SECURITY_PLANS,
    faqs: SECURITY_FAQS,
    formatUsdFromCents,
    getPlanById,
  });
})(window);
