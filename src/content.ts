export type Locale = "el" | "en";

export const SITE = {
  name: "Gradient Logic",
  email: "pavlos.polydoras@gradient-logic.com",
  formAction: "https://formsubmit.co/daa89a3f2a88ea7105a0c96b85b21a03",
  thanksUrl: "https://gradient-logic.com/thanks/",
  calendly: "https://calendly.com/hello-gradient-logic/30min",
  linkedin: "https://www.linkedin.com/in/pavlospolydoras/",
  github: "https://github.com/gradient-logic",
  tableglot: "https://tableglot.com/",
  tableglotPricing: "https://tableglot.com/pricing",
  gaId: "G-MQTH1GW250",
} as const;

export const copy = {
  el: {
    nav: {
      services: "Υπηρεσίες",
      work: "Έργα",
      tableglot: "Tableglot",
      about: "Σχετικά",
      contact: "Επικοινωνία",
      cta: "Ας μιλήσουμε",
    },
    hero: {
      brand: "Gradient Logic",
      headline:
        "Σχεδιάζουμε και χτίζουμε συστήματα AI που πραγματικά φτάνουν σε παραγωγή.",
      sub: "Από στρατηγική AI σε οργανισμούς μέχρι έτοιμα προϊόντα. Από την ιδέα στο live σύστημα σε εβδομάδες, όχι σε τρίμηνα.",
      ctaPrimary: "Περιγράψτε το έργο",
      ctaSecondary: "Δείτε το Tableglot",
      location:
        "Με έδρα την Αθήνα · Οδηγούμε τον μετασχηματισμό AI σε παγκόσμια βιομηχανική εταιρεία",
    },
    bring: {
      title: "Τι φέρνουμε",
      items: [
        "Στρατηγική και αρχιτεκτονική AI για οργανισμούς που θέλουν να περάσουν από τα πιλοτικά στην παραγωγή",
        "Χωρίς περιορισμό σε κλάδο: βιομηχανία, λιανική και showrooms, χονδρεμπόριο και B2B, τουρισμός, SaaS",
        "Agents, RAG και copilots μέχρι την παραγωγή, με αξιολογήσεις και παρακολούθηση",
        "Specs για hardware και υποδομή on-prem για τοπικά LLMs",
        "Ασφάλεια από την πρώτη μέρα: GDPR, guardrails, διακυβέρνηση και έλεγχος πρόσβασης",
        "Tableglot: σελίδα μενού και βοηθός AI για καφέ, μπαρ και εστιατόρια",
      ],
    },
    services: {
      title: "Τι κάνουμε",
      sub: "Δύο τρόποι συνεργασίας: συμβουλευτική για οργανισμούς και έτοιμο προϊόν για καφέ, μπαρ και εστιατόρια.",
      items: [
        {
          title: "AI Strategy & Architecture",
          desc: "Βρίσκουμε use cases, μοντελοποιούμε το ROI, επιλέγουμε τεχνολογία και σχεδιάζουμε οδικό χάρτη. Συμπεριλαμβάνει specs για on-prem hosting τοπικών LLMs. Για οργανισμούς που ξεκινούν ή κλιμακώνουν το AI.",
          bullets: [
            "Προτεραιοποίηση use cases",
            "Αρχιτεκτονική σε επίπεδο οργανισμού",
            "Specs hardware για τοπικά LLMs",
            "Αξιολόγηση vendors και μοντέλων",
            "Εκπαίδευση ομάδας",
          ],
        },
        {
          title: "Implementation & Integration",
          desc: "Χτίζουμε agents, RAG, MCP και copilots: από πρωτότυπο μέχρι παραγωγή, με αξιολογήσεις, ασφάλεια και παρακολούθηση.",
          bullets: [
            "Agentic workflows και MCP servers",
            "RAG και πλατφόρμες γνώσης",
            "On-prem / τοπικό inference όπου χρειάζεται",
            "Αξιολογήσεις, guardrails και διακυβέρνηση",
            "CI/CD και observability",
          ],
          linksLabel: "Παραδείγματα",
          links: [
            {
              label: "Βοηθός πωλήσεων χονδρικής",
              href: "/b2b-sales-assistant/",
            },
            {
              label: "Βοηθός τεχνικής γνώσης",
              href: "/technical-knowledge-assistant/",
            },
          ],
        },
        {
          title: "Tableglot",
          desc: "Σελίδα μενού και βοηθός AI για καφέ, μπαρ και εστιατόρια. Οι πελάτες σκανάρουν τον κωδικό QR, ανοίγουν το μενού και ρωτούν στη γλώσσα τους.",
          bullets: [
            "Σελίδα μενού με κωδικό QR",
            "Απαντήσεις στη γλώσσα του πελάτη",
            "Ερωτήσεις γραπτά ή με φωνή",
            "Δωρεάν προσχέδιο πριν τη δημοσίευση",
          ],
        },
      ],
    },
    work: {
      title: "Τρέχουσα δουλειά",
      eyebrow: "/01 · work",
      enterpriseTag: "Συνεργασία με οργανισμό",
      enterpriseTitle:
        "Μετασχηματισμός AI σε παγκόσμια βιομηχανική εταιρεία",
      enterpriseDesc:
        "Σχεδιάζουμε και υλοποιούμε την εταιρική προσέγγιση AI για πολυεθνική με παρουσία σε πάνω από 50 χώρες: από στρατηγική και αρχιτεκτονική αναφοράς μέχρι πλατφόρμες agents, MCP, RAG και διακυβέρνηση.",
      role: "Ρόλος",
      roleValue: "AI Strategy Lead (μέσω συμβουλευτικής συνεργασίας)",
      scope: "Εύρος",
      scopeValue:
        "Αρχιτεκτονική AI σε όλο τον οργανισμό, agent frameworks, εργαλεία MCP, προτεραιοποίηση use cases ανά μονάδα, ασφάλεια και διακυβέρνηση",
      deliverables: "Παραδοτέα",
      deliverablesValue:
        "Εταιρική στρατηγική AI, αρχιτεκτονική αναφοράς, πιλοτικές υλοποιήσεις, πλατφόρμες γνώσης, πρόγραμμα εκπαίδευσης ομάδων",
      tableglotTitle: "Tableglot",
      tableglotDesc:
        "Το προϊόν μας: σελίδα μενού και βοηθός AI για καφέ, μπαρ και εστιατόρια. Οι πελάτες ρωτούν για πιάτα, αλλεργιογόνα και ωράριο στη γλώσσα τους.",
      details: "Λεπτομέρειες",
      infraTag: "Σε εξέλιξη",
      infraTitle: "On-prem hosting για τοπικά LLMs",
      infraDesc:
        "Specs για hardware και υποδομή ώστε μεγάλος οργανισμός να τρέχει τοπικά LLMs on-prem: διαστασιολόγηση GPU, inference stack, χωρητικότητα και απαιτήσεις ιδιωτικότητας.",
      previousTitle: "Επιλεγμένα έργα",
      previous: [
        {
          title: "Wholesale operations intelligence",
          desc: "Dashboards πωλήσεων και αποθεμάτων πάνω σε δεδομένα ERP: από συγχρονισμό CSV/API σε KPIs που αξιοποιεί η διοίκηση.",
        },
        {
          title: "Industrial technical knowledge assistant",
          desc: "RAG πάνω σε ιδιωτική τεχνική βιβλιοθήκη (PDF, διαγράμματα) με RBAC, παραπομπές και audit trail.",
          href: "/technical-knowledge-assistant/",
        },
        {
          title: "B2B commerce sales assistant",
          desc: "Βοηθός πωλήσεων για χονδρική: κατανόηση SKU, διαθεσιμότητα, συστάσεις προϊόντων (ΕΛ + EN).",
          href: "/b2b-sales-assistant/",
        },
        {
          title: "Travel transfer copilot",
          desc: "Για εταιρεία τουριστικών μεταφορών: διαλογή leads και προσφορές διαδρομών. 60% ταχύτερη απόκριση, +18% conversion.",
        },
        {
          title: "B2B SaaS Knowledge RAG",
          desc: "Ενοποίηση docs προϊόντος και ticket υποστήριξης. Αναζήτηση από λεπτά σε δευτερόλεπτα.",
        },
      ],
    },
    tableglot: {
      badge: "Προϊόν",
      title: "Tableglot",
      sub: "Το μενού σας, στη γλώσσα κάθε πελάτη. Σελίδα μενού και βοηθός AI για καφέ, μπαρ και εστιατόρια.",
      features: [
        {
          title: "Σελίδα μενού",
          desc: "Οι πελάτες σκανάρουν τον κωδικό QR και βλέπουν το μενού με τιμές, ωράριο και οδηγίες πρόσβασης.",
        },
        {
          title: "Απαντήσεις στη γλώσσα τους",
          desc: "Ρωτούν για πιάτα, αλλεργιογόνα και ωράριο, γραπτά ή με φωνή. Ο βοηθός απαντά στην ίδια γλώσσα.",
        },
        {
          title: "Προσοχή στα αλλεργιογόνα",
          desc: "Ο βοηθός απαντά μόνο από το μενού. Όταν δεν είναι σίγουρος, το λέει και παραπέμπει στο προσωπικό.",
        },
      ],
      cta: "Επισκεφθείτε το Tableglot",
      contactCta: "Επικοινωνήστε μαζί μας",
      pricing: "Δείτε τις τιμές",
      howTitle: "Πώς λειτουργεί",
      howHint: "Επιλέξτε ένα βήμα για να το δείτε.",
      draftLabel: "Προσχέδιο",
      publishedLabel: "Δημοσιεύτηκε",
      steps: [
        {
          label: "Στέλνετε το μενού",
          desc: "Την ιστοσελίδα σας ή φωτογραφίες του έντυπου μενού.",
        },
        {
          label: "Ετοιμάζουμε προσχέδιο",
          desc: "Το Tableglot διαβάζει το μενού και φτιάχνει τη σελίδα και τον βοηθό. Το προσχέδιο είναι δωρεάν.",
        },
        {
          label: "Ελέγχετε και δημοσιεύετε",
          desc: "Βλέπετε πρώτοι τη σελίδα. Διορθώνετε πιάτα, τιμές και ωράριο και μετά τη δημοσιεύετε.",
        },
        {
          label: "Οι πελάτες ρωτούν",
          desc: "Σκανάρουν τον κωδικό QR στο τραπέζι και ρωτούν στη γλώσσα τους.",
        },
        {
          label: "Βλέπετε τι θέλουν οι πελάτες",
          desc: "Τα πιο συχνά θέματα, τις ώρες με τις περισσότερες ερωτήσεις και ό,τι λείπει από το μενού σας. Έτσι ξέρετε τι να αλλάξετε.",
        },
      ],
      report: {
        title: "Τι ρωτούν οι πελάτες",
        example: "Παράδειγμα",
        topics: [
          { label: "Αλλεργιογόνα", percent: 38 },
          { label: "Πιάτα", percent: 27 },
          { label: "Ωράριο", percent: 21 },
          { label: "Τιμές", percent: 14 },
        ],
        busyLabel: "Περισσότερες ερωτήσεις",
        busyValue: "19:00 με 22:00",
        missingLabel: "Λείπει από το μενού",
        missingValue: "9 ερωτήσεις",
        missingExample: "«Έχει γλουτένη η πίτα;»",
      },
    },
    approach: {
      title: "Πώς δουλεύουμε",
      expandHint: "Πατήστε για λεπτομέρειες",
      collapseHint: "Πατήστε για κλείσιμο",
      outputLabel: "Παραδοτέο",
      fromWorkLabel: "Από πραγματικές συνεργασίες",
      steps: [
        {
          title: "Discovery",
          desc: "Χαρτογραφούμε προβλήματα, δεδομένα και γρήγορες νίκες. Ορίζουμε μετρήσιμα αποτελέσματα. Φεύγετε με backlog κατά προτεραιότητα και μετρήσεις επιτυχίας, όχι με παρουσίαση workshop.",
          output:
            "Backlog κατά προτεραιότητα και μετρήσεις επιτυχίας ανά επιχειρησιακή μονάδα",
          focus: [
            "Προτεραιοποίηση use cases σε παγκόσμιο βιομηχανικό οργανισμό (50+ χώρες)",
            "Τοπίο δεδομένων: ERP (CSV/API), ιδιωτικές τεχνικές βιβλιοθήκες, docs προϊόντος και ticket υποστήριξης",
            "Σήματα γρήγορης νίκης από wholesale ops, B2B sales assist και triage σε τουριστικές μεταφορές",
            "Μετρήσιμα αποτελέσματα από την αρχή (χρόνος απόκρισης, conversion, καθυστέρηση αναζήτησης)",
          ],
        },
        {
          title: "Design",
          desc: "Αρχιτεκτονική, guardrails, πλάνο αξιολόγησης. Ασφάλεια και συμμόρφωση από την πρώτη μέρα. Διεπαφές και τρόποι αποτυχίας πριν γραφτεί κώδικας παραγωγής.",
          output:
            "Αρχιτεκτονική αναφοράς, guardrails και πλάνο αξιολόγησης",
          focus: [
            "Αρχιτεκτονική AI σε επίπεδο οργανισμού: πλατφόρμες agents, εργαλεία MCP, συστήματα γνώσης",
            "Specs hardware και υποδομής για on-prem hosting τοπικών LLMs",
            "Μοντέλο ασφαλείας: RBAC, παραπομπές, audit trail (βιομηχανικό τεχνικό RAG)",
            "Πρότυπα privacy-first / GDPR για βοηθούς πελατών και εσωτερικές εφαρμογές",
            "Πλάνο αξιολόγησης και τρόποι αποτυχίας πριν το πρώτο production deploy",
          ],
        },
        {
          title: "Build",
          desc: "Πρωτότυπο σε μέρες, επανάληψη μέχρι την παραγωγή με αξιολογήσεις και παρακολούθηση. Κάθε κύκλος σφίγγει τα ποιοτικά κριτήρια μέχρι το σύστημα να είναι ασφαλές για παράδοση.",
          output:
            "Σύστημα σε παραγωγή με αξιολογήσεις, παρακολούθηση και ποιοτικά κριτήρια",
          focus: [
            "Από πιλοτικά σε παραγωγή: τεχνικό knowledge RAG, B2B sales assistant, πλατφόρμες γνώσης SaaS",
            "Το δικό μας προϊόν, το Tableglot: μενού → προσχέδιο → έλεγχος από τον ιδιοκτήτη → απαντήσεις στη γλώσσα του πελάτη",
            "Μετρημένα αποτελέσματα: ~60% ταχύτερη απόκριση, +18% conversion, αναζήτηση από λεπτά σε δευτερόλεπτα",
            "Αξιολογήσεις που τρέχουν στο CI και observability, όχι εφάπαξ demos",
          ],
        },
        {
          title: "Scale",
          desc: "Παράδοση, εκπαίδευση ομάδας και οδικός χάρτης για επέκταση του ROI. Playbooks και ιδιοκτησία ώστε τα επόμενα use cases να μην ξεκινούν από μηδέν.",
          output:
            "Πρόγραμμα εκπαίδευσης, μοντέλο ιδιοκτησίας και οδικός χάρτης επέκτασης",
          focus: [
            "Εταιρική στρατηγική AI και αρχιτεκτονική αναφοράς σε πολλές επιχειρησιακές μονάδες",
            "Εκπαίδευση ομάδων ώστε να τρέχουν το επόμενο use case χωρίς επανεκκίνηση",
            "Επαναχρησιμοποιήσιμα playbooks για agents, RAG και διακυβέρνηση σε νέες γεωγραφίες",
            "Παράδοση με μετρήσιμο μονοπάτι ROI, όχι slide deck στο τέλος",
          ],
        },
      ],
    },
    about: {
      title: "Σχετικά",
      p1: "Η Gradient Logic είναι boutique συμβουλευτική AI με επικεφαλής τον Pavlos Polydoras, με έδρα την Αθήνα. Συνδυάζουμε πρακτική μηχανική με στρατηγική συμβουλευτική για να παραδίδουμε συστήματα AI με πραγματική επιχειρηματική αξία, όχι απλώς εντυπωσιακά demos. Δεν περιοριζόμαστε σε έναν κλάδο: δουλεύουμε με βιομηχανία, λιανική και showrooms, χονδρεμπόριο και B2B, τουρισμό και SaaS. Ξεκινάμε από το επιχειρηματικό πρόβλημα και χρησιμοποιούμε AI μόνο όπου αποδίδει.",
      p2: "Αυτή τη στιγμή έχουμε τον ρόλο του AI Strategy Lead σε παγκόσμια βιομηχανική εταιρεία: σχεδιάζουμε και υλοποιούμε την εταιρική προσέγγιση AI σε πολλές μονάδες και γεωγραφίες, με πλατφόρμες agents, MCP servers, συστήματα γνώσης και διακυβέρνηση. Παράλληλα σχεδιάζουμε specs για on-prem υποδομή τοπικών LLMs σε οργανισμό μεγάλης κλίμακας.",
      bullets: [
        "Βαθιά εμπειρία σε RAG, agentic workflows, MCP και αξιολογήσεις LLM",
        "Agents σε παραγωγή σε stacks της Microsoft, της Google και της Anthropic, με Claude, GPT, Gemini και open-weight μοντέλα",
        "Specs για hardware και on-prem hosting τοπικών LLMs",
        "Αρχιτεκτονικές με προτεραιότητα στην ιδιωτικότητα, ευθυγραμμισμένες με GDPR",
        "Coding agents σε πραγματικά έργα, σε legacy αλλά και σε νέο κώδικα",
      ],
      techTitle: "Τεχνολογίες",
      tech: [
        {
          label: "Models",
          value: "Claude, GPT, Gemini · open-weight models on-prem",
        },
        {
          label: "Agents",
          value:
            "Microsoft Agent Framework, Google ADK, Claude Agent SDK, A2A",
        },
        {
          label: "Coding agents",
          value:
            "Claude Code, GitHub Copilot (CLI and cloud agent), Codex, Cursor",
        },
        {
          label: "MCP",
          value: "MCP servers, gateways and private registries",
        },
        {
          label: "Gateways",
          value: "LiteLLM, Bifrost, TrueFoundry",
        },
        {
          label: "Data",
          value:
            "Databricks, BigQuery, Postgres, Qdrant · agent memory: Graphiti, Mem0",
        },
        {
          label: "Platforms",
          value:
            "Microsoft Foundry, Copilot Studio, Vertex AI, AWS Bedrock, n8n, Open WebUI",
        },
      ],
    },
    contact: {
      title: "Ας μιλήσουμε",
      sub: "Πείτε μας τους στόχους σας. Θα προτείνουμε ένα συγκεκριμένο πρώτο βήμα.",
      getInTouch: "Επικοινωνία",
      bookCall: "Κλείστε κλήση 30 λεπτών",
      emailUs: "Στείλτε email",
      goodFit: "Ταιριάζουμε αν χρειάζεστε",
      fits: [
        "Στρατηγική AI για τον οργανισμό σας: από πού να ξεκινήσετε και τι να χτίσετε",
        "Agents, RAG, MCP ή copilots μέχρι την παραγωγή",
        "Specs για hardware και on-prem hosting τοπικών LLMs",
        "Βοηθό AI για το κατάστημα ή το showroom σας (για καφέ, μπαρ και εστιατόρια έχουμε το Tableglot)",
        "Τεχνικό σύμβουλο που έχει παραδώσει πραγματικά συστήματα AI σε κλίμακα οργανισμού",
      ],
      start: "Ξεκινήστε συνομιλία",
      form: {
        name: "Όνομα",
        company: "Εταιρεία",
        email: "Email",
        need: "Τι χρειάζεστε",
        submit: "Στείλτε το σημείωμα",
        subject: "Αίτημα έργου από το gradient-logic.com",
      },
    },
    footer: {
      rights: "Με την επιφύλαξη παντός δικαιώματος.",
      serving: "Με έδρα την Αθήνα · Συνεργασίες παγκοσμίως",
      agentChannel: "agent channel · ready",
      eggToast: "Βρήκες το minimum. Ωραία κατάβαση.",
      eggDismiss: "OK",
    },
  },
  en: {
    nav: {
      services: "Services",
      work: "Work",
      tableglot: "Tableglot",
      about: "About",
      contact: "Contact",
      cta: "Let's talk",
    },
    hero: {
      brand: "Gradient Logic",
      headline: "We design and build AI systems that actually ship.",
      sub: "From enterprise AI strategy to production-ready products. Idea to deployed AI in weeks, not quarters.",
      ctaPrimary: "Describe your project",
      ctaSecondary: "See Tableglot",
      location:
        "Based in Athens · Leading AI transformation for a global engineering enterprise",
    },
    bring: {
      title: "What we bring",
      items: [
        "AI strategy & architecture for organizations scaling beyond pilots",
        "Industry-agnostic: manufacturing and engineering, retail and showrooms, wholesale and B2B commerce, travel, SaaS",
        "Agents, RAG and copilots to production with evals and monitoring",
        "Hardware and infra specs for hosting local LLMs on-prem",
        "Security-first: GDPR, guardrails, governance and access control",
        "Tableglot: a menu page and an AI assistant for cafés, bars and restaurants",
      ],
    },
    services: {
      title: "What we do",
      sub: "Two modes: hands-on consulting for enterprises and a ready product for cafés, bars and restaurants.",
      items: [
        {
          title: "AI Strategy & Architecture",
          desc: "Use-case discovery, ROI modeling, technology selection and roadmap design. Includes specs for on-prem hosting of local LLMs. For organizations starting or scaling their AI journey.",
          bullets: [
            "Use-case prioritization",
            "Enterprise architecture",
            "Hardware specs for local LLMs",
            "Vendor & model evaluation",
            "Team enablement",
          ],
        },
        {
          title: "Implementation & Integration",
          desc: "Building agents, RAG systems, MCP tooling and copilots. From prototype to production with evaluations, security and monitoring.",
          bullets: [
            "Agentic workflows & MCP servers",
            "RAG & knowledge platforms",
            "On-prem / local inference where it is required",
            "Evals, guardrails & governance",
            "CI/CD & observability",
          ],
          linksLabel: "Examples",
          links: [
            {
              label: "Wholesale sales assistant",
              href: "/b2b-sales-assistant/",
            },
            {
              label: "Technical knowledge assistant",
              href: "/technical-knowledge-assistant/",
            },
          ],
        },
        {
          title: "Tableglot",
          desc: "A menu page and an AI assistant for cafés, bars and restaurants. Guests scan a QR code, open the menu and ask in their own language.",
          bullets: [
            "Menu page with a QR code",
            "Answers in the guest's language",
            "Questions by text or voice",
            "Free draft before you publish",
          ],
        },
      ],
    },
    work: {
      title: "Current work",
      eyebrow: "/01 · work",
      enterpriseTag: "Enterprise Engagement",
      enterpriseTitle:
        "Leading AI transformation for a global engineering enterprise",
      enterpriseDesc:
        "Designing and leading the corporate AI approach for a multinational engineering company with operations across 50+ countries: from strategy and reference architecture through agent platforms, MCP, RAG and governance.",
      role: "Role",
      roleValue: "AI Strategy Lead (via consulting engagement)",
      scope: "Scope",
      scopeValue:
        "Enterprise-wide AI architecture, agent frameworks, MCP tooling, use-case prioritization across business units, security & governance",
      deliverables: "Deliverables",
      deliverablesValue:
        "Corporate AI strategy, reference architecture, pilot implementations, knowledge platforms, team enablement program",
      tableglotTitle: "Tableglot",
      tableglotDesc:
        "Our product: a menu page and an AI assistant for cafés, bars and restaurants. Guests ask about dishes, allergens and opening hours in their own language.",
      details: "Details",
      infraTag: "In progress",
      infraTitle: "On-prem hosting for local LLMs",
      infraDesc:
        "Hardware and infrastructure specs so a large organization can run local LLMs on-prem: GPU sizing, inference stack, capacity planning and privacy requirements.",
      previousTitle: "Selected work",
      previous: [
        {
          title: "Wholesale operations intelligence",
          desc: "Sales & inventory dashboards on ERP data: CSV/API sync to actionable KPIs for leadership.",
        },
        {
          title: "Industrial technical knowledge assistant",
          desc: "RAG over a private technical library (PDFs, diagrams) with RBAC, citations and an audit trail.",
          href: "/technical-knowledge-assistant/",
        },
        {
          title: "B2B commerce sales assistant",
          desc: "Wholesale sales assistant: SKU understanding, availability, product recommendations (GR + EN).",
          href: "/b2b-sales-assistant/",
        },
        {
          title: "Travel transfer copilot",
          desc: "For a tourist transfer company: lead triage and trip quotes. 60% faster response, 18% conversion lift.",
        },
        {
          title: "B2B SaaS Knowledge RAG",
          desc: "Unified product docs + support tickets. Search time: minutes to seconds.",
        },
      ],
    },
    tableglot: {
      badge: "Product",
      title: "Tableglot",
      sub: "Your menu, in every guest's language. A menu page and an AI assistant for cafés, bars and restaurants.",
      features: [
        {
          title: "Menu page",
          desc: "Guests scan a QR code and see the menu with prices, opening hours and directions.",
        },
        {
          title: "Answers in their language",
          desc: "Guests ask about dishes, allergens and opening hours, by text or voice. The assistant answers in the same language.",
        },
        {
          title: "Careful with allergens",
          desc: "The assistant answers only from the menu. When it is not sure, it says so and sends the guest to the staff.",
        },
      ],
      cta: "Visit Tableglot",
      contactCta: "Contact us",
      pricing: "See prices",
      howTitle: "How it works",
      howHint: "Choose a step to see it.",
      draftLabel: "Draft",
      publishedLabel: "Published",
      steps: [
        {
          label: "Send your menu",
          desc: "Your website or photos of the printed menu.",
        },
        {
          label: "Get a draft",
          desc: "Tableglot reads the menu and builds the page and the assistant. The draft is free.",
        },
        {
          label: "Check and publish",
          desc: "You see the page first. Fix dishes, prices and hours, then publish it.",
        },
        {
          label: "Guests ask",
          desc: "They scan the QR code on the table and ask in their own language.",
        },
        {
          label: "See what guests want",
          desc: "The most common topics, the hours with the most questions and what is missing from your menu. So you know what to change.",
        },
      ],
      report: {
        title: "What guests ask",
        example: "Example",
        topics: [
          { label: "Allergens", percent: 38 },
          { label: "Dishes", percent: 27 },
          { label: "Opening hours", percent: 21 },
          { label: "Prices", percent: 14 },
        ],
        busyLabel: "Most questions",
        busyValue: "19:00 to 22:00",
        missingLabel: "Missing from your menu",
        missingValue: "9 questions",
        missingExample: "“Is the pie gluten-free?”",
      },
    },
    approach: {
      title: "How we work",
      expandHint: "Click to expand",
      collapseHint: "Click to collapse",
      outputLabel: "Output",
      fromWorkLabel: "Drawn from real engagements",
      steps: [
        {
          title: "Discovery",
          desc: "Map your pains, data landscape and quick wins. Define measurable outcomes. We leave with a ranked backlog and success metrics, not a workshop deck.",
          output: "Ranked backlog + success metrics per business unit",
          focus: [
            "Use-case prioritization inside a global engineering enterprise (50+ countries)",
            "Data landscape: ERP feeds (CSV/API), private technical libraries, product docs + support tickets",
            "Quick-win signals from wholesale ops, B2B sales assist and travel-transfer triage",
            "Outcomes set early: response time, conversion, search latency",
          ],
        },
        {
          title: "Design",
          desc: "Architecture, guardrails, evaluation plan. Security and compliance from day one. Interfaces and failure modes are explicit before production code.",
          output: "Reference architecture + guardrails + evaluation plan",
          focus: [
            "Enterprise AI architecture: agent platforms, MCP tooling, knowledge systems",
            "Hardware and infra specs for on-prem hosting of local LLMs",
            "Security model: RBAC, citations, audit trail (industrial technical RAG)",
            "Privacy-first / GDPR patterns for customer and internal assistants",
            "Eval plan and failure modes before the first production deploy",
          ],
        },
        {
          title: "Build",
          desc: "Prototype in days, iterate to production with evals and monitoring. Each loop tightens quality gates until the system is safe to ship.",
          output: "Production system with evals, monitoring and quality gates",
          focus: [
            "Pilots to production: technical knowledge RAG, B2B sales assistant, SaaS knowledge platforms",
            "Our own product, Tableglot: menu → draft → owner check → answers in the guest's language",
            "Observed lifts: ~60% faster response, +18% conversion, search from minutes to seconds",
            "CI-friendly evals and observability instead of one-off demos",
          ],
        },
        {
          title: "Scale",
          desc: "Handover, team enablement and roadmap to expand ROI across the organization. Playbooks and ownership so the next use cases do not restart from zero.",
          output: "Enablement program + ownership model + expansion roadmap",
          focus: [
            "Corporate AI strategy and reference architecture across multiple business units",
            "Team enablement so internal teams can run the next use case without a reboot",
            "Reusable playbooks for agents, RAG and governance across geographies",
            "Handover with a measurable ROI path, not a closing slide deck",
          ],
        },
      ],
    },
    about: {
      title: "About",
      p1: "Gradient Logic is a boutique AI consultancy led by Pavlos Polydoras, based in Athens. We combine hands-on engineering with strategic advisory to ship AI systems that create real business value, not just impressive demos. We are not tied to one industry: we work across manufacturing and engineering, retail and showrooms, wholesale and B2B commerce, travel and SaaS. We start from the business problem and use AI only where it pays off.",
      p2: "Currently serving as AI Strategy Lead for a global engineering enterprise, designing and implementing their corporate-wide AI approach across multiple business units and geographies, including agent platforms, MCP servers, knowledge systems and governance. In parallel, we are shaping hardware and infra specs for on-prem local LLM hosting at a large organization.",
      bullets: [
        "Deep experience with RAG, agentic workflows, MCP and LLM evaluations",
        "Production agents on Microsoft, Google and Anthropic stacks, with Claude, GPT, Gemini and open-weight models",
        "Hardware specs and on-prem hosting for local LLMs",
        "Privacy-first architectures aligned with GDPR best practices",
        "Coding agents in real delivery, on legacy code as well as new code",
      ],
      techTitle: "Tech we work with",
      tech: [
        {
          label: "Models",
          value: "Claude, GPT, Gemini · open-weight models on-prem",
        },
        {
          label: "Agents",
          value:
            "Microsoft Agent Framework, Google ADK, Claude Agent SDK, A2A",
        },
        {
          label: "Coding agents",
          value:
            "Claude Code, GitHub Copilot (CLI and cloud agent), Codex, Cursor",
        },
        {
          label: "MCP",
          value: "MCP servers, gateways and private registries",
        },
        {
          label: "Gateways",
          value: "LiteLLM, Bifrost, TrueFoundry",
        },
        {
          label: "Data",
          value:
            "Databricks, BigQuery, Postgres, Qdrant · agent memory: Graphiti, Mem0",
        },
        {
          label: "Platforms",
          value:
            "Microsoft Foundry, Copilot Studio, Vertex AI, AWS Bedrock, n8n, Open WebUI",
        },
      ],
    },
    contact: {
      title: "Let's talk",
      sub: "Tell us about your goals and we'll suggest a focused starting point.",
      getInTouch: "Get in touch",
      bookCall: "Book a 30-minute call",
      emailUs: "Email us",
      goodFit: "Good fit if you need",
      fits: [
        "AI strategy for your organization: where to start, what to build",
        "Agents, RAG, MCP, or copilots built and deployed to production",
        "Hardware specs and on-prem hosting for local LLMs",
        "An AI assistant for your store or showroom (for cafés, bars and restaurants we have Tableglot)",
        "A technical advisor who has shipped real AI systems at enterprise scale",
      ],
      start: "Start a conversation",
      form: {
        name: "Name",
        company: "Company",
        email: "Email",
        need: "What do you need?",
        submit: "Send the note",
        subject: "Project inquiry from gradient-logic.com",
      },
    },
    footer: {
      rights: "All rights reserved.",
      serving: "Based in Athens · Serving clients globally",
      agentChannel: "agent channel · ready",
      eggToast: "Minimum reached. Nice descent.",
      eggDismiss: "OK",
    },
  },
} as const;

export type Copy = (typeof copy)[Locale];
