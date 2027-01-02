import { mount } from "./mount";
import Unit from "./pages/Unit";
import AgreementIntro from "./pages/AgreementIntro";
import data from "./data/unit06";
import "./styles/agreement.css";

mount(<Unit data={data} introduction={<AgreementIntro />} />);
