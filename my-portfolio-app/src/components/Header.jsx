import { Link } from "react-router-dom";

export function Header() {
  return (
    <>
      <div
        className="sticky top-0 z-10 bg-blue-600 mx-auto px-4  w-screen 
                  h-auto border-b-2 border-solid border-gray-300"
      >
        <header className="max-w-screen-sm  mx-4 px-4">
          <nav>
            <ul className="flex flex-col md:flex-row justify-evenly list-none min-w-screen mx-16 p-0 gap-8">
              <li className="transition-all duration-100 ease-in-out m-auto text-lg font-bold text-white">
                <Link
                  to="/"
                  className="text-white no-underline hover:text-blue-200 active:text-green-500 transition"
                >
                  Home
                </Link>
              </li>
              <li className="transition-all duration-100 ease-in-out m-auto text-lg font-bold text-white">
                <Link
                  to="/about"
                  className="text-white no-underline hover:text-blue-200 active:text-green-500 transition-colors duration-100"
                >
                  About
                </Link>
              </li>
              <li className="transition-all duration-100 ease-in-out m-auto text-lg font-bold text-white">
                <Link
                  to="/projects"
                  className="text-white no-underline hover:text-blue-200 active:text-green-500 transition-colors duration-100"
                >
                  Projects
                </Link>
              </li>
              <li className="transition-all duration-100 ease-in-out m-auto text-lg font-bold text-white">
                <Link
                  to="/contact"
                  className="text-white no-underline hover:text-blue-200 active:text-green-500 transition-colors duration-100"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </header>
      </div>
    </>
  );
}
