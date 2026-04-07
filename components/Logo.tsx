export default function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Streicher Digital"
    >
      {/* Outer diamond frame */}
      <path
        d="M18 2L34 18L18 34L2 18L18 2Z"
        stroke="#C9A84C"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Inner accent line */}
      <path
        d="M18 6L30 18L18 30L6 18L18 6Z"
        stroke="#C9A84C"
        strokeWidth="0.5"
        strokeOpacity="0.4"
        fill="none"
      />
      {/* S letterform — geometric */}
      <path
        d="M22 13.5C22 12.12 20.88 11 19.5 11H15.5C14.12 11 13 12.12 13 13.5C13 14.88 14.12 16 15.5 16H20.5C21.88 16 23 17.12 23 18.5C23 19.88 21.88 21 20.5 21H16C14.9 21 14 20.1 14 19"
        stroke="#C9A84C"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
