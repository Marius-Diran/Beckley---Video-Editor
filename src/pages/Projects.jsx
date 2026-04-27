import thumbnail1 from "../assets/Thumbnail-1.JPG";
import thumbnail2 from "../assets/Thumbnail-2.JPG";
import thumbnail3 from "../assets/Thumbnail-3.JPG";
import thumbnail4 from "../assets/Thumbnail-4.JPG";

import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Project Title 1",
    tags: ["Editing", "Caption", "Color Grading", "Shooting"],
    thumbnail: thumbnail1,
    link: "https://www.instagram.com/reel/DW8vFv-DaSS/?igsh=MXNjcXgyb2N6ZXAzOA==",
  },
  {
    title: "Project Title 2",
    tags: ["Editing", "Caption", "Color Grading", "Shooting"],
    thumbnail: thumbnail2,
    link: "https://www.instagram.com/reel/DWEKWLHDCMl/?igsh=MWc2eHM0ZHNxeHp6NQ==",
  },
  {
    title: "Project Title 3",
    tags: ["Editing", "Caption", "Color Grading", "Shooting"],
    thumbnail: thumbnail3,
    link: "https://www.instagram.com/reel/DXMHc2ijNpA/?igsh=ZGZkOHhveDJsdWt4",
  },
  {
    title: "Project Title 4",
    tags: ["Editing", "Caption", "Color Grading", "Shooting"],
    thumbnail: thumbnail4,
    link: "#",
  },
];

const Projects = () => {
  return (
    <section className="mt-30 px-4 sm:px-6">
      <div className="container space-y-4 mx-auto">
        <div className="text-center flex flex-col gap-4">
          <h1 className="text-4xl font-bold">Featured Work</h1>
          <p className="text-text-muted">
            Showcasing high-quality video projects that demonstrate our
            expertise in storytelling.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 mt-12 gap-6">
          {projects.map((project, idx) => (
            <div key={idx} className="rounded-lg overflow-hidden bg-bg-card">
              <div className="p-3 relative">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full object-cover rounded-lg shadow-md relative aspect-video"
                />

                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 hover:opacity-100 sm:hover:opacity-100 transition-opacity duration-300 bg-black/30 sm:bg-transparent">
                  <a
                    className="glass-orange p-2 rounded-full transition-all text-white hover:text-[#F87171] opacity-100 sm:opacity-100"
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ArrowUpRight size={24} />
                  </a>
                </div>
              </div>
              <div className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-0">
                <h2 className="text-lg sm:text-xl font-semibold px-3">
                  {project.title}
                </h2>
                <div className="flex flex-wrap gap-2 px-3 sm:px-0">
                  {project.tags.map((tag, tagidx) => (
                    <span
                      key={tagidx}
                      className="text-xs sm:text-sm text-text-muted px-3 py-1 glass-dark rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
