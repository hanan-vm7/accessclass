export default function Logo({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M20 4.5C14.4 10 11.8 15 11.8 20s2.6 10 8.2 15.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M20 4.5C25.6 10 28.2 15 28.2 20s-2.6 10-8.2 15.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M10.2 11.2C7.2 14.4 5.6 17.2 5.6 20s1.6 5.6 4.6 8.8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M29.8 11.2c3 3.2 4.6 6 4.6 8.8s-1.6 5.6-4.6 8.8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.5"
      />
      <circle cx="20" cy="20" r="2" fill="currentColor" />
    </svg>
  );
}