export function ProjectsPage() {
  return (
    <>
      <title>Projects - My Portfolio</title>
      <div className="text-center p-5 max-w-auto m-4">
        <h1 className="text-6xl mb-5">Projects</h1>
        <p className="text-xl mb-5">
          Here are some of the projects I've worked on:
        </p>
        <div>
          <div className="m-4 text-xl">
            <span className="font-bold text-2xl">Project 1:</span> A web application for
            managing tasks and to-do lists.
          </div>
          <div className="m-4 text-xl">
            <span className="font-bold text-2xl">Project 2:</span> A mobile app for
            tracking fitness activities and goals.
          </div>
          <div className="m-4 text-xl">
            <span className="font-bold text-2xl">Project 3:</span> An e-commerce website
            for selling handmade crafts.
          </div>
        </div>
      </div>
    </>
  );
}
