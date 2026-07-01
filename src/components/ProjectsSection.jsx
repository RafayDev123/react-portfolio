function ProjectsSection({ projects }) {
  return (
    <section id="work" className="border-b border-ink">
      <div className="mx-auto max-w-[1180px] px-8 py-20">
        <h2 className="font-serif text-4xl sm:text-5xl">Live, real, shipped.</h2>
        <div className="mt-12 space-y-10">
          {projects.map((project, index) => (
            <div key={project.title} className={`grid gap-8 rounded-none border border-ink bg-white p-6 md:grid-cols-2 md:p-8 ${index % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''}`}>
              <div className="project-shot overflow-hidden border border-ink bg-warm">
                <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-col justify-center">
                <div className="text-sm font-medium uppercase tracking-[0.08em] text-grey">{project.tag}</div>
                <h3 className="mt-3 font-serif text-3xl">{project.title}</h3>
                <p className="mt-4 text-lg leading-8 text-grey">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  {project.stack.map((item) => (
                    <span key={item} className="rounded-full border border-ink px-3 py-1 text-sm">{item}</span>
                  ))}
                </div>
                <a className="mt-6 text-sm font-semibold uppercase tracking-[0.08em] text-ink" href={project.link} target="_blank" rel="noopener">
                  View Live Site →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
