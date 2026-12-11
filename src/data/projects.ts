/*
 * Work in progress: research that is underway but not yet a publication.
 * Kept separate from `publications` so nothing unpublished can drift into the
 * publication list, the CV, or the ScholarlyArticle JSON-LD.
 */

export interface Project {
  title: string;
  authors: string[];
  status: string;
  description: string;
  tags: string[];
  link?: string;
}

export const projects: Project[] = [
  {
    title:
      "There Is No Free Takedown: On Governing Open-Weight Models Through Marketplace Interventions Against AI-Generated Intimate-Image Abuse",
    authors: [
      "Mohamed Moustafa Dawoud",
      "Elisa Simons",
      "Leilani Gilpin",
      "Allison McDonald",
      "Alejandro Cuevas",
      "Ram Sundara Raman",
    ],
    status: "Under Review",
    description:
      "Using CivitAI as a case study, we simulate intervention strategies to remove models that facilitate AI-generated non-consensual intimate imagery (AI NCII), combining metadata for 67.5 million images with the models used to generate them. We measure what these restrictions reach, what they cost ordinary users, and whether removed models survive on other platforms.",
    tags: [
      "NCII",
      "Open-Weight Models",
      "Platform Governance",
      "Content Moderation",
      "LLM-Assisted Measurement",
    ],
  },
];
