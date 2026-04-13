import "./assets/sass/style.scss";
import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Header from "./components/partials/Header";
import Footer from "./components/partials/Footer";

function App() {
  return (
    <>
      <Suspense fallback={<h2>Loading ...</h2>}>
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </Suspense>
    </>
  );
}

export default App;
