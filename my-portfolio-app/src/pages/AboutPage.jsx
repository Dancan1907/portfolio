export function AboutPage() {
  return (
    <>
      <title>About - My Portfolio</title>
      <div>
      <div className="p-4 max-w-auto m-4 justify-center text-center">
        <h1 className="text-6xl  mb-5">About Me</h1>
        <p className="text-lg leading-relaxed mx-4 mb-4">
          Hello! I'm Dancan Kalerwa, a passionate <b>Software Engineer</b> with
          a love for creating innovative solutions. With experience in various
          programming languages and frameworks, I enjoy building web
          applications that make a difference. In my free time, I like to
          explore new technologies and contribute to open-source projects.
        </p>
        </div>
        <div className="p-4 max-w-auto m-4 justify-center text-center">
          <h2 className="text-4xl mb-5">Skills</h2>
          <ul className="text-lg leading-relaxed mx-4 mb-4 list-disc list-inside">
            <li><b>Programming Languages:</b> JavaScript, Python, Java</li>
            <li><b>Frameworks:</b> React, Tailwind CSS,</li>
            <li><b>Tools:</b> Git, Visual Studio Code, Docker</li>
            <li><b>Library:</b> React.js</li>
            <li><b>Soft Skills:</b> Problem-solving, teamwork, communication</li>
            </ul>
        </div>
        </div>
    
    </>
  );
}