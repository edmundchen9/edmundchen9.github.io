export interface Experience {
  company: string;
  /** Leave blank if unsure; the page simply omits it. */
  role?: string;
  dates: string;
  note?: string;
  /** Slug of a related case study under /work/. */
  caseStudy?: string;
  /** Path under src/assets, shown beside the name on the homepage. */
  logo?: string;
}

// TODO: confirm roles for UniFeed and theCourseForum (they were listed with
// dates only on the Framer site).
export const experience: Experience[] = [
  { company: 'Aderas', role: 'Jr Full-Stack Developer', dates: 'Sept 2025 \u2013 Present', caseStudy: 'aderas', logo: 'experience/aderas.png' },
  { company: 'HeyTaco', role: 'UX and Full-Stack Developer', dates: 'May 2025 \u2013 Present', note: 'Freelance', caseStudy: 'tacograms', logo: 'experience/heytaco.png' },
  { company: 'Volvo Group', role: 'UX/UI Designer', dates: 'May 2023 \u2013 May 2024', caseStudy: 'partsasist', logo: 'experience/volvo.png' },
  { company: 'UniFeed', dates: 'Sept 2022 \u2013 May 2023', logo: 'experience/unifeed.png' },
  { company: 'theCourseForum', dates: 'Nov 2021 \u2013 May 2022', caseStudy: 'courselect', logo: 'experience/thecourseforum.png' },
  { company: 'ATI', role: 'UX/Product Designer', dates: 'Aug 2021 \u2013 Oct 2021', caseStudy: 'ati', logo: 'experience/ati.png' },
];
