import { createRouter, createWebHashHistory } from "vue-router";
import defaultLayout from "../components/layout/defaultLayout.vue";
import homePage from "../page/homePage.vue";
import hearingAids from "../page/hearingAids.vue"; 

const routes = [
  {
    path: "/",
    component: defaultLayout,
    children: [
      { path: "", name: "home", component: homePage },
      { path: "hearing-aids", name: "hearing-aids", component: hearingAids }
    ]
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  }
});

export default router;