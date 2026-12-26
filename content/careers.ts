export const careers = {
  badge: "Dream Trillions Careers",
  title: "Build Your Future With Dream Trillions",
  text: "At Dream Trillions we believe innovation begins with people. We are building a team of engineers, designers and innovators who want to create meaningful technology solutions that shape the future.",
  fields: [
    "Software Engineering",
    "Artificial Intelligence",
    "Cloud & DevOps",
    "UI / UX Design",
    "Data Science",
    "Renewable Energy",
    "Blockchain",
  ],
  positions: {
    title: "Open Positions",
    text: "Explore available roles and apply for the opportunity that fits you best.",
    empty: "We have no open positions right now. Please check again soon.",
  },
  apply: {
    title: "Apply for a Job",
    text: "Fill in your details and submit your application.",
    /** Shown while the forms can't send. */
    withoutForm:
      "Email us your resume. Please include the position, your phone number and the date you can start.",
  },
};

export type Job = {
  title: string;
  type: string;
  location: string;
  requirements: string[];
};

/** Add a job here to show it on the Careers page and in the application form. */
export const jobs: Job[] = [
  {
    title: "Marketing Associate",
    type: "Full-Time / Part-Time",
    location: "Sri Lanka",
    requirements: [
      "Male or female candidates are welcome.",
      "Minimum 1 year relevant experience.",
      "Strong communication and presentation skills.",
      "Ability to work independently and with a team.",
    ],
  },
];
