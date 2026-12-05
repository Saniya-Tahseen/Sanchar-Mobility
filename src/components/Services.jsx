import React, { useState } from 'react';

const SERVICES_DATA = {
  'ev-rentals': {
    id: 'ev-rentals',
    title: 'EV Rentals',
    shortDesc: 'Flexible electric mobility plans',
    badge: 'FLEXIBLE MOBILITY',
    iconType: 'scooter',
    description:
      'Rent electric two-wheelers for daily commute, delivery work, or business fleet needs. Bijliride supports riders and enterprises with maintained vehicles, flexible rental models, and service assistance.',
    howItWorks: [
      { step: 1, label: 'Browse Fleet' },
      { step: 2, label: 'Choose Plan' },
      { step: 3, label: 'Activate Ride' },
      { step: 4, label: 'Return Vehicle' },
    ],
    whatYouGet: [
      'Flexible Plans',
      'GPS Tracking',
      '24/7 Customer support',
      'Ticketing Service',
      'Charging network',

    ],
    image: '/assets/services/ecosystem/ev-rentals.png',
    alt: 'EV Rentals platform with electric scooter and mobile application',
    expandedDetails: {
      heading: 'Everything about EV Rentals',
      highlights: [
        {
          icon: 'clock',
          eyebrow: 'RENTAL FLEXIBILITY',
          title: 'Plans for every use case',
          description: 'Rental options for individuals, delivery riders, and business fleet requirements.',
        },
        {
          icon: 'shield',
          eyebrow: 'BUSINESS SUPPORT',
          title: 'Built for fleet operations',
          description: 'Supports logistics, delivery teams, and corporate mobility needs with scalable EV access',
        },
        {
          icon: 'sparkles',
          eyebrow: 'VEHICLE CONDITION',
          title: 'Maintained EV fleet',
          description: 'Vehicles are serviced and maintained to support daily usage and reduce operational disruption',
        },
      ],
      whereItFits: [
        {
          title: 'Daily Commute',
          description: 'For office travel, city errands, and everyday personal mobility.',
        },
        {
          title: 'Delivery Riders',
          description: 'For riders working across food delivery, grocery, hyperlocal, and last-mile platforms.',
        },
        {
          title: 'Business Fleets',
          description: 'For companies that need electric two-wheelers for delivery teams or workforce mobility.',
        },
      ],
      faqs: [
        {
          question: '1. Who can rent a vehicle ?',
          answer: 'Anyone with a valid driving license can rent and start riding with Bijliride.',
        },
        {
          question: '2. Can I change or stop my plan anytime ?',
          answer: 'Yes. You can upgrade, swap vehicle, or end your plan based on your needs.',
        },
        {
          question: '3. What happens if the battery runs out ?',
          answer: 'Use a nearby swap station, or request Battery Delivery directly from the app, Help is just a call away.',
        },
      ],
    },
  },
  'battery-swapping': {
    id: 'battery-swapping',
    title: 'Battery Swapping',
    shortDesc: 'Quick battery exchange support',
    badge: 'QUICK EXCHANGE',
    iconType: 'swapping',
    description:
      'Battery swapping support helps riders and fleets continue operations with less dependency on long charging breaks. Availability may vary by city, vehicle type, and active service zone.',
    howItWorks: [
      { step: 1, label: 'Locate Station' },
      { step: 2, label: 'Dock Vehicle' },
      { step: 3, label: 'Swap Battery' },
      { step: 4, label: 'Resume Ride' },
    ],
    whatYouGet: [
      'Reduced Downtime',
      'Battery Swap Support',
      'Fleet Continuity',
      'Ticketing feature',
      'Access Wide Network',
    ],
    image: '/assets/services/ecosystem/battery-swapping.png',
    alt: 'Battery swapping station with electric scooter battery exchange',
    expandedDetails: {
      heading: 'Everything about Battery Swapping',
      highlights: [
        {
          icon: 'clock',
          eyebrow: 'SWAP SUPPORT',
          title: 'Quick battery exchange',
          description: 'Swap support helps riders continue trips without waiting for a full charging cycle.',
        },
        {
          icon: 'shield',
          eyebrow: 'BATTERY READINESS',
          title: 'Service-ready batteries',
          description: 'Battery availability and charge level depend on station stock, usage demand, and operational conditions.',
        },
        {
          icon: 'sparkles',
          eyebrow: 'NETWORK ACCESS',
          title: 'Available in active zones',
          description: 'Swap access depends on city coverage, supported vehicles, and partner or service availability.',
        },
      ],
      whereItFits: [
        {
          title: 'Delivery Operations',
          description: 'For riders who need better vehicle availability during active delivery hours.',
        },
        {
          title: 'Daily commuters',
          description: "Top up on the way home with a swap that's faster than a fuel stop.",
        },
        {
          title: 'Fleet Usage',
          description: 'Hand over a fresh battery to the next shift without bringing the vehicle off-road.',
        },
      ],
      faqs: [
        {
          question: '1. What if the nearest station is busy?',
          answer: 'You can easily find another nearby swap station through the Bijliride app.',
        },
        {
          question: '2. Are battery swaps included in my plan ?',
          answer: 'Battery swap availability depends on the rental plan you have opted for. Please contact our support team.',
        },
        {
          question: '3. How long does a battery swap take?',
          answer: 'Most swaps are completed in less than a minute, so you can get back on the road quickly.',
        },
      ],
    },
  },
  'battery-delivery': {
    id: 'battery-delivery',
    title: 'Battery Delivery',
    shortDesc: 'On-demand battery support at your location',
    badge: 'ON-DEMAND SUPPORT',
    iconType: 'delivery',
    description:
      'On-road battery support for riders who are unable to reach a swap point or need battery assistance during active usage.',
    howItWorks: [
      { step: 1, label: 'Raise Ticket' },
      { step: 2, label: 'Team Assigned' },
      { step: 3, label: 'Battery Delivered' },
      { step: 4, label: 'Ride Continues' },
    ],
    whatYouGet: [
      'Reduced Downtime',
      'On-road Support',
      'Faster Resolution',
      'Ticketing feature',
      'Better Ride Continuity',
    ],
    image: '/assets/services/ecosystem/battery-delivery.png',
    alt: 'On-demand battery delivery support for riders on the road',
    expandedDetails: {
      heading: 'Everything about Battery Delivery',
      highlights: [
        {
          icon: 'clock',
          eyebrow: 'ARRIVAL TIME',
          title: 'Depends on location',
          description: 'Delivery time may vary based on distance, rider location, traffic, and support team availability.',
        },
        {
          icon: 'shield',
          eyebrow: 'SERVICE COVERAGE',
          title: 'Available in active zones',
          description: 'Support is provided as per city operations, service coverage, and operational availability.',
        },
        {
          icon: 'sparkles',
          eyebrow: 'BATTERY STATE',
          title: 'Charge level may vary',
          description: 'Usually fully charged, during rush hours, available batteries may range from 60%- 90%.',
        },
      ],
      whereItFits: [
        {
          title: 'Mid-shift rescue',
          description: 'Riders running low mid-route get a fresh battery without breaking earnings flow.',
        },
        {
          title: 'Unfamiliar area',
          description: 'Outside your usual route? Request a delivery instead of hunting for a swap station.',
        },
        {
          title: 'Long delivery hours',
          description: 'Helpful for high-usage riders who need battery support during extended delivery shifts',
        },
      ],
      faqs: [
        {
          question: '1. How can I request a battery delivery at my location ?',
          answer: 'You can raise a ticket from the customer app, and the support team will deliver a battery to your location.',
        },
        {
          question: '2. Is there any extra charge excluding the battery charge ?',
          answer: 'Yes. A delivery charge is applied separately, and it depends on the distance in kilometres.',
        },
        {
          question: '3. Is battery delivery available in all cities ?',
          answer: "No. Battery delivery depends on Bijliride's active service zones and operational availability.",
        },
      ],
    },
  },
  'vehicle-service': {
    id: 'vehicle-service',
    title: 'Vehicle Service',
    shortDesc: 'Maintenance and repair assistance',
    badge: 'MAINTENANCE',
    iconType: 'service',
    description:
      'Maintenance and repair support for Bijliride EVs to help riders reduce downtime and keep daily rides or delivery operations running smoothly.',
    howItWorks: [
      { step: 1, label: 'Raise Ticket' },
      { step: 2, label: 'Drop Vehicle' },
      { step: 3, label: 'Diagnostics Run' },
      { step: 4, label: 'Vehicle Ready' },
    ],
    whatYouGet: [
      'Certified Technicians',
      'OEM Parts',
      'Service History',
      'Vehicle Check-up',
      'Customer support',
    ],
    image: '/assets/services/ecosystem/vehicle-service.png',
    alt: 'Vehicle service maintenance station with diagnostic lift',
    expandedDetails: {
      heading: 'Everything about Vehicle Service',
      highlights: [
        {
          icon: 'clock',
          eyebrow: 'TRAINED TECHNICIANS',
          title: 'Skilled Professionals',
          description: 'For better performance and efficiency',
        },
        {
          icon: 'shield',
          eyebrow: 'SERVICE AVAILABILITY',
          title: 'Zone-based support',
          description: 'Service options may vary by city, issue type, vehicle condition, and operational availability.',
        },
        {
          icon: 'sparkles',
          eyebrow: 'TRANSPARENT COST',
          title: 'No Hidden Charges',
          description: 'Clear pricing shared before service begins',
        },
      ],
      whereItFits: [
        {
          title: 'Periodic check-up',
          description: 'For regular inspection and maintenance of active rental vehicles.',
        },
        {
          title: 'Component replacement',
          description: 'Tyres, brake pads, controllers — sourced and fitted by certified EV technicians.',
        },
        {
          title: 'Diagnostics',
          description: 'For partners who need vehicle upkeep without managing maintenance internally.',
        },
      ],
      faqs: [
        {
          question: '1. How can I request vehicle service ?',
          answer: 'You can raise a ticket from the customer app, and the support team will assist you.',
        },
        {
          question: '2. Are service charges free ?',
          answer: 'Charges depend on the plan, issue type, damage condition, parts required and service location.',
        },
        {
          question: '3. What issues are covered under vehicle service ?',
          answer: 'Vehicle service can include general maintenance, repairs, check-ups, and support for active rental vehicle issues.',
        },
      ],
    },
  },
  'on-road-assistance': {
    id: 'on-road-assistance',
    title: 'On-road Assistance',
    shortDesc: 'Help when issues happen on the road',
    badge: 'ROADSIDE ASSISTANCE',
    iconType: 'assistance',
    description:
      'Help when issues happen on the road. Round-the-clock emergency support, rapid roadside repair, and towing assistance for your electric scooter fleet.',
    howItWorks: [
      { step: 1, label: 'Raise Ticket' },
      { step: 2, label: 'Team Assigned' },
      { step: 3, label: 'On-site Fix' },
      { step: 4, label: 'Resume Ride' },
    ],
    whatYouGet: [
      '24/7 Availability',
      'Rapid Response',
      'On-spot Puncture & Mechanical',
      'Towing Support',
      'Rider Helpline',
    ],
    image: '/assets/services/ecosystem/on-road-assistance.png',
    alt: '24/7 on-road emergency breakdown assistance',
    expandedDetails: {
      eyebrow: 'EMERGENCY SUPPORT',
      heading: 'Everything about On-road Assistance',
      highlights: [
        {
          icon: 'clock',
          eyebrow: 'SUPPORT TYPE',
          title: 'Road Side Assistance',
          description: 'Roadside support for riders facing vehicle related issues during active usage.',
        },
        {
          icon: 'shield',
          eyebrow: 'SERVICE COVERAGE',
          title: 'Available in active zones',
          description: 'Support availability depends on city coverage, rider location, and operational conditions.',
        },
        {
          icon: 'sparkles',
          eyebrow: 'OUTCOME',
          title: '95% resolved',
          description: 'On-site fix without towing in most cases',
        },
      ],
      whereItFits: [
        {
          title: 'Vehicle Issue on Road',
          description: 'Tyre inflation, patch, or wheel swap delivered to your exact location.',
        },
        {
          title: 'Electrical faults',
          description: 'Controller resets, fuse checks, and harness diagnostics on the spot.',
        },
        {
          title: 'Delivery rider support',
          description: 'Useful for riders who need assistance while completing daily delivery work.',
        },
      ],
      faqs: [
        {
          question: '1. How can I request On-Road assistance ?',
          answer: 'You can raise a ticket from the customer app for On-Road Assistance and share your location with the support team.',
        },
        {
          question: '2. Is there any extra charge for on-road assistance ?',
          answer: 'Charges may depend on the plan, issue type, parts required, and service location.',
        },
        {
          question: '3. What issues are covered under on-road assistance ?',
          answer: 'It can include vehicle related issues, battery support, breakdown help, and other active ride support needs.',
        },
      ],
    },
  },
  'charging-stations': {
    id: 'charging-stations',
    title: 'Charging Stations',
    shortDesc: 'Access nearby EV charging support',
    badge: 'CHARGING NETWORK',
    iconType: 'charging',
    description:
      'Access nearby EV charging support. Easily find and access nearby EV charging stations across key city hubs with our simple, user-friendly mobile application.',
    howItWorks: [
      { step: 1, label: 'Locate Station' },
      { step: 2, label: 'Reserve Slot' },
      { step: 3, label: 'Plug & Charge' },
      { step: 4, label: 'Pay & Go' },
    ],
    whatYouGet: [
      'Fast Charging',
      'Real-time Availability',
      'Universal Charging Plugs',
      'App Integration',
      '100% Green Energy',
    ],
    image: '/assets/services/ecosystem/charging-stations.png',
    alt: 'EV smart charging stations network',
    expandedDetails: {
      heading: 'Everything about Charging Stations',
      highlights: [
        {
          icon: 'clock',
          eyebrow: 'CHARGING NETWORK',
          title: 'Explore stations',
          description: "Find nearby charging stations through Bijliride's app and partner networks.",
        },
        {
          icon: 'shield',
          eyebrow: 'LIVE AVAILABILITY',
          title: 'Real time slots',
          description: 'Check charger availability through the app before visiting the station.',
        },
        {
          icon: 'sparkles',
          eyebrow: 'CHARGING & PAYMENT',
          title: 'Usage-based pricing',
          description: 'Charging prices may vary by partner station, location, and units consumed.',
        },
      ],
      whereItFits: [
        {
          title: 'Daily charging',
          description: 'Charge at nearby stations during breaks or after shifts for routine top-ups.',
        },
        {
          title: 'On the go charging',
          description: 'Find available stations in-app while riding and navigate directly to them.',
        },
        {
          title: 'Long-distance trips',
          description: 'Plan stops along rapid corridors with predicted charge time at each waypoint.',
        },
      ],
      faqs: [
        {
          question: '1. How can I find a charging station ?',
          answer: 'You can use the Bijliride app to explore and find available charging stations across the city.',
        },
        {
          question: '2. Is the charging network available in all cities ?',
          answer: 'Yes. Through partnerships with Bolt and Decharge, Bijliride users can access a wide network of charging stations across India.',
        },
        {
          question: '3. Are charging prices the same everywhere ?',
          answer: 'Charging prices may vary based on the partner station location and the units consumed while charging the vehicle.',
        },
      ],
    },
  },
};

export default function Services({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('ev-rentals');
  const [showExpandedDetails, setShowExpandedDetails] = useState(false);

  const handleSelectService = (id) => {
    setActiveTab(id);
    setShowExpandedDetails(false);
    setTimeout(() => {
      const el = document.getElementById('service-detail-panel');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 40);
  };

  const handleTalkToTeam = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else if (onNavigate) {
      onNavigate('home', 'contact');
    }
  };

  const handleViewDetails = () => {
    setShowExpandedDetails(true);
    setTimeout(() => {
      const el = document.getElementById('service-expanded-details');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 40);
  };

  const handleHideDetails = () => {
    setShowExpandedDetails(false);
    setTimeout(() => {
      const el = document.getElementById('service-detail-panel');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 40);
  };

  const renderHighlightIcon = (iconType) => {
    switch (iconType) {
      case 'clock':
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <polyline points="12 7 12 12 15 14" />
          </svg>
        );
      case 'shield':
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        );
      case 'sparkles':
      default:
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
            <path d="M20 3v4" />
            <path d="M22 5h-4" />
            <path d="M4 17v2" />
            <path d="M5 18H3" />
          </svg>
        );
    }
  };

  const currentService = SERVICES_DATA[activeTab] || SERVICES_DATA['ev-rentals'];

  const renderIcon = (type) => {
    switch (type) {
      case 'scooter':
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="18.5" cy="17.5" r="3.5" />
            <circle cx="5.5" cy="17.5" r="3.5" />
            <circle cx="15" cy="5" r="1" />
            <path d="M12 17.5V14l-3-3 4-3 2 3h2" />
          </svg>
        );
      case 'swapping':
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="7" width="7" height="12" rx="1.5" />
            <path d="M4.5 4.5h2V7h-2z" />
            <rect x="15" y="7" width="7" height="12" rx="1.5" />
            <path d="M17.5 4.5h2V7h-2z" />
            <path d="M10 11h4m-1.5-2 2 2-2 2" />
            <path d="M14 15H10m1.5 2-2-2 2-2" />
          </svg>
        );
      case 'delivery':
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="6" cy="18" r="2.5" />
            <circle cx="18" cy="18" r="2.5" />
            <path d="M6 18h2.5l3.5-7h5" />
            <path d="M17 11l1.5-5.5h-1.5" />
            <rect x="5.5" y="5.5" width="6.5" height="6.5" rx="1.5" />
            <path d="M8 9h1.5" />
            <path d="M8.7 5.5v-2" />
          </svg>
        );
      case 'service':
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
          </svg>
        );
      case 'assistance':
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        );
      case 'charging':
      default:
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 21h12" />
            <path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16" />
            <rect x="7" y="6" width="4" height="4.5" rx="0.5" />
            <path d="m9 7.5-1 1.5h2l-1 1.5" />
            <path d="M15 10.5h1.5a1.5 1.5 0 0 1 1.5 1.5v3a2 2 0 0 0 2 2 2 2 0 0 0 2-2V9a1.5 1.5 0 0 0-3 0v1.5" />
          </svg>
        );
    }
  };

  const renderSmallBadgeIcon = (type) => {
    switch (type) {
      case 'scooter':
        return (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="18.5" cy="17.5" r="3" />
            <circle cx="5.5" cy="17.5" r="3" />
            <path d="M12 17.5V14l-3-3 4-3 2 3h2" />
          </svg>
        );
      case 'swapping':
        return (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="7" width="6" height="11" rx="1" />
            <rect x="15" y="7" width="6" height="11" rx="1" />
            <path d="M10 12h4" />
          </svg>
        );
      case 'delivery':
        return (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="6" cy="18" r="2" />
            <circle cx="18" cy="18" r="2" />
            <path d="M6 18h2l3-6h5" />
          </svg>
        );
      case 'service':
        return (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
          </svg>
        );
      case 'assistance':
        return (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        );
      case 'charging':
      default:
        return (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 21h12" />
            <path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16" />
            <rect x="7" y="6" width="4" height="4.5" rx="0.5" />
            <path d="m9 7.5-1 1.5h2l-1 1.5" />
            <path d="M15 10.5h1.5a1.5 1.5 0 0 1 1.5 1.5v3a2 2 0 0 0 2 2 2 2 0 0 0 2-2V9a1.5 1.5 0 0 0-3 0v1.5" />
          </svg>
        );
    }
  };

  return (
    <section id="services" className="services-ecosystem-section" data-testid="services-ecosystem">
      <div className="services-ecosystem-container">
        {/* Header */}
        <div className="services-ecosystem-header">
          <h2 className="services-ecosystem-title">
            A Fullstack Ecosystem For <span className="services-highlight-cyan">Electric</span>{' '}
            <span className="services-highlight-green">Mobility</span>
          </h2>
          <p className="services-ecosystem-subtitle">
            Integrated EV solutions for riders, businesses, and delivery partners. Built around rentals, support, charging,
            maintenance and reliable fleet operations.
          </p>
        </div>

        {/* 6 Interactive Service Buttons Grid (3x2) - As shown in Pic 1 */}
        <div className="services-buttons-grid" data-testid="services-buttons-grid">
          {Object.values(SERVICES_DATA).map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`service-ecosystem-btn ${isActive ? 'is-active' : ''}`}
                data-testid={`service-btn-${item.id}`}
                onClick={() => handleSelectService(item.id)}
                aria-pressed={isActive}
              >
                <div className="service-btn-top-row">
                  <div className={`service-btn-icon-box ${isActive ? 'icon-box-active' : ''}`}>
                    {renderIcon(item.iconType)}
                  </div>
                  <div className={`service-btn-arrow-circle ${isActive ? 'is-active' : ''}`} aria-label={isActive ? 'Selected' : 'Select Service'}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="7" x2="17" y2="17" />
                      <polyline points="17 7 17 17 7 17" />
                    </svg>
                  </div>
                </div>
                <div className="service-btn-text-content">
                  <h3 className="service-btn-title">{item.title}</h3>
                  <p className="service-btn-subtitle">{item.shortDesc}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Down of this 6 buttons: Dynamic Service Detail Panel (Pics 2, 3, 4, 5) */}
        <div id="service-detail-panel" className="service-detail-container" data-testid="service-detail-panel">
          <div className="service-detail-card">
            {/* Left Content Column */}
            <div className="service-detail-left-content">
              <div className="service-detail-badge-pill">
                <span className="detail-badge-icon">{renderSmallBadgeIcon(currentService.iconType)}</span>
                <span className="detail-badge-text">{currentService.badge}</span>
              </div>

              <h3 className="service-detail-main-title">{currentService.title}</h3>
              <p className="service-detail-main-desc">{currentService.description}</p>

              {/* How It Works */}
              <div className="service-detail-block">
                <span className="detail-block-title">HOW IT WORKS</span>
                <div className="detail-steps-flow">
                  {currentService.howItWorks.map((stepItem, idx) => (
                    <div key={idx} className="detail-step-node">
                      <div className="detail-step-bubble">{stepItem.step}</div>
                      <span className="detail-step-caption">{stepItem.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* What You Get */}
              <div className="service-detail-block">
                <span className="detail-block-title">WHAT YOU GET</span>
                <div className="detail-pills-cluster">
                  {currentService.whatYouGet.map((pill, idx) => (
                    <div key={idx} className="detail-pill-tag">
                      <span className="detail-pill-bullet">•</span>
                      <span>{pill}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="service-detail-cta-row">
                <button
                  type="button"
                  className="btn-detail-view-green"
                  onClick={handleViewDetails}
                  data-testid="btn-view-details"
                >
                  <span>View details below</span>
                  <span className="detail-arrow-down">↓</span>
                </button>
                <button
                  type="button"
                  className="btn-detail-talk-outline"
                  onClick={handleTalkToTeam}
                  data-testid="btn-detail-talk"
                >
                  <span>Talk to our team</span>
                </button>
              </div>
            </div>

            {/* Right Illustration Column */}
            <div className="service-detail-right-visual">
              <div className="service-illustration-frame">
                <img
                  src={currentService.image}
                  alt={currentService.alt}
                  className="service-illustration-asset"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Expanded Details Card (Shown only on "View details below" click) */}
        {showExpandedDetails && currentService.expandedDetails && (
          <div
            id="service-expanded-details"
            className="service-expanded-container"
            data-testid="service-expanded-details"
          >
            <div className="service-expanded-card">
              {/* Top Header */}
              <div className="service-expanded-header">
                <div className="service-expanded-title-group">
                  <div className="service-expanded-icon-badge">
                    {renderSmallBadgeIcon(currentService.iconType)}
                  </div>
                  <div>
                    <div className="service-expanded-eyebrow">
                      {currentService.expandedDetails.eyebrow || currentService.badge}
                    </div>
                    <h3 className="service-expanded-title">{currentService.expandedDetails.heading}</h3>
                  </div>
                </div>
                <button
                  type="button"
                  className="service-expanded-hide-btn"
                  onClick={handleHideDetails}
                  data-testid="btn-hide-details"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                  <span>Hide details</span>
                </button>
              </div>

              {/* 3 Feature Highlight Cards */}
              <div className="service-expanded-highlights-grid">
                {currentService.expandedDetails.highlights.map((card, idx) => (
                  <div key={idx} className="service-expanded-highlight-card">
                    <div className="expanded-highlight-icon">
                      {renderHighlightIcon(card.icon)}
                    </div>
                    <div className="expanded-highlight-eyebrow">{card.eyebrow}</div>
                    <h4 className="expanded-highlight-title">{card.title}</h4>
                    <p className="expanded-highlight-desc">{card.description}</p>
                  </div>
                ))}
              </div>

              {/* Where It Fits */}
              <div className="service-expanded-section">
                <div className="service-expanded-section-label">WHERE IT FITS</div>
                <div className="service-expanded-fits-grid">
                  {currentService.expandedDetails.whereItFits.map((fit, idx) => (
                    <div key={idx} className="service-expanded-fit-card">
                      <div className="expanded-fit-title-row">
                        <span className="expanded-fit-dot" aria-hidden="true"></span>
                        <h4 className="expanded-fit-title">{fit.title}</h4>
                      </div>
                      <p className="expanded-fit-desc">{fit.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Common Questions */}
              <div className="service-expanded-section">
                <div className="service-expanded-section-label">COMMON QUESTIONS</div>
                <div className="service-expanded-faq-list">
                  {currentService.expandedDetails.faqs.map((faq, idx) => (
                    <div key={idx} className="service-expanded-faq-card">
                      <h4 className="expanded-faq-question">{faq.question}</h4>
                      <p className="expanded-faq-answer">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
