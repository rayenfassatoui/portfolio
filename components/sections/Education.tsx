import { DATA } from "@/data/resume"

export function Education() {
  return DATA.education.map(({ school, degree, start, end }) => (
    <div className="credential" key={degree}>
      <h3>{school}</h3>
      <div>
        <p>{degree}</p>
        <p className="dates">
          {start} — {end}
        </p>
      </div>
    </div>
  ))
}
