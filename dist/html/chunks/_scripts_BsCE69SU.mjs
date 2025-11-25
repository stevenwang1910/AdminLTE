import { a as createComponent, e as createAstro, d as renderTemplate, f as addAttribute } from './astro/server_Cu1lKsQV.mjs';
import 'html-escaper';
import 'clsx';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro();
const $$Scripts = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Scripts;
  const pathname = Astro2.url.pathname;
  const pathSegments = pathname.split("/").filter((segment) => segment !== "");
  const depth = pathSegments.length > 0 ? pathSegments.length - 1 : 0;
  const deploymentPath = depth === 0 ? "./" : "../".repeat(depth);
  const adminlteJsUrl = deploymentPath + "js/adminlte.js";
  return renderTemplate(_a || (_a = __template(['<!--begin::Third Party Plugin(OverlayScrollbars)--><script src="https://cdn.jsdelivr.net/npm/overlayscrollbars@2.11.0/browser/overlayscrollbars.browser.es6.min.js" crossorigin="anonymous"><\/script>\n<!--end::Third Party Plugin(OverlayScrollbars)--><!--begin::Required Plugin(popperjs for Bootstrap 5)--><script src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js" crossorigin="anonymous"><\/script>\n<!--end::Required Plugin(popperjs for Bootstrap 5)--><!--begin::Required Plugin(Bootstrap 5)--><script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/js/bootstrap.min.js" crossorigin="anonymous"><\/script>\n<!--end::Required Plugin(Bootstrap 5)--><!--begin::Required Plugin(AdminLTE)--><script', '><\/script>\n<!--end::Required Plugin(AdminLTE)--><!--begin::OverlayScrollbars Configure--><script>\nconst SELECTOR_SIDEBAR_WRAPPER = ".sidebar-wrapper"\nconst Default = {\n  scrollbarTheme: "os-theme-light",\n  scrollbarAutoHide: "leave",\n  scrollbarClickScroll: true\n}\ndocument.addEventListener("DOMContentLoaded", function () {\n  const sidebarWrapper = document.querySelector(SELECTOR_SIDEBAR_WRAPPER)\n  \n  // Disable OverlayScrollbars on mobile devices to prevent touch interference\n  const isMobile = window.innerWidth <= 992\n  \n  if (\n    sidebarWrapper &&\n    OverlayScrollbarsGlobal?.OverlayScrollbars !== undefined &&\n    !isMobile\n  ) {\n    OverlayScrollbarsGlobal.OverlayScrollbars(sidebarWrapper, {\n      scrollbars: {\n        theme: Default.scrollbarTheme,\n        autoHide: Default.scrollbarAutoHide,\n        clickScroll: Default.scrollbarClickScroll\n      }\n    })\n  }\n})\n<\/script>\n<!--end::OverlayScrollbars Configure-->'])), addAttribute(adminlteJsUrl, "src"));
}, "C:/Users/lyxs/project/adminLTE/03/src/html/components/_scripts.astro", void 0);

export { $$Scripts as $ };
