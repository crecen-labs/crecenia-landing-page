export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  image: string;
  socials: {
    type: "linkedin" | "github" | "x";
    url: string;
  }[];
};

export type TeamValueIcon = "handshake" | "cog" | "lightbulb" | "globe";

export type TeamValue = {
  title: string;
  description: string;
  icon: TeamValueIcon;
};
