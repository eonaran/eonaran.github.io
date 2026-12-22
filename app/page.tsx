import { SectionNavigation } from "./section-navigation";
import { PercolationIllustration } from "./percolation-illustration";

const journalPapers = [
  {
    year: "2026",
    title: "How reliable is the published record in probability? A retrospective audit of 200 published papers by AI models",
    authors: "Efe Onaran",
    venue: "Preprint",
    links: [
      ["pdf", "/how-reliable-is-the-published-record-in-probability.pdf"],
      ["DOI: 10.5281/zenodo.25027650", "https://doi.org/10.5281/zenodo.25027650"],
      ["SSRN", "https://ssrn.com/abstract=7798098"],
      ["Supplementary material (table, instructions and script)", "/probability-audit-supplementary-material-2026-12-09.zip"],
    ],
  },
  {
    year: "2026",
    title: "Efficiency–Complexity Tradeoff and Constrained Percolation",
    authors: "Yuliy Baryshnikov and Efe Onaran",
    venue: "Under peer review",
    links: [["arXiv", "https://arxiv.org/abs/2610.33864"]],
  },
  {
    year: "2026",
    title: "Ising disks: topology preserving Glauber dynamics",
    authors: "Yuliy Baryshnikov and Efe Onaran",
    venue: "Journal of Applied and Computational Topology 10(3), Paper 16",
    links: [
      ["journal", "https://doi.org/10.1007/s41468-026-00248-w"],
      ["arXiv", "https://arxiv.org/abs/2410.22611"],
      ["Corrections", "/corrections-ising-disks.pdf"],
    ],
  },
  {
    year: "2026",
    title: "Central limit theorems for local functionals of dynamic point processes",
    authors: "Efe Onaran, Omer Bobrowski, and Robert J. Adler",
    venue: "Electronic Journal of Probability 31, 1–31",
    links: [
      ["journal", "https://doi.org/10.1214/26-EJP1496"],
      ["arXiv", "https://arxiv.org/abs/2310.17775"],
      ["Corrections", "/corrections-dynamic-point-processes.pdf"],
    ],
  },
  {
    year: "2023",
    title:
      "Functional central limit theorems for local statistics of spatial birth–death processes in the thermodynamic regime",
    authors: "Efe Onaran, Omer Bobrowski, and Robert J. Adler",
    venue: "The Annals of Applied Probability 33(5), 3958–3986",
    links: [
      ["journal", "https://doi.org/10.1214/22-AAP1912"],
      ["arXiv", "https://arxiv.org/abs/2202.02766"],
      ["Corrections", "/corrections-spatial-birth-death-processes.pdf"],
    ],
  },
  {
    year: "2022",
    title: "Shuffled linear regression through graduated convex relaxation",
    authors: "Efe Onaran and Soledad Villar",
    venue: "Preprint",
    links: [["arXiv", "https://arxiv.org/abs/2209.15608"]],
  },
  {
    year: "2017",
    title: "Gbps user rates using mmWave relayed backhaul with high-gain antennas",
    authors:
      "Jinfeng Du, Efe Onaran, Dmitry Chizhik, Sivarama Venkatesan, and Reinaldo A. Valenzuela",
    venue: "IEEE Journal on Selected Areas in Communications 35(6), 1363–1372",
    links: [["journal", "https://ieeexplore.ieee.org/abstract/document/7887654/"]],
  },
  {
    year: "2012",
    title: "Silicon–Germanium multi-quantum well photodetectors in the near infrared",
    authors:
      "Efe Onaran, M. Cengiz Onbasli, Alper Yesilyurt, Hyun Yong Yu, Ammar M. Nayfeh, and Ali K. Okyay",
    venue: "Optics Express 20(7), 7608–7615",
    links: [["journal", "https://opg.optica.org/abstract.cfm?uri=oe-20-7-7608"]],
  },
] as const;

const conferencePapers = [
  [
    "2020",
    "Efficient belief propagation for graph matching",
    "Efe Onaran and Soledad Villar",
    "IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)",
    "https://ieeexplore.ieee.org/abstract/document/9053147",
  ],
  [
    "2017",
    "Projected power iteration for network alignment",
    "Efe Onaran and Soledad Villar",
    "Wavelets and Sparsity XVII",
    "https://www.spiedigitallibrary.org/conference-proceedings-of-spie/10394/103941C/Projected-power-iteration-for-network-alignment/10.1117/12.2275366.full",
  ],
  [
    "2016",
    "Optimal de-anonymization in random graphs with community structure",
    "Efe Onaran, Siddharth Garg, and Elza Erkip",
    "50th Asilomar Conference on Signals, Systems and Computers",
    "https://ieeexplore.ieee.org/abstract/document/7869137/",
  ],
  [
    "2013",
    "Broadcast erasure channel with feedback: The two multicast case—algorithms and bounds",
    "Efe Onaran, Marios Gatzianas, and Christina Fragouli",
    "International Symposium on Network Coding (NetCod)",
    "https://ieeexplore.ieee.org/abstract/document/6570818/",
  ],
] as const;

const profileStructuredData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://eonaran.github.io/#profile",
  url: "https://eonaran.github.io/",
  name: "Efe Onaran",
  mainEntity: {
    "@type": "Person",
    "@id": "https://eonaran.github.io/#efe-onaran",
    name: "Efe Onaran",
    url: "https://eonaran.github.io/",
    image: "https://eonaran.github.io/efe-onaran-google.jpg",
    jobTitle: "Postdoctoral Researcher",
    affiliation: {
      "@type": "Organization",
      name: "University of Pennsylvania",
      url: "https://www.upenn.edu/",
    },
    sameAs: [
      "https://scholar.google.com/citations?hl=en&oi=ao&user=Y-3aeCUAAAAJ",
      "https://engineering.nyu.edu/efe-onaran",
    ],
    knowsAbout: [
      "Probability theory",
      "Stochastic processes",
      "Random geometric graphs",
      "Stochastic topology",
    ],
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileStructuredData) }}
      />
      <a className="skip-link" href="#content">Skip to content</a>

      <SectionNavigation />

      <main id="content" className="page-shell">
        <section className="home" id="home">
          <div className="portrait-column">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/efe-onaran-google.jpg" alt="Efe Onaran" />
          </div>

          <div className="bio">
            <h1>Efe Onaran</h1>
            <p>
              Hi! I am a postdoctoral researcher in the Department of Electrical and
              Systems Engineering at the University of Pennsylvania. From 2024 to 2026,
              I was also a visiting scholar in the Department of Mathematics, where I
              taught courses in 2024 and 2025.
            </p>
            <p>
              Previously, I was a postdoctoral research associate at the Coordinated
              Science Laboratory of the University of Illinois Urbana–Champaign,
              hosted by <a href="https://ymb.web.illinois.edu/" target="_blank" rel="noreferrer">Yuliy Baryshnikov</a>,
              and a postdoctoral fellow at the Technion, hosted by{" "}
              <a href="https://sites.google.com/site/omerbobrowski" target="_blank" rel="noreferrer">Omer Bobrowski</a>
              {" "}and{" "}
              <a href="https://robert.net.technion.ac.il/" target="_blank" rel="noreferrer">Robert J. Adler</a>.
            </p>
            <p>
              My research interests broadly span probability theory and stochastic
              processes, random geometric graphs, and stochastic topology. Earlier,
              I worked on statistical and algorithmic limits for recovering structured
              signals, particularly permutation data.
            </p>
            <p className="quick-links">
              <a href="/efe-onaran-cv.pdf" target="_blank" rel="noreferrer">Curriculum vitae</a>
              <a href="https://scholar.google.com/citations?hl=en&oi=ao&user=Y-3aeCUAAAAJ" target="_blank" rel="noreferrer">Google Scholar</a>
              <a href="mailto:eonaran@seas.upenn.edu">Email</a>
            </p>

            <h2>Education</h2>
            <ul className="education-list">
              <li>PhD in Electrical Engineering, New York University</li>
              <li>MS in Electrical Engineering, Princeton University</li>
              <li>BS in Electrical Engineering, Bilkent University</li>
            </ul>
          </div>
        </section>

        <section className="content-section" id="papers">
          <h2>Papers</h2>
          <p>
            After AI systems became good at finding errors in proofs, I had them audit my
            three previously published mathematical papers, marked “Corrections” below. I am posting
            the resulting notes to help readers of these papers. According to the notes,
            the main results stand, with small changes to some statements. The notes are
            AI-written, and I have not fully checked them.
          </p>
          <h3>Journal articles and preprints</h3>
          <ol className="publication-list">
            {journalPapers.map((paper) => (
              <li key={paper.title}>
                <p><strong>{paper.title}.</strong> {paper.authors}.</p>
                <p><em>{paper.venue}</em> ({paper.year}). {paper.links.map(([label, href], index) => (
                  <span key={label}>{index > 0 ? " · " : " "}<a href={href} target="_blank" rel="noreferrer">{label}</a></span>
                ))}</p>
              </li>
            ))}
          </ol>

          <h3>Conference papers</h3>
          <ol className="publication-list compact-list">
            {conferencePapers.map(([year, title, authors, conference, href]) => (
              <li key={title}>
                <p><a href={href} target="_blank" rel="noreferrer"><strong>{title}.</strong></a> {authors}. ({year}).</p>
                <p><em>{conference}</em>.</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="content-section" id="talks">
          <h2>Talks</h2>
          <ul className="dated-list">
            <li><span>2027</span><p>Joint Mathematics Meetings, Chicago — January 12</p></li>
            <li><span>2026</span><p>Rutgers University, Applied and Computational Math Seminar — November 3</p></li>
            <li><span>2026</span><p>AFOSR Dynamical Systems and Control Theory Review</p></li>
            <li><span>2024</span><p>Penn / Temple Probability Seminar</p></li>
            <li><span>2024</span><p>Bernoulli–IMS 11th World Congress in Probability and Statistics, Bochum</p></li>
            <li><span>2024</span><p>CRM–PIMS Summer School in Probability, Montréal</p></li>
            <li><span>2024</span><p>Koç University Mathematics Seminar</p></li>
            <li><span>2023</span><p>UIUC Probability Seminar</p></li>
            <li><span>2022</span><p>Random Structures and Algorithms, Gniezno</p></li>
            <li><span>2022</span><p>Queen Mary University of London Probability and Applications Seminar</p></li>
            <li><span>2022</span><p>Technion Probability Seminar</p></li>
            <li><span>2022</span><p>Purdue University Probability Seminar</p></li>
          </ul>

          <h3>Slides</h3>
          <ul className="education-list">
            <li>
              <a href="/ising-disks-topology-preserving-glauber-dynamics.pdf" target="_blank" rel="noreferrer">Ising Disks: Topology Preserving Glauber Dynamics</a>
              <span className="slide-note"> (For embedded videos, download and open in Adobe Acrobat Reader in full-screen mode.)</span>
            </li>
            <li><a href="/central-limit-theorems-for-local-functionals-of-dynamic-point-processes.pdf" target="_blank" rel="noreferrer">Central Limit Theorems for Local Functionals of Dynamic Point Processes</a></li>
            <li><a href="/fclts-for-local-statistics-of-spatial-birth-death-processes-in-the-thermodynamic-regime.pdf" target="_blank" rel="noreferrer">FCLTs for Local Statistics of Spatial Birth-Death Processes in the Thermodynamic Regime</a></li>
          </ul>
        </section>

        <section className="content-section" id="research">
          <h2>Research</h2>
          <h3>Constrained percolation</h3>
          <p>
            In <a href="https://arxiv.org/abs/2610.33864" target="_blank" rel="noreferrer"><em>Efficiency–Complexity Tradeoff and Constrained Percolation</em></a>,
            written with <a href="https://ymb.web.illinois.edu/" target="_blank" rel="noreferrer">Yuliy Baryshnikov</a>,
            we study how restricting the permitted paths changes the minimum travel
            cost in directed first-passage percolation. The illustration below
            restricts the number of turns: allowing more turns gives a larger
            family of paths from which to choose.
          </p>
          <p>
            Each edge has an independent exponential cost with mean one. Move the
            slider or select either plot to see the least-cost permitted path in
            this fixed environment. Both plots show cost per step; the second uses
            the logarithm of the number of permitted paths per step as the measure
            of complexity.
          </p>
          <PercolationIllustration />
          <details className="percolation-notes">
            <summary>About the model and the plots</summary>
            <p>
              Paths run east and north from (0, 0) to (90, 54), so every path has
              144 steps. The maximum is 108 turns, achieved by separating all
              54 north steps with east steps and starting and ending east. Both
              plots include every turn budget up to this maximum. A flat portion
              means that allowing more turns no longer lowers the minimum cost.
            </p>
          </details>

          <h3>Ising disks</h3>
          <p>
            In the paper <a href="https://doi.org/10.1007/s41468-026-00248-w" target="_blank" rel="noreferrer"><em>Ising disks: topology preserving Glauber dynamics</em></a>,
            written with <a href="https://ymb.web.illinois.edu/" target="_blank" rel="noreferrer">Yuliy Baryshnikov</a>,
            we introduced a Glauber dynamics on a subset of contractible cubical
            complexes that we call <em>clumps</em>. See <a href="https://mathoverflow.net/questions/50966/pachs-animals-what-if-the-genus-is-positive" target="_blank" rel="noreferrer">Pach&apos;s animals</a> for
            a related definition. In the planar case, the state space is equivalent
            to the set of <a href="https://math.berkeley.edu/~alanmh/papers/ThetaBound.pdf" target="_blank" rel="noreferrer">self-avoiding polygons</a>.
          </p>

          <div className="research-video-grid">
            <figure>
              <video controls playsInline preload="metadata">
                <source src="/ising-disks-supercritical-ball-growth.mp4" type="video/mp4" />
              </video>
              <figcaption>
                <strong>Supercritical ball-like growth.</strong> When the birth-to-death
                ratio is high, the clump grows indefinitely and looks approximately
                like a ball, apart from some cracks.
              </figcaption>
            </figure>
            <figure>
              <video controls playsInline preload="metadata">
                <source src="/ising-disks-above-critical-branching-growth.mp4" type="video/mp4" />
              </video>
              <figcaption>
                <strong>Above-critical branching growth.</strong> At a smaller but still
                supercritical birth-to-death ratio, the clump continues to grow
                indefinitely but develops a more branched shape.
              </figcaption>
            </figure>
            <figure>
              <video controls playsInline preload="metadata">
                <source src="/ising-disks-below-critical-bounded.mp4" type="video/mp4" />
              </video>
              <figcaption>
                <strong>Below-critical bounded growth.</strong> When the growth rate is
                below the critical value, the clump remains bounded and the Markov
                chain is ergodic.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="content-section" id="teaching">
          <h2>Teaching</h2>
          <h3 className="institution-heading">University of Pennsylvania</h3>
          <ul className="teaching-list">
            <li><strong>Mathematics of Change, Part II (MATH 1080)</strong><span>Instructor · Fall 2025</span></li>
            <li><strong>Advanced Applied Probability (MATH 5460)</strong><span>Co-instructor with Robin Pemantle · Spring 2025</span></li>
            <li><strong>Mathematics of Change, Part II (MATH 1080)</strong><span>Co-instructor with Robin Pemantle · Fall 2024</span></li>
          </ul>

          <h3 className="institution-heading">University of Illinois Urbana–Champaign</h3>
          <ul className="teaching-list">
            <li>
              <strong>Optimum Control Systems (ECE 553, MATH 595)</strong>
              <span>Instructor · Spring 2024 · <a href="/teaching/optimum-control-systems">Course information and syllabus</a></span>
            </li>
          </ul>

          <h3 className="institution-heading">New York University</h3>
          <h4>Head teaching assistant</h4>
          <ul className="teaching-list">
            <li><strong>Applied Statistics</strong><span>Undergraduate, Tandon School of Engineering Mathematics · Spring 2020</span></li>
            <li><strong>Probability Theory</strong><span>Undergraduate, Tandon School of Engineering Mathematics · Fall 2019</span></li>
            <li><strong>Probability and Stochastic Processes</strong><span>Graduate, Tandon School of Engineering Electrical and Computer Engineering · Spring 2016</span></li>
            <li><strong>Signal Processing</strong><span>Undergraduate, Tandon School of Engineering Electrical and Computer Engineering · Fall 2015</span></li>
          </ul>

          <h4>Grader</h4>
          <ul className="teaching-list">
            <li><strong>Mathematical Tools for Data Science</strong><span>Graduate, Courant Institute and Center for Data Science · Fall 2019</span></li>
            <li><strong>Inference and Representation</strong><span>Graduate, Courant Institute and Center for Data Science · Spring 2019</span></li>
            <li><strong>Optimization and Computational Linear Algebra</strong><span>Graduate, Courant Institute and Center for Data Science · Fall 2018</span></li>
            <li><strong>Machine Learning</strong><span>Graduate, Tandon School of Engineering Electrical and Computer Engineering · Fall 2017</span></li>
          </ul>

          <h3 className="institution-heading">Tutoring</h3>
          <ul className="teaching-list">
            <li><strong>High school mathematics for Regents Exams</strong><span>Tutor, Opportunity Charter School, New York · Summer 2019</span></li>
          </ul>
        </section>

        <section className="content-section" id="contact">
          <h2>Contact</h2>
          <div className="contact-grid">
            <p><strong>Email</strong><a href="mailto:eonaran@seas.upenn.edu">eonaran@seas.upenn.edu</a><a href="mailto:efeonaran@gmail.com">efeonaran@gmail.com</a></p>
            <p><strong>Affiliation</strong>University of Pennsylvania<br />Philadelphia, PA</p>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Efe Onaran</p>
      </footer>
    </>
  );
}
