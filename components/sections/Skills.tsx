import { DATA } from "@/data/resume"

export function Skills() {
  return Object.entries(DATA.skills).map(([category, skills]) => (
    <div className="credential" key={category}>
      <h3>{category}</h3>
      <p>{skills.join(" · ")}</p>
    </div>
  ))
}
