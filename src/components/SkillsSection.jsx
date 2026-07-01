function SkillsSection({ skills }) {
  return (
    <section className="border-b border-ink bg-warm">
      <div className="mx-auto max-w-[1180px] px-8 py-20">
        <h2 className="font-serif text-4xl sm:text-5xl">What I work with</h2>
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {skills.map((skill) => (
            <div key={skill.title} className="border border-ink bg-white p-8">
              <h3 className="font-serif text-2xl">{skill.title}</h3>
              <ul className="mt-6 space-y-3 text-[15px] leading-7 text-grey">
                {skill.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
