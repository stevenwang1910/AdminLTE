import { c as createComponent, a as createAstro, r as renderComponent, b as renderHead, d as addAttribute, e as renderScript, f as renderTemplate } from '../../chunks/astro/server_Df_k83xy.mjs';
import 'html-escaper';
import { $ as $$Head, a as $$Scripts } from '../../chunks/_scripts_D0ss3Iwn.mjs';
import { $ as $$Topbar, a as $$Footer } from '../../chunks/index_BHITk8H3.mjs';
import { $ as $$Sidenav } from '../../chunks/_sidenav_Duz1TrIv.mjs';
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro();
const $$Articles = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Articles;
  const title = "AdminLTE v4 | CMS Articles";
  const path = "../../dist";
  const mainPage = "cms";
  const page = "articles";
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
                <h3 class="mb-0">Articles</h3>
              </div>
              <div class="col-sm-6">
                <ol class="breadcrumb float-sm-end">
                  <li class="breadcrumb-item"><a${addAttribute(htmlPath + "/index.html", "href")}>Home</a></li>
                  <li class="breadcrumb-item">CMS</li>
                  <li class="breadcrumb-item active" aria-current="page">Articles</li>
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
                    <h3 class="card-title">Article Management</h3>
                    <div class="card-tools">
                      <button type="button" class="btn btn-tool" data-card-widget="collapse">
                        <i class="bi bi-chevron-up"></i>
                      </button>
                      <button type="button" class="btn btn-tool" data-card-widget="remove">
                        <i class="bi bi-x"></i>
                      </button>
                    </div>
                  </div>
                  <!--end::Card Header-->
                  <!--begin::Card Body-->
                  <div class="card-body">
                    <!--begin::Filters-->
                    <div class="row mb-3">
                      <div class="col-md-3">
                        <select class="form-control">
                          <option value="">All Categories</option>
                          <option value="1">Technology</option>
                          <option value="2">Business</option>
                          <option value="3">Entertainment</option>
                        </select>
                      </div>
                      <div class="col-md-3">
                        <select class="form-control">
                          <option value="">All Tags</option>
                          <option value="1">JavaScript</option>
                          <option value="2">React</option>
                          <option value="3">Node.js</option>
                        </select>
                      </div>
                      <div class="col-md-3">
                        <select class="form-control">
                          <option value="">All Status</option>
                          <option value="draft">Draft</option>
                          <option value="published">Published</option>
                        </select>
                      </div>
                      <div class="col-md-3">
                        <button class="btn btn-primary">Filter</button>
                        <button class="btn btn-success float-end" onclick="window.location.href='article-create.html'">
                          <i class="bi bi-plus"></i> New Article
                        </button>
                      </div>
                    </div>
                    <!--end::Filters-->
                    <!--begin::Table-->
                    <div class="table-responsive">
                      <table class="table table-bordered table-hover">
                        <thead>
                          <tr>
                            <th><input type="checkbox" id="selectAll"></th>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Tags</th>
                            <th>Author</th>
                            <th>Status</th>
                            <th>Created At</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td><input type="checkbox" class="articleCheckbox" value="1"></td>
                            <td>Getting Started with React</td>
                            <td>Technology</td>
                            <td><span class="badge bg-primary">JavaScript</span> <span class="badge bg-primary">React</span></td>
                            <td>John Doe</td>
                            <td><span class="badge bg-success">Published</span></td>
                            <td>2025-01-01</td>
                            <td>
                              <button class="btn btn-sm btn-info">
                                <i class="bi bi-eye"></i> Preview
                              </button>
                              <button class="btn btn-sm btn-warning">
                                <i class="bi bi-pencil"></i> Edit
                              </button>
                              <button class="btn btn-sm btn-danger">
                                <i class="bi bi-trash"></i> Delete
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td><input type="checkbox" class="articleCheckbox" value="2"></td>
                            <td>Node.js Best Practices</td>
                            <td>Technology</td>
                            <td><span class="badge bg-primary">Node.js</span> <span class="badge bg-primary">JavaScript</span></td>
                            <td>Jane Smith</td>
                            <td><span class="badge bg-warning">Draft</span></td>
                            <td>2025-01-02</td>
                            <td>
                              <button class="btn btn-sm btn-info">
                                <i class="bi bi-eye"></i> Preview
                              </button>
                              <button class="btn btn-sm btn-warning">
                                <i class="bi bi-pencil"></i> Edit
                              </button>
                              <button class="btn btn-sm btn-danger">
                                <i class="bi bi-trash"></i> Delete
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <!--end::Table-->
                    <!--begin::Batch Actions-->
                    <div class="row mt-3">
                      <div class="col-md-6">
                        <button class="btn btn-danger" id="batchDelete">
                          <i class="bi bi-trash"></i> Delete Selected
                        </button>
                      </div>
                      <div class="col-md-6">
                        <nav aria-label="Page navigation example">
                          <ul class="pagination float-end">
                            <li class="page-item disabled">
                              <a class="page-link" href="#" tabindex="-1">Previous</a>
                            </li>
                            <li class="page-item active"><a class="page-link" href="#">1</a></li>
                            <li class="page-item"><a class="page-link" href="#">2</a></li>
                            <li class="page-item"><a class="page-link" href="#">3</a></li>
                            <li class="page-item">
                              <a class="page-link" href="#">Next</a>
                            </li>
                          </ul>
                        </nav>
                      </div>
                    </div>
                    <!--end::Batch Actions-->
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
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/01/src/html/pages/cms/articles.astro?astro&type=script&index=0&lang.ts")}
  </body>
  <!--end::Body-->
</html>`;
}, "C:/Users/lyxs/project/adminLTE/01/src/html/pages/cms/articles.astro", void 0);

const $$file = "C:/Users/lyxs/project/adminLTE/01/src/html/pages/cms/articles.astro";
const $$url = "/cms/articles.html";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Articles,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
