import { BrowserRouter, Routes, Route } from "react-router";
import RootLayout from "./components/common/RootLayout";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Education from "./Pages/Education";
import Projects from "./Pages/Projects";
import Skills from "./Pages/Skills";
import Contact from "./Pages/Contact";
import { useContext } from "react";
import { ThemeContext } from "./Context/TMContext";
import ProjectDetail from "./Pages/ProjectDetail";
import Error404 from "./Pages/Error404";
import ScrollToTop from "./components/common/ScrollToTop";

const App = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className={`${theme} min-h-screen bg-slate-50`}>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<RootLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/education" element={<Education />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/contactMe" element={<Contact />} />
          </Route>
          <Route path="/*" element={<Error404 />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
