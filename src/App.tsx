import { MotionConfig } from "motion/react";
import { ExperienciaEfimera } from "./components/ExperienciaEfimera";
import { useNivelAnimacion } from "./hooks/useNivelAnimacion";

export default function App() {
  const { nivel: nivelAnimacion } = useNivelAnimacion();

  return (
    <MotionConfig reducedMotion={nivelAnimacion === "none" ? "always" : "user"}>
      <ExperienciaEfimera nivelAnimacion={nivelAnimacion} />
    </MotionConfig>
  );
}
