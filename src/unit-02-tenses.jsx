import "./styles/art02.css";
import { mount } from "./mount";
import Unit from "./pages/Unit";
import data from "./data/unit02";
import { Tenses } from "./pages/Tenses";
mount(
  <Unit data={data}>
    <Tenses {...data} />
  </Unit>,
);
