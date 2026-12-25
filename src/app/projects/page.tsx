import ProjectsClient from "@/app/projects/ProjectsClient";
import { getFeaturedAndUpcomingProjects } from "@/lib/projects";

export const revalidate = 60;

export default async function ProjectsPage() {
  const { featured, upcoming } = await getFeaturedAndUpcomingProjects();
  return (
    <ProjectsClient
      featuredProjects={featured}
      upcomingProjects={upcoming}
    />
  );
}