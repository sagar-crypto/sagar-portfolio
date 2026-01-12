export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <header className="flex flex-col gap-4">
          <p className="text-sm text-gray-600">Based in Germany • Open to Full-time roles</p>
          <h1 className="text-4xl font-bold tracking-tight">
            Hi, I’m Sagar — I build data-driven products and applied AI systems.
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl">
            Master’s in Data Science (FAU Erlangen–Nürnberg). Working Student at Siemens Healthineers.
            Interested in ML Engineer / Software Engineer roles in Germany.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="rounded-xl bg-black px-4 py-2 text-white hover:opacity-90"
            >
              View Projects
            </a>
            <a
              href="/resume"
              className="rounded-xl border border-gray-300 px-4 py-2 hover:bg-gray-50"
            >
              Resume
            </a>
            <a
              href="https://github.com/sagar-crypto"
              target="_blank"
              className="rounded-xl border border-gray-300 px-4 py-2 hover:bg-gray-50"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="/contact"
              className="rounded-xl border border-gray-300 px-4 py-2 hover:bg-gray-50"
            >
              Contact
            </a>
          </div>
        </header>

        <section id="projects" className="mt-14">
          <h2 className="text-2xl font-semibold">Featured Projects</h2>
          <p className="mt-2 text-gray-700">
            A few things I’ve built recently. Each project has a short, recruiter-friendly summary.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <ProjectCard
              title="Research Copilot (RAG)"
              description="PDF ingestion + retrieval with citations using Ollama/Chroma. Helps query research papers quickly and safely."
              tags={["Python", "RAG", "Ollama", "Chroma", "FastAPI"]}
              github="https://github.com/sagar-crypto"
            />
            <ProjectCard
              title="Time-Series Clustering for Screwing Process"
              description="Deep learning (1D-CNN VAE/GMVAE) to learn latent features and cluster torque/angle curves from production data."
              tags={["PyTorch", "Time Series", "Autoencoders", "Clustering"]}
              github="https://github.com/sagar-crypto"
            />
            <ProjectCard
              title="Power Platform Automation"
              description="Automated SharePoint + Power Automate workflows to avoid duplicates and streamline approvals and logging."
              tags={["Power Automate", "SharePoint", "APIs"]}
              github="https://github.com/sagar-crypto"
            />
            <ProjectCard
              title="Fault Location in Power Grids (KOL)"
              description="Modeling fault location using high-frequency three-phase signals from EMT simulations; research-focused pipeline work."
              tags={["Signal Processing", "ML", "Power Systems"]}
              github="https://github.com/sagar-crypto"
            />
          </div>
        </section>

        <footer className="mt-16 border-t pt-6 text-sm text-gray-600">
          <p>© {new Date().getFullYear()} Sagar Sikdar</p>
        </footer>
      </div>
    </main>
  );
}

function ProjectCard({
  title,
  description,
  tags,
  github,
}: {
  title: string;
  description: string;
  tags: string[];
  github: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold">{title}</h3>
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="text-sm underline text-gray-700 hover:text-black"
        >
          GitHub
        </a>
      </div>
      <p className="mt-2 text-gray-700">{description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((t) => (
          <span key={t} className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
