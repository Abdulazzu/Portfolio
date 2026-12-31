const css = `
#freelance.sp {
  padding: 72px max(20px, calc((100% - 1000px) / 2));
  background: #242424;
  border-top: 4px solid #f06000;
  border-bottom: 4px solid #f06000;
  color: #e8e8e8;
}
#freelance h2 { color: #fff; font-size: 34px; line-height: 1.3; margin: 0 0 16px; }
#freelance h3 { color: #ff8a3d; font-size: 22px; margin: 44px 0 18px; }
#freelance p { color: #e8e8e8; font-size: 18px; line-height: 1.7; margin: 0; }
#freelance .sp-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
#freelance .sp-card { background: #303030; border: 1px solid #4a4a4a; border-radius: 14px; padding: 22px; color: #e0e0e0; font-size: 16px; line-height: 1.6; }
#freelance .sp-card strong { display: block; color: #fff; font-size: 19px; margin-bottom: 8px; }
#freelance .sp-chips { display: flex; flex-wrap: wrap; gap: 10px; padding: 0; margin: 0; list-style: none; }
#freelance .sp-chips li { background: #303030; border: 1px solid #6a6a6a; border-radius: 24px; padding: 9px 18px; margin: 0; color: #fff; font-size: 16px; line-height: 1.4; }
#freelance ul.sp-list { margin: 0; padding-left: 20px; color: #e8e8e8; font-size: 17px; line-height: 2; }
#freelance .sp-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 44px; }
#freelance .sp-actions a { padding: 14px 24px; border-radius: 30px; border: 2px solid #f06000; color: #fff; font-size: 16px; font-weight: 600; text-decoration: none; }
#freelance .sp-actions a:first-child { background: #f06000; color: #111; }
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
