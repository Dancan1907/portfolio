import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import "./ContactPage.css";

export function ContactPage() {
  return (
      <>
          <title>Contact - My Portfolio</title>
          <div className="contact-page">
        <h1>Contact Me</h1>
        <p>
          <p>
            If you would like to get in touch, please feel free to reach out via
            the following methods:
          </p>
        </p>
        <ul>
          <li>
            Email:{" "}
            <a href="mailto:dancankalerwa@gmail.com">
              dancankalerwa@gmail.com
            </a>
          </li>
          <li>
            LinkedIn:{" "}
            <a
              href="https://www.linkedin.com/in/dancan-kalerwa-7a3741297/"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/dancan-kalerwa
            </a>
          </li>
          <li>
            GitHub:{" "}
            <a
              href="https://github.com/Dancan1907"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/Dancan1907
            </a>
          </li>
          <li>Phone: +254 113 683 038</li>
        </ul>
          </div>
    </>
  );
}
