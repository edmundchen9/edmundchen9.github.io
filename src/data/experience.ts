export interface Experience {
  company: string;
  /** Leave blank if unsure; the page simply omits it. */
  role?: string;
  dates: string;
  note?: string;
  /** Slug of a related case study under /work/. */
  caseStudy?: string;
}

// TODO: confirm roles for UniFeed and theCourseForum (they were listed with
// dates only on the Framer site).
export const experience: Experience[] = [
  { company: 'Aderas', role: 'Jr Full-Stack Developer', dates: 'Sept 2025 \u2013 Present' },
  { company: 'HeyTaco', role: 'UX and Full-Stack Developer', dates: 'May 2025 \u2013 Present', note: 'Freelance', caseStudy: 'tacograms' },
  { company: 'Volvo Group', role: 'UX/UI Designer', dates: 'May 2023 \u2013 May 2024', caseStudy: 'partsasist' },
  { company: 'UniFeed', dates: 'Sept 2022 \u2013 May 2023' },
  { company: 'theCourseForum', dates: 'Nov 2021 \u2013 May 2022' },
  { company: 'ATI', role: 'UX/Product Designer', dates: 'Aug 2021 \u2013 Oct 2021', caseStudy: 'ati' },
];
