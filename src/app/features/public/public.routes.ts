import { Routes } from "@angular/router";

export const PUBLIC_ROUTES: Routes = [
  { path: "", loadComponent: () => import("./home/home.component").then((m) => m.HomeComponent), title: "EduLearn — Learn Without Limits" },
  { path: "courses", loadComponent: () => import("./catalog/catalog.component").then((m) => m.CatalogComponent), title: "Browse Courses — EduLearn" },
  { path: "courses/:slug", loadComponent: () => import("./course-details/course-details.component").then((m) => m.CourseDetailsComponent), title: "Course — EduLearn" },
  { path: "pricing", loadComponent: () => import("./pricing/pricing.component").then((m) => m.PricingComponent), title: "Pricing — EduLearn" },
  { path: "blog", loadComponent: () => import("./blog/blog.component").then((m) => m.BlogComponent), title: "Blog — EduLearn" },
  { path: "about", loadComponent: () => import("./about/about.component").then((m) => m.AboutComponent), title: "About — EduLearn" },
  { path: "contact", loadComponent: () => import("./contact/contact.component").then((m) => m.ContactComponent), title: "Contact — EduLearn" },
  { path: "faq", loadComponent: () => import("./faq/faq.component").then((m) => m.FaqComponent), title: "FAQ — EduLearn" },
];
