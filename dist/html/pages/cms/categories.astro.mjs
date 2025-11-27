import { c as createComponent, a as createAstro, r as renderComponent, b as renderHead, d as addAttribute, e as renderScript, f as renderTemplate } from '../../chunks/astro/server_Df_k83xy.mjs';
import 'html-escaper';
import { $ as $$Head, a as $$Scripts } from '../../chunks/_scripts_D0ss3Iwn.mjs';
import { $ as $$Topbar, a as $$Footer } from '../../chunks/index_BHITk8H3.mjs';
import { $ as $$Sidenav } from '../../chunks/_sidenav_Duz1TrIv.mjs';
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro();
const $$Categories = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Categories;
  const title = "AdminLTE v4 | CMS Categories";
  const path = "../../dist";
  const mainPage = "cms";
  const page = "categories";
  const pathname = Astro2.url.pathname;
  const pathSegments = pathname.split("/").filter((segment) => segment !== "");
  pathSegments.length > 0 ? pathSegments.length - 1 : 0;
  return renderTemplate`<html lang="en">
  <!--begin::Head-->
  <head>
    ${renderComponent($$result, "Head", $$Head, { "title": title, "path": path })}
  ${renderHead()}</head>
  <!--end::Head-->
  <!--begin::Body-->
  <body class="layout-fixed sidebar-expand-lg bg-body-tertiary">
    <!--begin::App Wrapper-->
    <div class="app-wrapper">
      ${renderComponent($$result, "Topbar", $$Topbar, { "path": path })}
      ${renderComponent($$result, "Sidenav", $$Sidenav, { "path": path, "mainPage": mainPage, "page": page })}
      <!--begin::App Main-->
      <main class="app-main">
        <!--begin::App Content Header-->
        <div class="app-content-header">
          <!--begin::Container-->
          <div class="container-fluid">
            <!--begin::Row-->
            <div class="row">
              <div class="col-sm-6">
                <h3 class="mb-0">Categories</h3>
              </div>
              <div class="col-sm-6">
                <ol class="breadcrumb float-sm-end">
                  <li class="breadcrumb-item"><a${addAttribute(htmlPath + "/index.html", "href")}>Home</a></li>
                  <li class="breadcrumb-item">CMS</li>
                  <li class="breadcrumb-item active" aria-current="page">Categories</li>
                </ol>
              </div>
            </div>
            <!--end::Row-->
          </div>
          <!--end::Container-->
        </div>
        <!--end::App Content Header-->
        <!--begin::App Content-->
        <div class="app-content">
          <!--begin::Container-->
          <div class="container-fluid">
            <!--begin::Row-->
            <div class="row">
              <div class="col-12">
                <!--begin::Card-->
                <div class="card">
                  <!--begin::Card Header-->
                  <div class="card-header">
                    <h3 class="card-title">Category Management</h3>
                    <div class="card-tools">
                      <button type="button" class="btn btn-tool" data-card-widget="collapse">
                        <i class="bi bi-chevron-up"></i>
                      </button>
                      <button type="button" class="btn btn-tool" data-card-widget="remove">
                        <i class="bi bi-x"></i>
                      </button>
                      <button class="btn btn-success ml-2" onclick="openCreateModal()">
                        <i class="bi bi-plus"></i> New Category
                      </button>
                    </div>
                  </div>
                  <!--end::Card Header-->
                  <!--begin::Card Body-->
                  <div class="card-body">
                    <!--begin::Category Tree-->
                    <div id="categoryTree">
                      <ul class="list-group">
                        <li class="list-group-item d-flex justify-content-between align-items-center">
                          <span>Technology</span>
                          <div>
                            <button class="btn btn-sm btn-info" onclick="openEditModal(1)">
                              <i class="bi bi-pencil"></i>
                            </button>
                            <button class="btn btn-sm btn-danger" onclick="deleteCategory(1)">
                              <i class="bi bi-trash"></i>
                            </button>
                            <button class="btn btn-sm btn-secondary" onclick="openCreateModal(1)">
                              <i class="bi bi-plus"></i>
                            </button>
                          </div>
                        </li>
                        <li class="list-group-item d-flex justify-content-between align-items-center ml-4">
                          <span>Programming</span>
                          <div>
                            <button class="btn btn-sm btn-info" onclick="openEditModal(2)">
                              <i class="bi bi-pencil"></i>
                            </button>
                            <button class="btn btn-sm btn-danger" onclick="deleteCategory(2)">
                              <i class="bi bi-trash"></i>
                            </button>
                            <button class="btn btn-sm btn-secondary" onclick="openCreateModal(2)">
                              <i class="bi bi-plus"></i>
                            </button>
                          </div>
                        </li>
                        <li class="list-group-item d-flex justify-content-between align-items-center ml-8">
                          <span>JavaScript</span>
                          <div>
                            <button class="btn btn-sm btn-info" onclick="openEditModal(3)">
                              <i class="bi bi-pencil"></i>
                            </button>
                            <button class="btn btn-sm btn-danger" onclick="deleteCategory(3)">
                              <i class="bi bi-trash"></i>
                            </button>
                          </div>
                        </li>
                        <li class="list-group-item d-flex justify-content-between align-items-center ml-8">
                          <span>Python</span>
                          <div>
                            <button class="btn btn-sm btn-info" onclick="openEditModal(4)">
                              <i class="bi bi-pencil"></i>
                            </button>
                            <button class="btn btn-sm btn-danger" onclick="deleteCategory(4)">
                              <i class="bi bi-trash"></i>
                            </button>
                          </div>
                        </li>
                        <li class="list-group-item d-flex justify-content-between align-items-center">
                          <span>Business</span>
                          <div>
                            <button class="btn btn-sm btn-info" onclick="openEditModal(5)">
                              <i class="bi bi-pencil"></i>
                            </button>
                            <button class="btn btn-sm btn-danger" onclick="deleteCategory(5)">
                              <i class="bi bi-trash"></i>
                            </button>
                            <button class="btn btn-sm btn-secondary" onclick="openCreateModal(5)">
                              <i class="bi bi-plus"></i>
                            </button>
                          </div>
                        </li>
                        <li class="list-group-item d-flex justify-content-between align-items-center">
                          <span>Entertainment</span>
                          <div>
                            <button class="btn btn-sm btn-info" onclick="openEditModal(6)">
                              <i class="bi bi-pencil"></i>
                            </button>
                            <button class="btn btn-sm btn-danger" onclick="deleteCategory(6)">
                              <i class="bi bi-trash"></i>
                            </button>
                          </div>
                        </li>
                      </ul>
                    </div>
                    <!--end::Category Tree-->
                  </div>
                  <!--end::Card Body-->
                </div>
                <!--end::Card-->
              </div>
            </div>
            <!--end::Row-->
          </div>
          <!--end::Container-->
        </div>
        <!--end::App Content-->
      </main>
      <!--end::App Main-->
      ${renderComponent($$result, "Footer", $$Footer, { "path": path })}
    </div>
    <!--end::App Wrapper-->
    ${renderComponent($$result, "Scripts", $$Scripts, { "path": path })}
    <!--begin::Category Modal-->
    <div class="modal fade" id="categoryModal" tabindex="-1" role="dialog" aria-labelledby="categoryModalLabel" aria-hidden="true">
      <div class="modal-dialog" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="categoryModalLabel">Create Category</h5>
            <button type="button" class="close" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div class="modal-body">
            <form id="categoryForm">
              <input type="hidden" id="categoryId">
              <div class="form-group">
                <label for="categoryName">Category Name</label>
                <input type="text" class="form-control" id="categoryName" placeholder="Enter category name" required>
              </div>
              <div class="form-group">
                <label for="parentCategory">Parent Category</label>
                <select class="form-control" id="parentCategory">
                  <option value="">None</option>
                  <option value="1">Technology</option>
                  <option value="2">Programming</option>
                  <option value="5">Business</option>
                  <option value="6">Entertainment</option>
                </select>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
            <button type="button" class="btn btn-primary" onclick="saveCategory()">Save</button>
          </div>
        </div>
      </div>
    </div>
    <!--end::Category Modal-->
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/01/src/html/pages/cms/categories.astro?astro&type=script&index=0&lang.ts")}
  </body>
  <!--end::Body-->
</html>`;
}, "C:/Users/lyxs/project/adminLTE/01/src/html/pages/cms/categories.astro", void 0);

const $$file = "C:/Users/lyxs/project/adminLTE/01/src/html/pages/cms/categories.astro";
const $$url = "/cms/categories.html";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Categories,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
