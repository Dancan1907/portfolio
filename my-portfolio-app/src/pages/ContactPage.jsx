export function ContactPage() {
  return (
    <>
      <title>Contact - My Portfolio</title>
      <div className="px-5 py-5 max-w-auto mx-auto text-center">
        <h1 className="text-6xl mb-5">Contact Me</h1>
        <p className="text-xl mb-5">
          If you would like to get in touch, please feel free to reach out via
          the following methods:
        </p>
        <div>
          <div className="">
            <span className="text-2xl text-bold">Email:</span>{" "}
            <a
              href="mailto:dancankalerwa@gmail.com"
              className="text-blue-500 text-xl"
            >
              dancankalerwa@gmail.com
            </a>
          </div>
          <div>
            <span className="text-2xl text-bold">Linkedin:</span>{" "}
            <a
              href="https://www.linkedin.com/in/dancan-kalerwa-7a3741297/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 text-xl underline"
            >
              linkedin.com/in/dancan-kalerwa
            </a>
          </div>
          <div>
            <span className="text-2xl text-bold">GitHub:</span>{" "}
            <a
              href="https://github.com/Dancan1907"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 text-xl underline"
            >
              github.com/Dancan1907
            </a>
          </div>
          <div><span className="text-2xl text-bold">Phone:</span> +254 113683038</div>
        </div>
      </div>
    </>
  );
}
