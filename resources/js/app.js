import "./bootstrap";

import { createApp } from "vue";
import App from "./App.vue";

import "bootstrap/dist/js/bootstrap.bundle.min.js";

const app = createApp(App);

app.mount("#app");
