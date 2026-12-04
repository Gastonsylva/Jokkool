import {
  ArrowRight,
  Bell,
  BookOpen,
  Building2,
  CalendarDays,
  Check,
  ChevronRight,
  FileText,
  Megaphone,
  Menu,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react'
import { useState } from 'react'

const featureCards = [
  {
    icon: Megaphone,
    title: 'Communications officielles',
    text: 'Diffusez les informations importantes directement dans le canal choisi.',
  },
  {
    icon: CalendarDays,
    title: 'Convocations & présences',
    text: 'Planifiez réunions et convocations; suivez la présence de vos parents.',
  },
  {
    icon: FileText,
    title: 'Documents scolaires',
    text: 'Mettez les documents, notes et bulletins à disposition des familles.',
  },
  {
    icon: Users,
    title: 'Associations vérifiées',
    text: 'Interagissez uniquement avec les associations reconnues par l’établissement.',
  },
]

function Logo() {
  return (
    <a href="#" className="block shrink-0" aria-label="JOKKOOL accueil">
      <img src="/assets/jokkool-logo.png" alt="JOKKOOL" className="h-[42px] w-[98px] object-contain" />
    </a>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white text-[#18243a]">
      <header className="relative z-30 border-b border-[#e2e8f0] bg-white">
        <div className="mx-auto flex h-[80px] max-w-[1280px] items-center justify-between px-8">
          <Logo />
          <nav className="hidden items-center gap-2 text-[14px] text-[#334155] md:flex">
            <a className="nav-active rounded-[8px] bg-[#eff0ff] px-3 py-2" href="#accueil">Accueil</a>
            <a className="rounded-[8px] px-3 py-2" href="#decouvrir">Découvrir</a>
            <a className="rounded-[8px] px-3 py-2" href="#fonctionnement">Fonctionnement</a>
            <a className="rounded-[8px] px-3 py-2" href="#benefices">Espaces utilisateurs</a>
            <a className="rounded-[8px] px-3 py-2" href="#contact">Contact</a>
          </nav>
          <a href="#connexion" className="hidden h-[36px] w-[150px] shrink-0 items-center justify-center gap-2 rounded-[8px] bg-[#1e3a8a] text-[14px] font-semibold text-white md:flex">
            <img src="/assets/login-icon.svg" alt="" className="h-4 w-4" />
            Se connecter
          </a>
          <button
            type="button"
            className="rounded-md p-2 md:hidden"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="absolute left-0 top-[80px] flex w-full flex-col gap-1 border-b bg-white px-5 py-4 shadow-lg md:hidden">
            {['Accueil', 'Découvrir', 'Fonctionnement', 'Espaces utilisateurs', 'Contact'].map((item) => (
              <a key={item} className="py-2 text-sm" href="#accueil" onClick={() => setMenuOpen(false)}>{item}</a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section id="accueil" className="hero-bg">
          <div className="mx-auto grid min-h-[440px] max-w-[1120px] items-center gap-10 px-5 py-16 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
            <div className="max-w-[520px]">
              <p className="eyebrow">Plateforme scolaire au Sénégal</p>
              <h1 className="mt-5 text-[43px] leading-[1.02] font-extrabold tracking-[-0.045em] text-[#08266a] sm:text-[52px]">
                L'école et les familles,<br />enfin connectées.
              </h1>
              <p className="mt-5 max-w-[520px] text-[12px] leading-[1.7] text-[#5d6778]">
                JOKKOOL simplifie la communication entre les établissements scolaires
                et les familles. Retrouvez les informations importantes de l'élève et
                même endroit.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#decouvrir" className="primary-button">Découvrir JOKKOOL <ArrowRight size={14} /></a>
                <a href="#connexion" className="secondary-button">Accéder à mon espace</a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[440px]">
              <div className="phone-card">
                <div className="flex items-center justify-between border-b border-[#173a78] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#dcefff]"><Check size={13} className="text-[#1d6db3]" /></span>
                    <div>
                      <p className="text-[8px] text-[#8eb7ef]">Directori</p>
                      <p className="text-[9px] font-semibold text-white">Communication validée</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#123b82] px-2 py-1 text-[8px] text-[#a9c8f4]">◉ Itroviéw</span>
                </div>
                <div className="space-y-2.5 px-4 py-4">
                  <div className="phone-row">
                    <Bell size={12} className="text-[#2b5ba2]" />
                    <div className="flex-1">
                      <p className="font-semibold">Notification officielle</p>
                      <p className="mt-1 text-[#5d6879]">En attendant des compositions du 2e trimestre disponible.</p>
                    </div>
                  </div>
                  <div className="phone-row">
                    <ShieldCheck size={12} className="text-[#2b5ba2]" />
                    <div className="flex-1">
                      <p className="font-semibold">Validé par la direction</p>
                      <p className="mt-1 text-[#7d8795]">12 mai 2025</p>
                    </div>
                  </div>
                  <div className="phone-row">
                    <Building2 size={12} className="text-[#2b5ba2]" />
                    <div>
                      <p className="font-semibold">Melle de rentrés — CM2 B</p>
                      <p className="mt-1 text-[#687386]">Actualisé par classe, confirmé par le chef de classe.</p>
                    </div>
                  </div>
                  <button type="button" className="flex w-full items-center justify-between rounded-md bg-[#eef3fa] px-3 py-2 text-[10px]">
                    <span>À continuer</span><span>3 mai • 09:52</span>
                  </button>
                  <p className="pt-1 text-[11px] font-bold">Convocation parents-professeurs</p>
                  <button type="button" className="w-full rounded-md bg-[#175dc1] py-2.5 text-[10px] font-semibold text-white">Reviser ma présence</button>
                </div>
              </div>
              <div className="absolute -right-3 bottom-[-18px] flex items-center gap-2 rounded-lg bg-white px-3 py-2 shadow-xl">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e9effa]"><FileText size={14} /></span>
                <span className="text-[8px] text-[#7d8795]"><b className="block text-[9px] text-[#1c2b48]">Famille</b>Accès contrôlé</span>
              </div>
            </div>
          </div>
        </section>

        <Section id="decouvrir" eyebrow="Présentation" className="pt-14">
          <div className="grid gap-8 md:grid-cols-2">
            <h2 className="section-title">Un canal officiel dédié<br />aux établissements privés<br />et aux familles.</h2>
            <div className="text-[12px] leading-[1.75] text-[#586272] md:pt-1">
              <p>JOKKOOL réunit les parents, les enseignants et la direction autour d'un espace structuré. Chaque note d'information, convocation ou document passe par un circuit clair et valide par l'établissement.</p>
              <p className="mt-4">Conçu pour les écoles-collèges privées au Sénégal, la plateforme fonctionne aussi bien sur smartphone pour les parents et enseignants que sur ordinateur pour l'administration.</p>
            </div>
          </div>
        </Section>

        <Section eyebrow="Le constat" id="constat" className="pt-10 pb-14">
          <h2 className="section-title mb-8">Pourquoi la communication<br />scolaire se perd aujourd'hui</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ['Megaphone', 'Informations dispersées', 'Entre les canaux papier, les appels et les messageries informelles, les annonces importantes se perdent difficilement.'],
              ['Bell', 'Absence de suivi fiable', 'L’établissement ne sait pas toujours si les parents ont lu une annonce ou si une convocation a été confirmée.'],
              ['FileText', 'Documents égarés', 'Les bulletins, règlements ou emplois du temps circulent via plusieurs outils fragmentés et oubliés.'],
            ].map(([icon, title, text]) => {
              const Icon = icon === 'Megaphone' ? Megaphone : icon === 'Bell' ? Bell : FileText
              return (
                <article key={title} className="problem-card">
                  <Icon size={17} className="text-[#1d63a9]" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              )
            })}
          </div>
        </Section>

        <Section eyebrow="Bénéfices" id="benefices" className="pt-12 pb-14">
          <h2 className="section-title mb-8">Pensé pour chaque acteur<br />de la communauté éducative</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              [Users, 'Pour les parents', ['Toutes les communications officielles de l’école au même endroit.', 'Documents scolaires accessibles à tout moment sur téléphone.', 'Confirmation de présence aux convocations en un geste.']],
              [BookOpen, 'Pour les enseignants', ['Réduction rapide des communications publiées par classe.', 'Circuit de validation clair auprès de la direction.', 'Séparation nette entre cadre professionnel et messagerie personnelles.']],
              [Building2, 'Pour les établissements', ['Contrôle complet des communications publiées par le nom de l’école.', 'Vérification rigoureuse des associations entre parents et élèves.', 'Suivi des accusés de lecture et des présences aux réunions.']],
            ].map(([Icon, title, items]) => (
              <article key={title} className="benefit-card">
                <h3><span><Icon size={15} /></span>{title}</h3>
                <ul>
                  {items.map((item) => <li key={item}><Check size={11} />{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section eyebrow="Fonctionnement" id="fonctionnement" className="pt-12 pb-14">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="section-title">Un circuit maîtrisé en 3 étapes</h2>
            <a href="#fonctionnement" className="hidden items-center gap-1 text-[11px] text-[#082d72] md:flex">Voir tous les parcours <ChevronRight size={13} /></a>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ['1', 'L’école structure ses accès', 'L’administration organise les classes, crée les comptes enseignants et valide chaque acteur.'],
              ['2', 'La direction valide', 'Les communications préparées par les enseignants sont examinées avec la direction pour validation avant toute diffusion.'],
              ['3', 'Les familles sont informées', 'Les parents reçoivent instantanément les annonces, consulient les documents et confirment leurs convocations.'],
            ].map(([number, title, text]) => (
              <article key={number} className="step-card">
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section eyebrow="Fonctionnalités" id="features" className="pt-12 pb-16">
          <h2 className="section-title mb-8">L'essentiel pour<br />communiquer sans bruit</h2>
          <div className="feature-grid">
            {featureCards.map(({ icon: Icon, title, text }) => (
              <article key={title} className="feature-card">
                <Icon size={16} className="text-[#1e5caa]" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </Section>

        <section id="contact" className="mx-auto max-w-[1120px] px-5 pb-16 lg:px-8">
          <div className="cta-card">
            <div>
              <h2>Vous dirigez un<br />établissement scolaire privé ?</h2>
              <p>Échangez avec l'équipe JOKKOOL pour découvrir comment centraliser les communications avec vos familles.</p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <a href="#contact" className="cta-light">Contacter JOKKOOL <ArrowRight size={13} /></a>
              <a href="#connexion" className="cta-outline">Espaces utilisateurs</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#07225b] text-white">
        <div className="mx-auto grid max-w-[1120px] gap-8 px-5 py-10 text-[10px] md:grid-cols-[1.8fr_.7fr_.7fr] lg:px-8">
          <p className="max-w-[360px] leading-[1.7] text-[#c5cfdf]">La plateforme qui centralise et simplifie la communication entre les établissements scolaires privés et les familles au Sénégal.</p>
          <div>
            <p className="mb-3 text-[9px] font-bold uppercase text-[#b9c8df]">Plateforme</p>
            <div className="space-y-2 text-[#c5cfdf]"><a className="block" href="#accueil">Accueil</a><a className="block" href="#decouvrir">Découvrir JOKKOOL</a><a className="block" href="#fonctionnement">Fonctionnement</a></div>
          </div>
          <div>
            <p className="mb-3 text-[9px] font-bold uppercase text-[#b9c8df]">Accès & contact</p>
            <div className="space-y-2 text-[#c5cfdf]"><a className="block" href="#connexion">Espaces utilisateurs</a><a className="block" href="#connexion">Se connecter</a><a className="block" href="#contact">Contacter JOKKOOL</a></div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1120px] justify-between px-5 py-4 text-[8px] text-[#b8c4d7] lg:px-8">
            <span>© 2026 JOKKOOL. Tous droits réservés.</span>
            <span>Communications gratuites · Sénégal</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

function Section({ id, eyebrow, className = '', children }) {
  return (
    <section id={id} className={`mx-auto max-w-[1120px] px-5 lg:px-8 ${className}`}>
      <p className="eyebrow mb-3">{eyebrow}</p>
      {children}
    </section>
  )
}

export default App
