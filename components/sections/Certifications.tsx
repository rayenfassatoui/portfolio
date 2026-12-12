import { DATA } from "@/data/resume"

export function Certifications() {
  return DATA.certifications.map(({ title, issuer }) => (
    <div className="credential" key={title}>
      <h3>{issuer}</h3>
      <p>{title}</p>
    </div>
  ))
}
