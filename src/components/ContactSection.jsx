function ContactSection() {
  return (
    <section id="contact" className="border-b border-ink">
      <div className="mx-auto max-w-[1180px] px-8 py-20">
        <h2 className="font-serif text-4xl sm:text-5xl">Let's build<br />something.</h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6 text-lg leading-8 text-grey">
            <p>Whether you have a project idea or just want to talk web development and AI, feel free to reach out. I personally read every message and usually respond within a day.</p>
            <div className="space-y-4">
              <a href="mailto:rafaysiddiqui@gmail.com" className="flex items-center gap-3">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5"><rect x="3" y="5" width="18" height="14" rx="1" /><path d="M3 6l9 7 9-7" /></svg>
                rafaysiddiqui@gmail.com
              </a>
              <a href="https://www.linkedin.com/in/aroosha-khalid-dev/" target="_blank" rel="noopener" className="flex items-center gap-3">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M4.98 3.5C4.98 4.6 4.1 5.5 3 5.5S1 4.6 1 3.5 1.9 1.5 3 1.5s1.98.9 1.98 2zM1.5 8.25h3v13.25h-3V8.25zm6 0h2.88v1.81h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.6v7.4h-3v-6.56c0-1.56-.03-3.57-2.18-3.57-2.18 0-2.51 1.7-2.51 3.46v6.67h-3V8.25z" /></svg>
                LinkedIn
              </a>
              <a href="https://github.com/arooshakhalid29" target="_blank" rel="noopener" className="flex items-center gap-3">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.4 7.9 10.95.6.1.8-.25.8-.55v-2.15c-3.2.7-3.9-1.55-3.9-1.55-.55-1.35-1.3-1.7-1.3-1.7-1.05-.7.1-.7.1-.7 1.15.1 1.75 1.2 1.75 1.2 1.05 1.75 2.7 1.25 3.35.95.1-.75.4-1.25.7-1.55-2.55-.3-5.25-1.3-5.25-5.6 0-1.25.45-2.25 1.15-3.05-.1-.3-.5-1.5.1-3.15 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.65 0c2.15-1.45 3.1-1.15 3.1-1.15.6 1.65.2 2.85.1 3.15.7.8 1.15 1.8 1.15 3.05 0 4.3-2.7 5.3-5.25 5.6.4.35.75 1.05.75 2.1v3.1c0 .3.2.65.8.55A11.5 11.5 0 0 0 23.5 12c0-6.35-5.15-11.5-11.5-11.5Z" /></svg>
                GitHub
              </a>
            </div>
          </div>
          <form className="space-y-5 border border-ink bg-warm p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium uppercase tracking-[0.08em]">Name</label>
                <input id="name" name="name" required className="w-full border border-ink bg-white px-4 py-3 outline-none" />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium uppercase tracking-[0.08em]">Email</label>
                <input id="email" name="email" type="email" required className="w-full border border-ink bg-white px-4 py-3 outline-none" />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium uppercase tracking-[0.08em]">Message</label>
              <textarea id="message" name="message" required className="min-h-[140px] w-full border border-ink bg-white px-4 py-3 outline-none" />
            </div>
            <button type="submit" className="rounded-full border border-ink bg-ink px-6 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-white">Send Message →</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
