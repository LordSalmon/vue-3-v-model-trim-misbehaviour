import { createApp, defineCustomElement } from "vue";
import App from "./App.vue";

import ShadowDom from "./components/ShadowDom.vue";

const ShadowRootComponent = defineCustomElement(ShadowDom);

customElements.define("shadow-root-component", ShadowRootComponent);

createApp(App).mount("#app");
