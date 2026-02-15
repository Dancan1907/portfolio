import { Footer } from "../components/Footer";
import "./ProjectsPage.css";

export function ProjectsPage() {
 return    (
     <>
         <title>Projects - My Portfolio</title>
         <div className="projects-page">
             <h1>Projects</h1>
             <p>Here are some of the projects I've worked on:</p>
             <ul>
                 <li><b>Project 1:</b> A web application for managing tasks and to-do lists.</li>
                 <li><b>Project 2:</b> A mobile app for tracking fitness activities and goals.</li>
                 <li><b>Project 3:</b> An e-commerce website for selling handmade crafts.</li>
                </ul>
         </div>
     </>
);
}