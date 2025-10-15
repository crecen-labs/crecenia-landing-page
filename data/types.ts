export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  image?: string | null;
  socials: {
    type: "linkedin" | "github" | "instagram" | "x";
    url: string;
  }[];
};

export type TeamValueIcon = "handshake" | "cog" | "lightbulb" | "globe";

export type TeamValue = {
  title: string;
  description: string;
  icon: TeamValueIcon;
};
