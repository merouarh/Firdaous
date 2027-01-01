import type { SiteContent } from "../types";
import { services } from "./services";
import { articles } from "./articles";
import { body } from "./body";
import { faq } from "./faq";
import { legal } from "./legal";

const content: SiteContent = { services, articles, body, faq, legal };
export default content;
