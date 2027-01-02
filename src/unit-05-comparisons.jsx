import { mount } from "./mount";
import Unit from "./pages/Unit";
import ComparisonIntro from "./pages/ComparisonIntro";
import data from "./data/unit05Comparisons";
import "./styles/comparisons.css";

mount(<Unit data={data} introduction={<ComparisonIntro />} />);
