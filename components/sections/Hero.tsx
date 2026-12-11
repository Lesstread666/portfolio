import PortraitScene from "@/components/three/scenes/PortraitScene"
import PortraitSceneLoader from "../three/scenes/PortraitSceneLoader";

const Hero = () => {
    return (
        <section id="home" className="section hero-section">
            <div className="section-container hero-section-layout">
                <div className="hero-section-content">
                    <p className="section-subheading">Frontend Developer</p>

                    <h1 className="section-title">Vladislav Maksimov</h1>

                    <p className="hero-section-description">
                        I build interactive web experiences with Next.js, TypeScript and 3D,
                        shaped by a background in game and level design.
                    </p>

                    <div className="hero-section-buttons">
                        <a href="#projects" className="button-primary">See my projects</a>
                        <a href="#contact" className="button-secondary">Get in touch</a>
                    </div>
                </div>

                <div className="hero-section-3d-area" aria-hidden="true">
                    <PortraitSceneLoader />
                </div>
            </div>
        </section>
    );
};

export default Hero;