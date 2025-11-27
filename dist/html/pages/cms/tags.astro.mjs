import { c as createComponent, a as createAstro, r as renderComponent, b as renderHead, d as addAttribute, e as renderScript, f as renderTemplate } from '../../chunks/astro/server_Df_k83xy.mjs';
import 'html-escaper';
import { $ as $$Head, a as $$Scripts } from '../../chunks/_scripts_D0ss3Iwn.mjs';
import { $ as $$Topbar, a as $$Footer } from '../../chunks/index_BHITk8H3.mjs';
import { $ as $$Sidenav } from '../../chunks/_sidenav_Duz1TrIv.mjs';
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro();
const $$Tags = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Tags;
  const title = "AdminLTE v4 | CMS Tags";
  const path = "../../dist";
  const mainPage = "cms";
  const page = "tags";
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
                <h3 class="mb-0">Tags</h3>
              </div>
              <div class="col-sm-6">
                <ol class="breadcrumb float-sm-end">
                  <li class="breadcrumb-item"><a${addAttribute(htmlPath + "/index.html", "href")}>Home</a></li>
                  <li class="breadcrumb-item">CMS</li>
                  <li class="breadcrumb-item active" aria-current="page">Tags</li>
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
                    <h3 class="card-title">Tag Management</h3>
                    <div class="card-tools">
                      <button type="button" class="btn btn-tool" data-card-widget="collapse">
                        <i class="bi bi-chevron-up"></i>
                      </button>
                      <button type="button" class="btn btn-tool" data-card-widget="remove">
                        <i class="bi bi-x"></i>
                      </button>
                      <button class="btn btn-success ml-2" onclick="openCreateModal()">
                        <i class="bi bi-plus"></i> New Tag
                      </button>
                    </div>
                  </div>
                  <!--end::Card Header-->
                  <!--begin::Card Body-->
                  <div class="card-body">
                    <!--begin::Tag List-->
                    <div class="row">
                      <div class="col-md-6">
                        <input type="text" class="form-control mb-3" placeholder="Search tags...">
                      </div>
                    </div>
                    <div class="table-responsive">
                      <table class="table table-bordered table-hover">
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Created At</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>1</td>
                            <td>JavaScript</td>
                            <td>2025-01-01</td>
                            <td>
                              <button class="btn btn-sm btn-info" onclick="openEditModal(1)">
                                <i class="bi bi-pencil"></i> Edit
                              </button>
                              <button class="btn btn-sm btn-danger" onclick="deleteTag(1)">
                                <i class="bi bi-trash"></i> Delete
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>2</td>
                            <td>React</td>
                            <td>2025-01-02</td>
                            <td>
                              <button class="btn btn-sm btn-info" onclick="openEditModal(2)">
                                <i class="bi bi-pencil"></i> Edit
                              </button>
                              <button class="btn btn-sm btn-danger" onclick="deleteTag(2)">
                                <i class="bi bi-trash"></i> Delete
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>3</td>
                            <td>Node.js</td>
                            <td>2025-01-03</td>
                            <td>
                              <button class="btn btn-sm btn-info" onclick="openEditModal(3)">
                                <i class="bi bi-pencil"></i> Edit
                              </button>
                              <button class="btn btn-sm btn-danger" onclick="deleteTag(3)">
                                <i class="bi bi-trash"></i> Delete
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>4</td>
                            <td>HTML</td>
                            <td>2025-01-04</td>
                            <td>
                              <button class="btn btn-sm btn-info" onclick="openEditModal(4)">
                                <i class="bi bi-pencil"></i> Edit
                              </button>
                              <button class="btn btn-sm btn-danger" onclick="deleteTag(4)">
                                <i class="bi bi-trash"></i> Delete
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>5</td>
                            <td>CSS</td>
                            <td>2025-01-05</td>
                            <td>
                              <button class="btn btn-sm btn-info" onclick="openEditModal(5)">
                                <i class="bi bi-pencil"></i> Edit
                              </button>
                              <button class="btn btn-sm btn-danger" onclick="deleteTag(5)">
                                <i class="bi bi-trash"></i> Delete
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <!--end::Tag List-->
                    <!--begin::Pagination-->
                    <div class="row mt-3">
                      <div class="col-md-12">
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
                    <!--end::Pagination-->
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
    <!--begin::Tag Modal-->
    <div class="modal fade" id="tagModal" tabindex="-1" role="dialog" aria-labelledby="tagModalLabel" aria-hidden="true">
      <div class="modal-dialog" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="tagModalLabel">Create Tag</h5>
            <button type="button" class="close" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div class="modal-body">
            <form id="tagForm">
              <input type="hidden" id="tagId">
              <div class="form-group">
                <label for="tagName">Tag Name</label>
                <input type="text" class="form-control" id="tagName" placeholder="Enter tag name" required>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
            <button type="button" class="btn btn-primary" onclick="saveTag()">Save</button>
          </div>
        </div>
      </div>
    </div>
    <!--end::Tag Modal-->
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/01/src/html/pages/cms/tags.astro?astro&type=script&index=0&lang.ts")}
  </body>
  <!--end::Body-->
</html>`;
}, "C:/Users/lyxs/project/adminLTE/01/src/html/pages/cms/tags.astro", void 0);

const $$file = "C:/Users/lyxs/project/adminLTE/01/src/html/pages/cms/tags.astro";
const $$url = "/cms/tags.html";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Tags,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
