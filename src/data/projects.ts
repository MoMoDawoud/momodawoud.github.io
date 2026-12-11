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
      "Alejandro Cuevas",
      "Elisa Simons",
      "Leilani Gilpin",
      "Allison McDonald",
      "Ram Sundara Raman",
    ],
    status: "Under Review",
    description:
      "AI-generated non-consensual intimate imagery (AI NCII) is usually fought one image at a time, but the reusable models behind those images stay available. Using CivitAI as a case study, we combine metadata for 67.5 million images with current and archived model records, and simulate model-level restrictions targeting X-rated production and explicit requests involving particular people. Because the same models also power ordinary portraits and consensual adult content, restrictions carry collateral costs: restricting just 139 LoRAs reaches half of the explicit requests involving particular people but also 39.5% of other requests, while more selective targeting cuts that to 5.9% at the price of 23,199 listings. Removal is also not the end: about one in six models deleted from CivitAI still has an exact copy on Hugging Face. We introduce the Model Evidence Exchange, a self-hostable toolkit that lets platforms share dated model notices and supporting evidence.",
    tags: [
      "NCII",
      "Open-Weight Models",
      "Platform Governance",
      "Content Moderation",
      "LLM-Assisted Measurement",
    ],
  },
];
