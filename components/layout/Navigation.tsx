import { navigationItems } from "@/data/navigationItem";

const Navigation = () => {
    return (
        <nav aria-label="Main" className="navigation">
            <ul className="navigation-list">
                {navigationItems.map((navigationItem) => (
                    <li key={navigationItem.sectionId}>
                        <a href={`#${navigationItem.sectionId}`} className="navigation-link">
                            <span className="navigation-label">{navigationItem.label}</span>
                            <span className="navigation-dot" aria-hidden="true" />
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default Navigation