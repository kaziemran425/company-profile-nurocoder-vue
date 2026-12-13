const routes = [
  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      { path: "", component: () => import("pages/IndexPage.vue") },
      { path: "careers", component: () => import("src/pages/careearPage.vue") },
      {
        path: "contact-us",
        component: () => import("src/pages/contactUs.vue"),
      },
      {
        path: "expert-team",
        component: () => import("src/pages/expertTeam.vue"),
      },
      {
        path: "our-client",
        component: () => import("src/pages/ourClient.vue"),
      },

      // Main Services Route
      {
        path: "our-service",
        component: () => import("src/pages/ourService.vue"),
      },

      // Nested Service Routes matching your <q-list> 'to' attributes
      {
        path: "our-service/software",
        component: () => import("src/pages/softwaerDevelopment.vue"),
      },
      {
        path: "our-service/website",
        component: () => import("src/pages/websiteDevelopment.vue"),
      },
      {
        path: "our-service/business",
        component: () => import("src/pages/businesDevelopment.vue"),
      },
      {
        path: "our-service/advertising",
        component: () => import("src/pages/digitalBusness.vue"),
      },
      {
        path: "our-service/marketing",
        component: () => import("src/pages/digitalMarketion.vue"),
      },
    ],
  },



  // Always leave this as last one,
  // but you can also remove it
  {
    path: "/:catchAll(.*)*",
    component: () => import("pages/ErrorNotFound.vue"),
  },
];

export default routes;
