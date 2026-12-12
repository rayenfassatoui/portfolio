import { ArrowUp, ArrowUpRight } from "lucide-react"
import { DATA } from "@/data/resume"

export function Footer() {
  return (
    <footer id="contact">
      <div className="section-wrap">
        <div className="correspondence">
          <div>
            <h2 className="display-title">
              Let’s <em>talk.</em>
            </h2>
            <a
              className="text-link email"
              href={`mailto:${DATA.contact.email}`}
            >
              {DATA.contact.email} <ArrowUpRight />
            </a>
          </div>
          <div
            className="machmoum"
            role="img"
            aria-label="A machmoum, a traditional Tunisian bouquet of jasmine buds"
          />
        </div>
        <div className="colophon">
          <span>
            © {new Date().getFullYear()} {DATA.name}
          </span>
          <div className="flex gap-6">
            {Object.values(DATA.contact.social).map(({ name, url }) => (
              <a key={name} href={url} target="_blank" rel="noreferrer">
                {name} <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
          <a href="#top">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
