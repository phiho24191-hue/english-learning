import { mount } from "./mount";
import Unit from "./pages/Unit";
import LessonWarmup from "./components/LessonWarmup";
import data from "./data/unit07";
import "./styles/art07.css";

mount(
  <Unit data={data} introduction={<LessonWarmup warmup={data.warmup} />} />,
);
