import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function Layout() {
    return (
      <>
        <Header />
        <main style={{ minHeight: "calc(100vh - 200px)" }}>
          {" "}
          {/* push footer down */}
          <Outlet /> {/* ← pages render here */}
        </main>
        <Footer />
      </>
    );
 }