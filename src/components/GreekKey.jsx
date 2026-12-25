import { useId } from "react";

// The gold Greek-key band from the business's own napkin rings.
export default function GreekKey({ className = "" }) {
  const id = useId();
  return (
    <svg className={`greek-key ${className}`} aria-hidden="true" width="100%" height="28">
      <defs>
        <pattern id={id} width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M0 23H23V5H7V17H15V11" fill="none" stroke="currentColor" strokeWidth="2.6" />
          <path d="M23 23H28" stroke="currentColor" strokeWidth="2.6" />
        </pattern>
      </defs>
      <rect width="100%" height="28" fill={`url(#${id})`} />
    </svg>
  );
}
