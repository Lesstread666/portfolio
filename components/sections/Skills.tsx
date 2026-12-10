import { SkillGroups } from "@/data/skillsGroup"

const Skills = () => {
    return (
        <section id="skills" className="section">
            <div className="section-container">
                <p className="section-subheading">02 - Skills</p>
                <h2 className="section-title">What I work with</h2>

                <div className="skills-group-grid">
                    {SkillGroups.map((skillGroup) => (
                        <div key={skillGroup.groupName} className="skills-group-card">
                            <h3 className="skills-group-title">{skillGroup.groupName}</h3>

                            <ul className="skills-list">
                                {skillGroup.skills.map((skillName) => (
                                    <li key={skillName} className="skills-list-item">
                                        {skillName}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Skills