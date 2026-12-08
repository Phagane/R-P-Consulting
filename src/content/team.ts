/**
 * Team members shown on the About page.
 * Replace the [placeholders]. To add a photo, put it in /public/images/team/
 * and set `photo: "/images/team/your-file.jpg"`.
 */
export type TeamMember = { name: string; role: string; bio: string; photo?: string };

export const team: TeamMember[] = [
  {
    name: "[Founder name]",
    role: "Co-founder & Director",
    bio: "[Short bio: background, areas of expertise and what drives you. Two or three sentences work best.]",
  },
  {
    name: "[Founder name]",
    role: "Co-founder & Director",
    bio: "[Short bio: background, areas of expertise and what drives you. Two or three sentences work best.]",
  },
];
