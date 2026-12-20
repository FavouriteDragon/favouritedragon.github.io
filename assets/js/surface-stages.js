export const stages = [
    {
        id: "samples",
        label: "Surface Samples",
        alt: "Samples",
        caption: "Samples Graphic"
    },
    {
        id: "crossings",
        label: "Edge Crossings",
        alt: "Crossings",
        caption: "Crossings Graphic"
    },
    {
        id: "wire",
        label: "Wire Mesh",
        alt: "Wire",
        caption: "Triangle Mesh Graphic"
    },
    {
        id: "normals",
        label: "Surface Normals",
        alt: "Normals",
        caption: "Normals Graphic"
    }
];

export function getStageSource(stage) {
    return `../../assets/projects/procedural-meshes/${stage.id}.svg`;
}