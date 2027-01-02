import { mount } from "./mount";
import Unit from "./pages/Unit";
import LessonWarmup from "./components/LessonWarmup";
import data from "./data/unit08";
import "./styles/art08.css";

mount(
  <Unit data={data} introduction={<LessonWarmup warmup={data.warmup} />} />,
);
