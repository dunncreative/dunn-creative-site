import { areas } from "./areas";

/** Case studies from the Proof column of the four-area table (brief section 3). */
export interface Project {
  slug: string;
  name: string;
  areaSlug: string;
  areaName: string;
  /** Year + role: pending from Freeman (brief section 8). */
  year?: string;
  role?: string;
  draft: true;
}

export const projects: Project[] = areas.map((area) => ({
  slug: area.proof.projectSlug,
  name: area.proof.name,
  areaSlug: area.slug,
  areaName: area.name,
  draft: true,
}));
