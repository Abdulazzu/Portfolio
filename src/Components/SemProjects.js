const css = `
.sp { max-width: 1000px; margin: 0 auto; padding: 64px 20px; color: inherit; }
.sp h2 { font-size: 2rem; margin: 0 0 8px; color: inherit; }
.sp h3 { font-size: 1.2rem; margin: 40px 0 14px; color: inherit; }
.sp p { line-height: 1.6; margin: 0; opacity: .85; }
.sp-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; }
.sp-card { border: 1px solid rgba(128,128,128,.35); border-radius: 14px; padding: 18px; }
.sp-card strong { display: block; margin-bottom: 6px; }
.sp-chips { display: flex; flex-wrap: wrap; gap: 8px; padding: 0; margin: 0; list-style: none; }
.sp-chips li { border: 1px solid rgba(128,128,128,.35); border-radius: 20px; padding: 6px 14px; font-size: .9rem; }
.sp ul.sp-list { line-height: 1.9; margin: 0; padding-left: 20px; }
.sp-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 40px; }
.sp-actions a { padding: 12px 22px; border-radius: 30px; border: 1px solid currentColor; color: inherit; text-decoration: none; font-weight: 600; }
`;

export default function SemProjects({ data }) {
    if (!data) return null;

    return (
        <section id="freelance" className="sp">
            <style>{css}</style>
            <h2>{data.title}</h2>
            <p>{data.description}</p>
            <p>For {data.audience.join(", ")} students. {data.tagline}</p>

            <h3>What I help with</h3>
            <div className="sp-grid">
                {data.services.map(({ title, detail }) => (
                    <div className="sp-card" key={title}>
                        <strong>{title}</strong>
                        {detail}
                    </div>
                ))}
            </div>

            <h3>Technologies</h3>
            <ul className="sp-chips">
                {data.technologies.map((t) => <li key={t}>{t}</li>)}
            </ul>

            <div className="sp-grid">
                <div>
                    <h3>Support you get</h3>
                    <ul className="sp-list">{data.support.map((s) => <li key={s}>{s}</li>)}</ul>
                </div>
                <div>
                    <h3>Project ideas</h3>
                    <ul className="sp-list">{data.projectIdeas.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
            </div>

            <div className="sp-actions">
                <a href={`https://wa.me/${data.contact.whatsapp}`} target="_blank" rel="noopener noreferrer">
                    WhatsApp {data.contact.phone}
                </a>
                <a href={`mailto:${data.contact.email}`}>{data.contact.email}</a>
            </div>
        </section>
    );
}
