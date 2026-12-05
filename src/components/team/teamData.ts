// Movido desde MinimalTeam.tsx al pasar /equipo al patrón de showcase.
//
// Las fotos NO comparten estilo: Ernes y Renato son de estudio informal, Fena es
// un retrato de carné con traje, Vicente una candid apaisada en sala de
// reunión y Joann un retrato en exterior.
//
// Orden: primero los cofundadores y después los asociados. El número visible
// sale de la posición, así que el orden cuenta la estructura del equipo. El `grayscale` de la tarjeta es lo que disimula la mezcla; si algún
// día se pasa a color, hace falta una sesión con encuadre común.

export type TeamMember = {
  name: string;
  role: string;
  image: string;
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Ernes Fuenzalida",
    role: "Cofundador",
    image: "/images/team/Ernes.webp",
  },
  {
    name: "Renato Morales",
    role: "Cofundador",
    image: "/images/team/Renato.webp",
  },
  {
    name: "Vicente Araya",
    role: "Cofundador",
    image: "/images/team/Vicente.webp",
  },
  {
    name: "Fernando Condori",
    role: "Cofundador",
    image: "/images/team/Fena.webp",
  },
  {
    name: "Johann Lizana", 
    role: "Consultor Asociado",
    image: "/images/team/Joann.webp",
  },
];

/** Número visible: su posición en la grilla. */
export const memberNumber = (index: number) => String(index + 1).padStart(2, "0");
