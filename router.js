import { createRouter, createWebHistory } from "vue-router";
import Home from "./views/Home.vue";
import Add from "./views/Add.vue";

const routes = [
  { path: "/", name: "Home", component: Home },
  { path: "/add", name: "Add", component: Add }
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
