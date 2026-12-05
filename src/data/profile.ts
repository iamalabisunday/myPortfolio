// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: 'Sunday Alabi',
  firstName: 'Sunday',
  role: 'Frontend Engineer',
  subRoles: ['UI/UX Designer', 'Team Lead & Mentor'],
  openToWork: true,
  location: 'Nigeria',
  timeZone: 'Africa/Lagos',
  timeLabel: 'Lagos',
  photo: 'images/about.jpg',
  avatar: 'images/hero.jpg',
  cv: 'Sunday_Alabi_CV.pdf',
  email: 'iamalabisunday@gmail.com',
  phone: '+234 706-532-7136',
  phoneHref: 'tel:+2347065327136',
  whatsapp: 'https://wa.me/2347065327136',
  headline: 'Crafting digital experiences that drive results',
  intro:
    'Frontend Engineer specializing in building responsive, accessible, and high-performance web applications. I transform complex problems into elegant solutions using React, Next.js, and modern web technologies.',
  about: [
    "I'm a Frontend Engineer with a passion for creating exceptional digital experiences. With a strong foundation in UI/UX design and modern web development, I specialize in building responsive, accessible, and scalable applications using React, Next.js, TypeScript, and Tailwind CSS.",
    "Over the course of my career, I've completed 30+ UI challenges and delivered numerous production-ready projects. I bring both creative vision and technical precision to every project, ensuring that the final product not only looks great but performs flawlessly.",
    "Beyond coding, I've led cross-functional teams and mentored aspiring developers, fostering collaboration and driving successful project outcomes. My goal is to craft interfaces that balance beautiful design with optimal performance while solving real-world problems.",
  ],
  highlight: { value: '30+', label: 'UI challenges completed' },
  highlightBlurb: 'Frontend Mentor challenges, plus Team Lead on 4 projects across different organizations',
  toolsBlurb: 'Clean UI, solid engineering, accessibility and performance by default',
}

export type Social = { name: string; href: string; icon: 'github' | 'x' | 'linkedin' | 'whatsapp' | 'mail' }

export const socials: Social[] = [
  { name: 'GitHub', href: 'https://github.com/iamalabisunday', icon: 'github' },
  { name: 'X (Twitter)', href: 'https://x.com/Iamalabisunday', icon: 'x' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/iamalabisunday', icon: 'linkedin' },
  { name: 'WhatsApp', href: 'https://wa.me/2347065327136', icon: 'whatsapp' },
  { name: 'Email', href: 'mailto:iamalabisunday@gmail.com', icon: 'mail' },
]

export type Tech = { name: string; icon: string; invert?: boolean }

export const tech: Tech[] = [
  { name: 'Figma', icon: 'icons/figma.svg' },
  { name: 'HTML5', icon: 'icons/html5.svg' },
  { name: 'CSS3', icon: 'icons/css3.svg' },
  { name: 'JavaScript', icon: 'icons/javascript.svg' },
  { name: 'TypeScript', icon: 'icons/typescript.svg' },
  { name: 'React', icon: 'icons/react.svg' },
  { name: 'Next.js', icon: 'icons/nextjs.svg', invert: true },
  { name: 'Tailwind CSS', icon: 'icons/tailwindcss.svg' },
  { name: 'Git', icon: 'icons/git.svg' },
  { name: 'GitHub', icon: 'icons/github.svg', invert: true },
]

export type Project = {
  title: string
  description: string
  tags: string[]
  image: string
  href: string
}

export const projects: Project[] = [
  {
    title: 'Space Tourism Website',
    description:
      'An immersive multi-page space tourism experience built with modern web technologies. Features smooth animations and responsive design across all devices.',
    tags: ['Multi-page', 'Animation', 'Responsive'],
    image: 'images/Space-tourism.jpg',
    href: 'https://space-tourism-website-main-lyart.vercel.app/',
  },
  {
    title: 'Extension Manager UI',
    description:
      'A sleek browser extension management interface with intuitive controls and modern design patterns. Built with accessibility and user experience in mind.',
    tags: ['UI', 'Accessibility', 'Theming'],
    image: 'images/extension.webp',
    href: 'https://browser-extension-manager-ui-alpha.vercel.app/',
  },
  {
    title: 'Illustration Portfolio',
    description:
      'A creative portfolio website showcasing digital illustrations with smooth scrolling effects and an elegant gallery layout optimized for visual content.',
    tags: ['Portfolio', 'Gallery', 'Scroll effects'],
    image: 'images/Illustration.jpg',
    href: 'https://david-portfolio-taupe.vercel.app/',
  },
  {
    title: 'Google DeepMind Clone',
    description:
      "A pixel-perfect recreation of Google DeepMind's website, demonstrating advanced CSS techniques and attention to detail in replicating complex layouts.",
    tags: ['Pixel-perfect', 'Advanced CSS', 'Layout'],
    image: 'images/deepmind.jpg',
    href: 'https://iamalabisunday.github.io/google-deepmind/',
  },
]

export type TimelineItem = {
  period: string
  title: string
  org: string
  points: string[]
}

// From the CV (public/Sunday_Alabi_CV.pdf). Sections with no items are hidden.
export const experience: TimelineItem[] = [
  {
    period: '2026 · Remote',
    title: 'UI/UX & Frontend Developer',
    org: 'Arcanum Lab',
    points: [
      'Built responsive websites using React, Next.js, and Tailwind CSS.',
      'Designed UI/UX prototypes in Figma and translated them into functional code.',
      'Collaborated with developers in remote team environments.',
      'Applied engineering best practices: component reusability, version control, and code reviews.',
    ],
  },
  {
    period: '2024 · Remote',
    title: 'UI/UX Designer',
    org: 'Pureworker',
    points: [
      'Designed user-friendly wireframes and prototypes in Figma, improving usability and accessibility.',
      'Collaborated with developers to translate UI designs into functional components.',
      'Designed high-fidelity mockups and prototypes for usability testing.',
      'Strengthened skills in design systems, responsive layouts, and developer handoff.',
    ],
  },
]

export const achievements: TimelineItem[] = [
  {
    period: '2025',
    title: 'Frontend Mentor — 30+ projects',
    org: 'frontendmentor.io/profile/iamalabisunday',
    points: [
      'Completed 30+ real-world, responsive UI challenges using HTML, CSS, JavaScript, Tailwind CSS, React, and Next.js.',
    ],
  },
  {
    period: 'Cross-organizational',
    title: 'Team Lead on 4 projects',
    org: 'Different organizations',
    points: [
      'Guided groups of tech enthusiasts by coordinating tasks, fostering collaboration, and ensuring successful delivery.',
    ],
  },
]

export const education: TimelineItem[] = [
  {
    period: 'Ongoing',
    title: 'Self-Taught Frontend Engineer',
    org: 'Online courses, bootcamps & hands-on projects',
    points: ['Currently expanding into advanced React / Next.js.'],
  },
  { period: 'Training', title: 'UI/UX Designer / Frontend', org: 'Dev and Design', points: [] },
  { period: 'Degree', title: 'Physics', org: 'Federal University of Technology Owerri (FUTO)', points: [] },
]

export const interests = ['Software Engineering', 'UI/UX', 'Full-Stack Development', 'Open Source', 'Team Collaboration']

export const sections = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'stack', label: 'Tech stack' },
  { id: 'experience', label: 'Experience', hideIfEmpty: experience.length + education.length === 0 },
  { id: 'story', label: 'My story' },
  { id: 'contact', label: 'Contact' },
].filter((s) => !s.hideIfEmpty)
