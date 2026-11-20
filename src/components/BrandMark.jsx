// Brand marks for store links. Apple takes the surrounding text colour;
// Chrome is drawn in its own colours since a one-colour Chrome reads as nothing.
const MARKS = {
  apple: (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.05 12.04c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.83-.81-3.01-.79-1.55.02-2.98.9-3.78 2.29-1.61 2.8-.41 6.94 1.16 9.21.77 1.11 1.69 2.36 2.89 2.31 1.16-.05 1.6-.75 3-.75s1.79.75 3.01.72c1.24-.02 2.03-1.13 2.79-2.25.88-1.29 1.24-2.54 1.26-2.6-.03-.01-2.42-.93-2.44-3.69M14.77 5.2c.64-.77 1.07-1.85.95-2.92-.92.04-2.03.61-2.69 1.38-.59.68-1.11 1.77-.97 2.82 1.03.08 2.08-.52 2.71-1.28" />
    </svg>
  ),
  github: (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.1c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.05.78 2.12v3.14c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  ),
  chrome: (
    <svg width="100%" height="100%" viewBox="0 0 48 48" aria-hidden="true">
      <g stroke="#fff" strokeWidth="1.6">
        <path fill="#EA4335" d="M24 24 34 6.68A20 20 0 0 0 4 24Z" />
        <path fill="#FBBC04" d="M24 24 4 24A20 20 0 0 0 34 41.32Z" />
        <path fill="#34A853" d="M24 24 34 41.32A20 20 0 0 0 34 6.68Z" />
      </g>
      <circle cx="24" cy="24" r="9.4" fill="#fff" />
      <circle cx="24" cy="24" r="7.6" fill="#4285F4" />
    </svg>
  ),
};

export default function BrandMark({ name, size = 16 }) {
  const mark = MARKS[name];
  if (!mark) return null;
  return <span style={{ display: "inline-flex", width: size, height: size }}>{mark}</span>;
}
