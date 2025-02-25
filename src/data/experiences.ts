export interface ExperienceItem {
  company: string;
  position: string;
  period: string;
  location: string;
  description: string[];
}

export const experiences: ExperienceItem[] = [
  {
    company: "Digital Egypt Pioneers Initiative (DEPI)",
    position: "Intern Data Engineer",
    period: "May 2024 - Present",
    location: "Egypt",
    description: [
      "Collaborate with cross-functional teams to analyze data and identify opportunities for applying machine learning techniques.",
      "Assist in developing and deploying machine learning applications according to project requirements."
    ]
  },
  {
    company: "Freelance",
    position: "Data Scientist",
    period: "Aug 2024 - Aug 2024",
    location: "Remote",
    description: [
      "Designed a Python-based scraper utilizing Selenium, BeautifulSoup, and Pandas to extract location data from Google Maps, exporting results to CSV.",
      "Implemented error handling and logging to manage dynamic content and rate limiting."
    ]
  },
  {
    company: "Freelance on LinkedIn",
    position: "AI Engineer",
    period: "Dec 2023 - Dec 2023",
    location: "Remote",
    description: [
      "Developed a skin cancer classification model achieving over 94% accuracy across 8 classes.",
      "Deployed the model using Django for seamless website integration."
    ]
  },
  {
    company: "Codesoft",
    position: "Artificial Intelligence Engineer Intern",
    period: "Nov 2023 - Jan 2024",
    location: "Remote",
    description: [
      "Assisted in the development of machine learning models and participated in team projects focused on AI applications."
    ]
  },
  {
    company: "Microsoft Student Partner (MSP)",
    position: "AI Team Leader",
    period: "Oct 2023 - Dec 2024",
    location: "Cairo, Egypt",
    description: [
      "Led a team in applying machine learning concepts to real-world projects, enhancing practical understanding and skill-building.",
      "Facilitated workshops on machine learning tools such as Python, pandas, NumPy, and TensorFlow."
    ]
  },
  {
    company: "Oasis Infobyte",
    position: "Data Scientist Intern",
    period: "Oct 2023 - Dec 2023",
    location: "Remote",
    description: [
      "Contributed to data analysis projects, focusing on extracting insights from complex datasets."
    ]
  },
  {
    company: "Intern2Grow",
    position: "Data Analyst Intern",
    period: "Oct 2023 - Nov 2023",
    location: "Remote",
    description: [
      "Performed data cleaning and analysis to support machine learning initiatives."
    ]
  },
  {
    company: "TechnoHacks EduTech Official",
    position: "Machine Learning Engineer Intern",
    period: "Sep 2023 - Nov 2023",
    location: "Remote",
    description: [
      "Engaged in machine learning projects, enhancing skills in model development and deployment."
    ]
  },
  {
    company: "Instant Software Solutions",
    position: "AI Engineer Trainee",
    period: "Sep 2023 - Nov 2023",
    location: "Egypt",
    description: [
      "Participated in training sessions focused on AI and machine learning methodologies."
    ]
  },
  {
    company: "Xceed",
    position: "Customer Service Representative",
    period: "Jun 2022 - Nov 2022",
    location: "Smart Village, Giza, Egypt",
    description: [
      "Developed strong communication and problem-solving skills while assisting customers."
    ]
  }
];
