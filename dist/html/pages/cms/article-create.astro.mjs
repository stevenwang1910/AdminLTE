import { c as createComponent, a as createAstro, r as renderComponent, b as renderHead, d as addAttribute, e as renderScript, f as renderTemplate } from '../../chunks/astro/server_Df_k83xy.mjs';
import 'html-escaper';
import { $ as $$Head, a as $$Scripts } from '../../chunks/_scripts_D0ss3Iwn.mjs';
import { $ as $$Topbar, a as $$Footer } from '../../chunks/index_BHITk8H3.mjs';
import { $ as $$Sidenav } from '../../chunks/_sidenav_Duz1TrIv.mjs';
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro();
const $$ArticleCreate = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$ArticleCreate;
  const title = "AdminLTE v4 | Create Article";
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
    <!-- Summernote CSS -->
    <link href="https://cdn.jsdelivr.net/npm/summernote@0.8.18/dist/summernote-bs4.min.css" rel="stylesheet">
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
                <h3 class="mb-0">Create Article</h3>
              </div>
              <div class="col-sm-6">
                <ol class="breadcrumb float-sm-end">
                  <li class="breadcrumb-item"><a${addAttribute(htmlPath + "/index.html", "href")}>Home</a></li>
                  <li class="breadcrumb-item">CMS</li>
                  <li class="breadcrumb-item"><a${addAttribute(htmlPath + "/cms/articles.html", "href")}>Articles</a></li>
                  <li class="breadcrumb-item active" aria-current="page">Create</li>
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
                    <h3 class="card-title">Article Details</h3>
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
                    <form id="articleForm">
                      <!--begin::Title-->
                      <div class="form-group mb-3">
                        <label for="title">Title</label>
                        <input type="text" class="form-control" id="title" placeholder="Enter article title" required>
                      </div>
                      <!--end::Title-->
                      <!--begin::Category-->
                      <div class="form-group mb-3">
                        <label for="category">Category</label>
                        <select class="form-control" id="category" required>
                          <option value="">Select category</option>
                          <option value="1">Technology</option>
                          <option value="2">Business</option>
                          <option value="3">Entertainment</option>
                        </select>
                      </div>
                      <!--end::Category-->
                      <!--begin::Tags-->
                      <div class="form-group mb-3">
                        <label for="tags">Tags</label>
                        <select class="form-control" id="tags" multiple required>
                          <option value="1">JavaScript</option>
                          <option value="2">React</option>
                          <option value="3">Node.js</option>
                          <option value="4">HTML</option>
                          <option value="5">CSS</option>
                        </select>
                      </div>
                      <!--end::Tags-->
                      <!--begin::Cover Image-->
                      <div class="form-group mb-3">
                        <label for="coverImage">Cover Image</label>
                        <div class="input-group">
                          <div class="custom-file">
                            <input type="file" class="custom-file-input" id="coverImage" accept="image/*">
                            <label class="custom-file-label" for="coverImage">Choose file</label>
                          </div>
                        </div>
                        <div id="imagePreview" class="mt-3" style="display: none;">
                          <img src="" alt="Cover Image Preview" class="img-fluid" style="max-height: 300px;">
                        </div>
                      </div>
                      <!--end::Cover Image-->
                      <!--begin::Content-->
                      <div class="form-group mb-3">
                        <label for="content">Content</label>
                        <textarea class="form-control" id="content" rows="10" required></textarea>
                      </div>
                      <!--end::Content-->
                      <!--begin::Status-->
                      <div class="form-group mb-3">
                        <label for="status">Status</label>
                        <select class="form-control" id="status" required>
                          <option value="draft">Draft</option>
                          <option value="published">Published</option>
                        </select>
                      </div>
                      <!--end::Status-->
                      <!--begin::Actions-->
                      <div class="form-group">
                        <button type="submit" class="btn btn-primary">Save</button>
                        <button type="button" class="btn btn-secondary" onclick="window.location.href='articles.html'">Cancel</button>
                      </div>
                      <!--end::Actions-->
                    </form>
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
    <!-- Summernote JS -->
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/01/src/html/pages/cms/article-create.astro?astro&type=script&index=0&lang.ts")}
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/01/src/html/pages/cms/article-create.astro?astro&type=script&index=1&lang.ts")}
  </body>
  <!--end::Body-->
</html>`;
}, "C:/Users/lyxs/project/adminLTE/01/src/html/pages/cms/article-create.astro", void 0);

const $$file = "C:/Users/lyxs/project/adminLTE/01/src/html/pages/cms/article-create.astro";
const $$url = "/cms/article-create.html";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$ArticleCreate,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
