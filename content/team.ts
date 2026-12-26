export type TeamMember = {
  name: string;
  role: string;
  /** A photo in public/images/team, for example "/images/team/first-last.jpg" */
  photo: string;
  /** One or two sentences. */
  about?: string;
};

/**
 * The people on the Team page. While this list is empty, the page and the
 * links to it stay hidden.
 */
export const team: TeamMember[] = [];

/** Text at the top of the Team page. */
export const teamPage = {
  badge: "Our Team",
  title: "The People Behind Dream Trillions",
  text: "Meet the people who plan, design, build and support your project.",
};
