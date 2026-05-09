const NAV_ITEMS = [
  { label: "Über uns", href: "#ueber" },
  { label: "Mission", href: "#mission" },
  { label: "Projekte", href: "#projekte" },
  { label: "Mitglied werden", href: "#mitglied" },
  { label: "Kontakt", href: "#kontakt" },
  { label: "Impressum", href: "#impressum" },
]

const missionItems = [
  "Förderung von Integration und gesellschaftlichem Zusammenhalt",
  "Unterstützung beim Aufbau eines stabilen und selbstbestimmten Lebens",
  "Schaffung von Perspektiven durch praktische Hilfe und Projekte",
  "Brückenbau zwischen Kulturen für ein respektvolles Miteinander",
]

const goals = [
  {
    title: "Zugewanderte unterstützen",
    text: "Wir helfen Neueinkömmlingen dabei, sich schneller zurechtzufinden und ein stabileres Leben aufzubauen.",
  },
  {
    title: "Zusammenleben stärken",
    text: "Wir fördern den Austausch zwischen Zugewanderten und deutschen Mitbürgern, um gegenseitiges Verständnis zu schaffen.",
  },
  {
    title: "Konflikte vermeiden",
    text: "Durch praktische Hilfe, Begleitung und Aufklärung wollen wir Konflikte frühzeitig reduzieren.",
  },
]

const projects = [
  "Frauenhaus-Projekte",
  "Arbeitsbeschaffungsmaßnahmen für Zugewanderte",
  "Betreute Wohnprojekte für Menschen mit psychischen Belastungen",
  "Weitere soziale und integrative Initiativen",
]

const projectPrinciples = [
  "Strukturierte Projektentwicklung",
  "Transparente Begleitung und Kontrolle",
  "Eigenständige Weiterführung durch engagierte Mitglieder",
  "Langfristige Wirkung für Menschen, Gesellschaft und staatliche Strukturen",
]

export default function VUFUHamburgWebsite() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans">
      <header className="sticky top-0 z-50 border-b border-neutral-200 bg-[#003063]/95 text-white backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">VUFU</h1>
            <p className="text-sm opacity-90">Von uns für uns · Hamburg</p>
          </div>

          <nav className="flex flex-wrap gap-4 text-xs font-medium sm:gap-6 sm:text-sm md:flex-nowrap md:gap-8">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:opacity-80">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section className="border-b border-neutral-200 bg-neutral-100">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-14 lg:py-24">
            <div>
              <div className="mb-6 inline-block rounded-full bg-[#003063] px-3 py-2 text-[10px] font-semibold uppercase tracking-widest text-white sm:px-4 sm:text-xs">
                Verein für Integration & gesellschaftlichen Zusammenhalt
              </div>

              <h2 className="text-4xl font-bold leading-tight tracking-tight text-neutral-900 sm:text-5xl md:text-6xl">
                VUFU – Von uns für uns
                <span className="text-[#003063]"> in Hamburg.</span>
              </h2>

              <p className="mt-8 max-w-2xl text-base leading-relaxed text-neutral-700 sm:text-lg">
                Der Verein VUFU setzt sich aktiv für Integration und ein besseres Zusammenleben zwischen Zugewanderten und deutschen Mitbürgern ein. Aus eigener Erfahrung wissen wir, welche Herausforderungen es gibt – deshalb schaffen wir Perspektiven für Neueinkömmlinge und unterstützen Menschen, die bereits seit Jahren hier leben, aber noch Hilfe benötigen.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <a
                  href="#kontakt"
                  className="rounded-2xl bg-[#003063] px-6 py-4 text-center text-sm sm:px-7 sm:text-base font-semibold text-white shadow-lg transition hover:bg-[#00254d]"
                >
                  Kontakt aufnehmen
                </a>

                <a
                  href="#projekte"
                  className="rounded-2xl border border-neutral-300 px-6 py-4 text-center text-sm sm:px-7 sm:text-base font-semibold transition hover:border-neutral-500"
                >
                  Projekte ansehen
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-2xl sm:p-8 lg:p-10">
              <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-2xl font-bold">Unsere Mission</h3>
                  <p className="mt-1 text-neutral-600">Integration · Hilfe · Verantwortung</p>
                </div>

                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#003063] text-2xl font-bold text-white">
                  HH
                </div>
              </div>

              <div className="space-y-5 text-neutral-700">
                {missionItems.map((item) => (
                  <div key={item} className="border-l-4 border-[#003063] pl-5 leading-relaxed">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="ueber" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <div className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#003063]">
                Über den Verein
              </div>

              <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Integration aus eigener Erfahrung</h3>

              <p className="mt-8 text-lg leading-relaxed text-neutral-700">
                VUFU wurde von Menschen aufgebaut, die selbst Einwanderungserfahrung mitbringen und die Realität von Integration nicht nur theoretisch kennen. Unser Ansatz ist praxisnah, lösungsorientiert und auf langfristige Wirkung ausgelegt.
              </p>

              <p className="mt-6 text-lg leading-relaxed text-neutral-700">
                Wir arbeiten gemeinsam mit engagierten Mitgliedern sowie Behörden, zum Beispiel Sozialbehörden, um gezielt Projekte zu entwickeln und umzusetzen, die im Alltag wirklich gebraucht werden.
              </p>
            </div>

            <div className="grid gap-4 sm:gap-6">
              {goals.map((goal) => (
                <div key={goal.title} className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8">
                  <div className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#003063]">Ziel</div>
                  <h4 className="mb-4 text-xl font-bold sm:text-2xl">{goal.title}</h4>
                  <p className="leading-relaxed text-neutral-700">{goal.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="mission" className="border-y border-neutral-200 bg-neutral-100">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
            <div className="mb-16 max-w-3xl">
              <div className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#003063]">
                Unsere Arbeit
              </div>

              <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Praktische Hilfe für ein stabiles und respektvolles Zusammenleben.
              </h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-4 text-4xl font-bold text-[#003063] sm:mb-6 sm:text-5xl">01</div>
                <h4 className="mb-4 text-xl font-bold sm:text-2xl">Perspektiven schaffen</h4>
                <p className="leading-relaxed text-neutral-700">
                  Wir unterstützen Menschen dabei, Orientierung, Sicherheit und eine realistische Zukunftsperspektive aufzubauen.
                </p>
              </div>

              <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-4 text-4xl font-bold text-[#003063] sm:mb-6 sm:text-5xl">02</div>
                <h4 className="mb-4 text-xl font-bold sm:text-2xl">Kulturen verbinden</h4>
                <p className="leading-relaxed text-neutral-700">
                  Wir bauen Brücken zwischen unterschiedlichen kulturellen Hintergründen und fördern gegenseitiges Verständnis.
                </p>
              </div>

              <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-4 text-4xl font-bold text-[#003063] sm:mb-6 sm:text-5xl">03</div>
                <h4 className="mb-4 text-xl font-bold sm:text-2xl">Verantwortung fördern</h4>
                <p className="leading-relaxed text-neutral-700">
                  Mitglieder sollen ihre eigenen Stärken einbringen, Verantwortung übernehmen und Projekte langfristig weiterführen.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="projekte" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="grid items-start gap-16 lg:grid-cols-2">
            <div>
              <div className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#003063]">
                Unsere Projekte
              </div>

              <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Nachhaltiger Projektaufbau</h3>

              <p className="mt-8 text-lg leading-relaxed text-neutral-700">
                Der VUFU-Verein baut kontinuierlich neue soziale und integrative Projekte auf. Viele dieser Projekte werden von engagierten Vereinsmitgliedern weitergeführt – insbesondere von Menschen, die sich selbstständig machen und Verantwortung übernehmen möchten.
              </p>

              <div className="mt-10 grid gap-3 sm:gap-4">
                {projects.map((project) => (
                  <div key={project} className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 text-sm font-semibold text-neutral-800 sm:p-5 sm:text-base">
                    {project}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-[#003063] p-6 text-white shadow-2xl sm:p-8 lg:p-10">
              <h4 className="mb-8 text-3xl font-bold">Struktur & Kontrolle</h4>

              <div className="space-y-5">
                {projectPrinciples.map((principle) => (
                  <div key={principle} className="border-b border-white/20 pb-5 last:border-b-0 last:pb-0">
                    <div className="text-lg font-semibold">{principle}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="mitglied" className="border-y border-neutral-200 bg-neutral-50">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:gap-12">
            <div>
              <div className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#003063]">
                Mitglied werden
              </div>

              <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Jeder Mensch bringt eigene Stärken mit.</h3>

              <p className="mt-8 text-lg leading-relaxed text-neutral-700">
                Jeder, der an unsere Vision glaubt, ist herzlich willkommen, Mitglied im VUFU-Verein zu werden. Unser Ziel ist es, zusammen stärker zu werden und aktiv an einer besseren Zukunft zu arbeiten.
              </p>
            </div>

            <div className="rounded-3xl border border-neutral-200 bg-white p-10 shadow-sm">
              <h4 className="mb-5 text-2xl font-bold">Unterstützung & Finanzierung</h4>
              <p className="leading-relaxed text-neutral-700">
                Gut integrierte Zugewanderte können einen wichtigen Beitrag leisten – auch finanziell. Diese Unterstützung hilft uns dabei, neue Projekte aufzubauen und Menschen beim Einstieg in die Gesellschaft und den Arbeitsmarkt zu begleiten.
              </p>
              <p className="mt-5 text-sm leading-relaxed text-neutral-600">
                Spenden und Unterstützungen können – je nach Voraussetzungen – steuerlich absetzbar sein.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#003063]">
                Vereinsleitung
              </div>

              <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Babak Farrokhi</h3>

              <p className="mt-8 text-lg leading-relaxed text-neutral-700">
                Der Verein wird von Babak Farrokhi, dem Vereinsvorsitzenden, geführt. Er lebt seit über 40 Jahren in Hamburg und bringt eigene Einwanderungserfahrung mit.
              </p>

              <p className="mt-6 text-lg leading-relaxed text-neutral-700">
                Für seinen besonderen Einsatz zur Rettung eines Menschenlebens in Hamburg wurde er mit der Hamburger Rettungsmedaille ausgezeichnet. Für sein mutiges Handeln wurde er zudem vom damaligen Bürgermeister Henning Voscherau öffentlich gewürdigt.
              </p>
            </div>

            <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8 lg:p-10">
              <h4 className="mb-5 text-2xl font-bold">Unser Beitrag</h4>
              <p className="leading-relaxed text-neutral-700">
                Mit unserer Arbeit unterstützen wir nicht nur einzelne Menschen, sondern auch die Gesellschaft und staatliche Strukturen. Unser Ansatz ist praxisnah, lösungsorientiert und nachhaltig.
              </p>
              <p className="mt-5 font-semibold text-[#003063]">VUFU steht für Hilfe, Verantwortung und gemeinsames Wachstum.</p>
            </div>
          </div>
        </section>

        <section className="bg-neutral-900 text-white">
          <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-24">
            <div className="mb-4 text-sm font-semibold uppercase tracking-widest text-neutral-400">
              Zusammenarbeit
            </div>

            <h3 className="mx-auto max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Gemeinsam Integration und gesellschaftlichen Zusammenhalt stärken.
            </h3>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-neutral-300">
              VUFU arbeitet daran, Menschen zu unterstützen, Perspektiven zu schaffen und langfristig einen positiven Beitrag für Hamburg zu leisten.
            </p>

            <a
              href="mailto:kontakt@vufu-hamburg.de"
              className="mt-10 inline-block rounded-2xl bg-[#003063] px-8 py-4 font-semibold text-white shadow-xl transition hover:bg-[#00254d]"
            >
              Termin vereinbaren
            </a>
          </div>
        </section>
      </main>

      <section id="impressum" className="border-t border-neutral-200 bg-neutral-100">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
            <div className="mb-10">
              <div className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#003063]">
                Rechtliches
              </div>

              <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Impressum & Datenschutzhinweis
              </h3>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
                <h4 className="mb-6 text-2xl font-bold">Impressum</h4>

                <div className="space-y-3 leading-relaxed text-neutral-700">
                  <p>
                    <span className="font-semibold">VUFU – Von uns für uns</span>
                  </p>

                  <p>
                    Verantwortlich gemäß § 5 TMG:
                    <br />
                    Babak Farrokhi
                    <br />
                    Curslack Deich 314
                    <br />
                    21039 Hamburg
                    <br />
                    Deutschland
                  </p>

                  <p>
                    Vereinsvorsitzender: Babak Farrokhi
                  </p>
                </div>
              </div>

              <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
                <h4 className="mb-6 text-2xl font-bold">Datenschutz & Hinweise</h4>

                <div className="space-y-4 leading-relaxed text-neutral-700">
                  <p>
                    Diese Webseite dient der Information über die Arbeit des Vereins VUFU – Von uns für uns.
                  </p>

                  <p>
                    Personenbezogene Daten werden ausschließlich im Rahmen der gesetzlichen Datenschutzvorschriften verarbeitet.
                  </p>

                  <p>
                    Bei Kontaktaufnahme per E-Mail werden übermittelte Daten ausschließlich zur Bearbeitung der Anfrage verwendet.
                  </p>

                  <p>
                    Inhalte und Projekte des Vereins werden kontinuierlich geprüft und aktualisiert. Trotz sorgfältiger Kontrolle übernehmen wir keine Haftung für externe Inhalte verlinkter Webseiten.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

      <footer id="kontakt" className="border-t border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-center md:py-12">
          <div>
            <div className="text-2xl font-bold text-[#003063]">VUFU</div>
            <div className="mt-2 text-neutral-600">Von uns für uns · Hamburg</div>
          </div>

          <div className="space-y-2 text-neutral-700">
            <div className="font-semibold">Vereinskontakt</div>
            <div>Babak Farrokhi</div>
            <div>Vorsitzender VUFU – Von uns für uns</div>
            <div>Hamburg, Deutschland</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
