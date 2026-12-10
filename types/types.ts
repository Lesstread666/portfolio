import type { ReactNode } from "react";

/*Skills*/
export type SkillGroup = {
    groupName: string;
    skills: string[];
};

/*Projects*/
export type Project = {
    id: string;
    title: string;
    description: string;
    technologies: string[];
    imageSrc: string;
    liveUrl: string;
    githubUrl: string;
};

/*ProjectCardProps contains Project types*/
export type ProjectCardProps = {
    project: Project
}

/*Navigation*/  
export type NavigationItem = {
    label: string;
    sectionId: string;
}

/* 3D shapes */
export type InteractiveShapeProps = {
    position: [number, number, number];
    children: ReactNode;
};

/* 3D projects globe */
export type GlobePosition = [number, number, number];

/* Project props + Globe position */
export type ProjectGlobeCardProps = ProjectCardProps & {
    position: GlobePosition;
}