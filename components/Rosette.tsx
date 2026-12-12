export function Rosette() {
  return (
    <svg
      className="rosette"
      aria-hidden="true"
      viewBox="-30 -30 60 60"
      fill="currentColor"
    >
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 45})`}
          d="M0-29C-1-25-13-18 0-6 13-18 1-25 0-29ZM0-22 2-16 0-10-2-16Z"
          fillRule="evenodd"
        />
      ))}
      <circle r="4" />
    </svg>
  )
}
