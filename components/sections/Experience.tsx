import { Plus } from "lucide-react"
import { DATA } from "@/data/resume"

export function Experience() {
  return DATA.work.map((role) => (
    <details key={role.company} name="roles" className="position">
      <summary>
        <span className="dates">
          {role.start} — {role.end}
        </span>
        <h3>{role.company}</h3>
        <span className="job-title">{role.title}</span>
        <Plus size={22} strokeWidth={1.5} aria-hidden="true" />
      </summary>
      <div className="role-details">
        <p>{[role.location, ...role.badges].join(" · ")}</p>
        <p>{role.description}</p>
      </div>
    </details>
  ))
}
