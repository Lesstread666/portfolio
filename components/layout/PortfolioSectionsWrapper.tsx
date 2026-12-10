import Hero from "../sections/Hero"
import About from "../sections/About"
import Skills from "../sections/Skills"
import Contact from "../sections/Contact"
import Projects from "../sections/Projects"

const PortfolioSectionsWrapper = () => {
    return (
        <main className="portfolio-sections">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Contact />
        </main>
    )
}

export default PortfolioSectionsWrapper