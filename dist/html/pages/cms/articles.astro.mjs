import { c as createComponent, r as renderComponent, a as renderHead, b as renderScript, d as renderTemplate } from '../../chunks/astro/server_fDjhzvES.mjs';
import 'html-escaper';
import { $ as $$Head, a as $$Scripts } from '../../chunks/_scripts_DTLSutXh.mjs';
import { $ as $$Topbar, a as $$Footer } from '../../chunks/index_CxMNQWYg.mjs';
import { $ as $$Sidenav } from '../../chunks/_sidenav_DrNuprvG.mjs';
export { renderers } from '../../renderers.mjs';

const $$Articles = createComponent(($$result, $$props, $$slots) => {
  const title = "Articles | CMS";
  const path = "../../../dist";
  const mainPage = "cms";
  const page = "articles";
  return renderTemplate`<html lang="en">
  <!--begin::Head-->
  <head>
    ${renderComponent($$result, "Head", $$Head, { "title": title, "path": path })}
    <!-- Additional CSS for CMS -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/summernote@0.8.20/dist/summernote-lite.min.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/cropperjs@1.5.12/dist/cropper.min.css">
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
                <h3 class="mb-0">Articles Management</h3>
              </div>
              <div class="col-sm-6">
                <ol class="breadcrumb float-sm-end">
                  <li class="breadcrumb-item"><a href="#">Home</a></li>
                  <li class="breadcrumb-item"><a href="#">CMS</a></li>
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
              <!--begin::Col-->
              <div class="col-12">
                <div class="card">
                  <!--begin::Card Header-->
                  <div class="card-header">
                    <h3 class="card-title">Articles List</h3>
                    <div class="card-tools">
                      <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#addArticleModal">
                        <i class="bi bi-plus"></i> Add Article
                      </button>
                    </div>
                  </div>
                  <!--end::Card Header-->
                  <!--begin::Card Body-->
                  <div class="card-body">
                    <div class="row mb-3">
                      <div class="col-md-3">
                        <select class="form-select">
                          <option value="">All Categories</option>
                        </select>
                      </div>
                      <div class="col-md-3">
                        <select class="form-select">
                          <option value="">All Tags</option>
                        </select>
                      </div>
                      <div class="col-md-3">
                        <select class="form-select">
                          <option value="">All Status</option>
                          <option value="draft">Draft</option>
                          <option value="published">Published</option>
                        </select>
                      </div>
                    </div>
                    <table id="articlesTable" class="table table-bordered table-hover">
                      <thead>
                        <tr>
                          <th><input type="checkbox" id="selectAllArticles"></th>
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
                        <!-- Article data will be loaded dynamically here -->
                      </tbody>
                    </table>
                  </div>
                  <!--end::Card Body-->
                  <!--begin::Card Footer-->
                  <div class="card-footer">
                    <button type="button" class="btn btn-danger" id="deleteSelectedArticles">
                      <i class="bi bi-trash"></i> Delete Selected
                    </button>
                  </div>
                  <!--end::Card Footer-->
                </div>
                <!--end::Card-->
              </div>
              <!--end::Col-->
            </div>
            <!--end::Row-->
          </div>
          <!--end::Container-->
        </div>
        <!--end::App Content-->
      </main>
      <!--end::App Main-->
      ${renderComponent($$result, "Footer", $$Footer, {})}
    </div>
    <!--end::App Wrapper-->

    <!-- Add Article Modal -->
    <div class="modal fade" id="addArticleModal" tabindex="-1" aria-labelledby="addArticleModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="addArticleModalLabel">Add New Article</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <form id="addArticleForm">
              <div class="row">
                <div class="col-md-8">
                  <div class="mb-3">
                    <label for="articleTitle" class="form-label">Title</label>
                    <input type="text" class="form-control" id="articleTitle" required>
                  </div>
                  <div class="mb-3">
                    <label for="articleContent" class="form-label">Content</label>
                    <textarea id="articleContent" class="form-control" rows="10"></textarea>
                  </div>
                </div>
                <div class="col-md-4">
                  <div class="mb-3">
                    <label for="articleCategory" class="form-label">Category</label>
                    <select class="form-select" id="articleCategory">
                      <option value="">Select Category</option>
                    </select>
                  </div>
                  <div class="mb-3">
                    <label for="articleTags" class="form-label">Tags</label>
                    <input type="text" class="form-control" id="articleTags" placeholder="Enter tags separated by commas">
                  </div>
                  <div class="mb-3">
                    <label for="articleStatus" class="form-label">Status</label>
                    <select class="form-select" id="articleStatus" required>
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                  </div>
                  <div class="mb-3">
                    <label for="articleCover" class="form-label">Cover Image</label>
                    <input type="file" class="form-control" id="articleCover" accept="image/*">
                    <div id="coverPreviewContainer" class="mt-3 d-none">
                      <img id="coverPreview" class="img-fluid" alt="Preview">
                      <button type="button" class="btn btn-sm btn-danger mt-2" id="removeCover">Remove Image</button>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
            <button type="button" class="btn btn-primary" id="saveArticle">Save Article</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Article Preview Modal -->
    <div class="modal fade" id="articlePreviewModal" tabindex="-1" aria-labelledby="articlePreviewModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-xl">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="articlePreviewModalLabel">Article Preview</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <div id="articlePreviewContent">
              <!-- Preview content will be loaded dynamically here -->
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Article Edit Modal -->
    <div class="modal fade" id="editArticleModal" tabindex="-1" aria-labelledby="editArticleModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="editArticleModalLabel">Edit Article</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <form id="editArticleForm">
              <input type="hidden" id="editArticleId">
              <div class="row">
                <div class="col-md-8">
                  <div class="mb-3">
                    <label for="editArticleTitle" class="form-label">Title</label>
                    <input type="text" class="form-control" id="editArticleTitle" required>
                  </div>
                  <div class="mb-3">
                    <label for="editArticleContent" class="form-label">Content</label>
                    <textarea id="editArticleContent" class="form-control" rows="10"></textarea>
                  </div>
                </div>
                <div class="col-md-4">
                  <div class="mb-3">
                    <label for="editArticleCategory" class="form-label">Category</label>
                    <select class="form-select" id="editArticleCategory">
                      <option value="">Select Category</option>
                    </select>
                  </div>
                  <div class="mb-3">
                    <label for="editArticleTags" class="form-label">Tags</label>
                    <input type="text" class="form-control" id="editArticleTags" placeholder="Enter tags separated by commas">
                  </div>
                  <div class="mb-3">
                    <label for="editArticleStatus" class="form-label">Status</label>
                    <select class="form-select" id="editArticleStatus" required>
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                  </div>
                  <div class="mb-3">
                    <label for="editArticleCover" class="form-label">Cover Image</label>
                    <input type="file" class="form-control" id="editArticleCover" accept="image/*">
                    <div id="editCoverPreviewContainer" class="mt-3 d-none">
                      <img id="editCoverPreview" class="img-fluid" alt="Preview">
                      <button type="button" class="btn btn-sm btn-danger mt-2" id="removeEditCover">Remove Image</button>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
            <button type="button" class="btn btn-primary" id="updateArticle">Update Article</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Image Cropper Modal -->
    <div class="modal fade" id="imageCropperModal" tabindex="-1" aria-labelledby="imageCropperModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="imageCropperModalLabel">Crop Cover Image</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <div class="row">
              <div class="col-12">
                <img id="cropperImage" class="img-fluid" alt="Image to crop">
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
            <button type="button" class="btn btn-primary" id="cropImage">Crop & Save</button>
          </div>
        </div>
      </div>
    </div>

    ${renderComponent($$result, "Scripts", $$Scripts, {})}
    <!-- Additional JS for CMS -->
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/02/src/html/pages/cms/articles.astro?astro&type=script&index=0&lang.ts")}
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/02/src/html/pages/cms/articles.astro?astro&type=script&index=1&lang.ts")}
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/02/src/html/pages/cms/articles.astro?astro&type=script&index=2&lang.ts")}
  </body>
  <!--end::Body-->
</html>`;
}, "C:/Users/lyxs/project/adminLTE/02/src/html/pages/cms/articles.astro", void 0);

const $$file = "C:/Users/lyxs/project/adminLTE/02/src/html/pages/cms/articles.astro";
const $$url = "/cms/articles.html";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Articles,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
