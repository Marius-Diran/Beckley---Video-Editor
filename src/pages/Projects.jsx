import thumbnail1 from "../assets/Thumbnail-1.JPG";
import thumbnail2 from "../assets/Thumbnail-2.JPG";
import thumbnail3 from "../assets/Thumbnail-3.JPG";
import thumbnail4 from "../assets/Thumbnail-4.JPG";

const projects = [
  {
    title: "Project Title 1",
    tags: ["Editing", "Caption", "Color Grading", "Shooting"],
    thumbnail: thumbnail1,
  },
  {
    title: "Project Title 2",
    tags: ["Editing", "Caption", "Color Grading", "Shooting"],
    thumbnail: thumbnail2,
  },
  {
    title: "Project Title 3",
    tags: ["Editing", "Caption", "Color Grading", "Shooting"],
    thumbnail: thumbnail3,
  },
  {
    title: "Project Title 4",
    tags: ["Editing", "Caption", "Color Grading", "Shooting"],
    thumbnail: thumbnail4,
  },
];

const Projects = () => {
  return (
    <section className="mt-30">
      <div className="container space-y-4 mx-auto">
        <div className="text-center flex flex-col gap-4">
          <h1 className="text-4xl font-bold">Featured Work</h1>
          <p className="text-text-muted">
            Showcasing high-quality video projects that demonstrate our
            expertise in storytelling.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-2 mt-12 gap-6 max-sm:grid-cols-1 max-sm:px-2">
          {projects.map((project, idx) => {
            return (
              <div key={idx} className="rounded-lg overflow-hidden bg-bg-card">
                <div className="p-3">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full object-cover rounded-lg shadow-md"
                  />
                </div>
                <div className="p-3 flex items-center justify-between max-sm:flex-col max-sm:items-start max-sm:gap-2">
                  <div>
                    <h2 className="text-xl font-semibold px-3 max-sm:text-lg">
                      {project.title}
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagidx) => {
                      return (
                        <span
                          key={tagidx}
                          className="text-sm text-text-muted px-3 py-1 glass-dark rounded-full max-sm:text-xs"
                        >
                          {tag}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
