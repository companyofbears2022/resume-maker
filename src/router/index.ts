import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";

const routes: Array<RouteRecordRaw> = [
  { 
    path: "/", 
    component: () => import("@/views/index.vue") 
  },
  { 
    path: "/about", 
    component: () => import("@/views/about.vue") 
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
