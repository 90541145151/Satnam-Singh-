import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

import "./assets/styles.css"; // your CSS file

createApp(App).use(router).mount("#app");
