const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const HeartIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 20s-7-4.5-9-9.2C1.8 7.5 3.8 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.2 0 5.2 3 4 6.3-2 4.7-9 9.2-9 9.2z" />
  </svg>
);

export const EyeIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z" />
    <circle cx="12" cy="12" r="3.2" />
  </svg>
);

export const StarIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M12 2l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 18l-6.4 3.6L7 14.5 1.7 9.5l7.2-.9z" />
  </svg>
);

export const MinusIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M5 12h14" />
  </svg>
);

export const PlusIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const TruckIcon = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M2 6h11v10H2zM13 9h4.5l3.5 3.5V16h-8" />
    <circle cx="7" cy="17.5" r="1.8" />
    <circle cx="17" cy="17.5" r="1.8" />
  </svg>
);

export const ReturnIcon = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M20 11a8 8 0 0 0-14-4.5L4 9M4 13a8 8 0 0 0 14 4.5L20 15" />
    <path d="M4 4v5h5M20 20v-5h-5" />
  </svg>
);

export const StoreIcon = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M3 9l1.5-5h15L21 9M3 9v2a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0V9M3 9h18M5 13v7h14v-7M10 20v-4h4v4" />
  </svg>
);

export const DollarIcon = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="12" cy="12" r="9" />
    <path d="M14.8 9.3C14.3 8.4 13.3 8 12 8c-1.5 0-2.6.7-2.6 1.9 0 2.7 5.2 1.3 5.2 4.1 0 1.2-1.1 2-2.6 2-1.4 0-2.5-.5-3-1.5M12 6v2M12 16v2" />
  </svg>
);

export const GiftBagIcon = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M5 7h14l-1 14H6zM9 7V6a3 3 0 0 1 6 0v1M10 11h4v5h-4z" />
  </svg>
);

export const MoneyBagIcon = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M9 3h6l-1.5 3h-3zM10.5 6C6 8 4 12 4 15.5 4 19 7 21 12 21s8-2 8-5.5C20 12 18 8 13.5 6" />
    <path d="M13.5 13.2c-.3-.7-1-1-1.8-1-1 0-1.7.5-1.7 1.3 0 1.8 3.5.9 3.5 2.7 0 .8-.7 1.3-1.7 1.3-.9 0-1.6-.3-1.9-1M12 11v1M12 17v1" />
  </svg>
);

export const TwitterIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M22 5.8c-.7.3-1.5.6-2.3.7.8-.5 1.5-1.300 1.800-2.200-.8.5-1.700.800-2.600 1a4.100 4.100 0 0 0-7 3.700A11.600 11.600 0 0 1 3.500 4.700a4.100 4.100 0 0 0 1.300 5.500c-.7 0-1.300-.2-1.800-.5 0 2 1.400 3.700 3.300 4.100-.6.200-1.200.2-1.800.1.500 1.600 2 2.800 3.800 2.800A8.300 8.300 0 0 1 2 18.400 11.600 11.600 0 0 0 8.300 20.200c7.500 0 11.700-6.300 11.700-11.700v-.5c.8-.6 1.500-1.300 2-2.200z" />
  </svg>
);

export const InstagramIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
  </svg>
);

export const LinkedinIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M5 10v9M5 5.5v.1M10 19v-9M10 14c0-2.500 1.500-4 3.500-4S17 11.500 17 14v5" />
  </svg>
);

export const CheckIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth={2.5}>
    <path d="M4 12.500l5 5L20 6.500" />
  </svg>
);

export const PhoneIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </svg>
);

export const MailIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);
