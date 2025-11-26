import { c as createComponent, r as renderComponent, m as maybeRenderHead, b as renderScript, d as renderTemplate } from '../../chunks/astro/server_fDjhzvES.mjs';
import 'html-escaper';
import { $ as $$Head, a as $$Scripts } from '../../chunks/_scripts_DTLSutXh.mjs';
import { $ as $$Topbar, a as $$Footer } from '../../chunks/index_CxMNQWYg.mjs';
import { $ as $$Sidenav } from '../../chunks/_sidenav_DrNuprvG.mjs';
export { renderers } from '../../renderers.mjs';

const $$Tags = createComponent(($$result, $$props, $$slots) => {
  const title = "Tags | CMS";
  const path = "../../../dist";
  const mainPage = "cms";
  return renderTemplate`<html lang="en">
  ${renderComponent($$result, "Head", $$Head, { "title": title, "path": path })}
  ${maybeRenderHead()}<body class="hold-transition sidebar-mini">
    <div class="wrapper">
      ${renderComponent($$result, "Sidenav", $$Sidenav, { "mainPage": mainPage })}
      <div class="content-wrapper">
        ${renderComponent($$result, "Topbar", $$Topbar, {})}
        <div class="content">
          <div class="container-fluid">
            <div class="row">
              <div class="col-12">
                <div class="card">
                  <div class="card-header">
                    <h3 class="card-title">Tags Management</h3>
                    <div class="card-tools">
                      <button class="btn btn-primary" data-toggle="modal" data-target="#addTagModal">Add Tag</button>
                      <button class="btn btn-danger" id="deleteSelectedTags">Delete Selected</button>
                    </div>
                  </div>
                  <div class="card-body">
                    <div class="table-responsive">
                      <table id="tagsTable" class="table table-bordered table-hover">
                        <thead>
                          <tr>
                            <th><input type="checkbox" id="selectAllTags"></th>
                            <th>Name</th>
                            <th>Article Count</th>
                            <th>Created At</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          <!-- Tags will be loaded dynamically -->
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        ${renderComponent($$result, "Footer", $$Footer, {})}
      </div>
    </div>

    <!-- Add Tag Modal -->
    <div class="modal fade" id="addTagModal" tabindex="-1" role="dialog" aria-labelledby="addTagModalLabel" aria-hidden="true">
      <div class="modal-dialog" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="addTagModalLabel">Add Tag</h5>
            <button type="button" class="close" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div class="modal-body">
            <form id="addTagForm">
              <div class="form-group">
                <label for="tagName">Name</label>
                <input type="text" class="form-control" id="tagName" placeholder="Enter tag name" required>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
            <button type="button" class="btn btn-primary" id="saveTag">Save Tag</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Edit Tag Modal -->
    <div class="modal fade" id="editTagModal" tabindex="-1" role="dialog" aria-labelledby="editTagModalLabel" aria-hidden="true">
      <div class="modal-dialog" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="editTagModalLabel">Edit Tag</h5>
            <button type="button" class="close" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div class="modal-body">
            <form id="editTagForm">
              <input type="hidden" id="editTagId">
              <div class="form-group">
                <label for="editTagName">Name</label>
                <input type="text" class="form-control" id="editTagName" placeholder="Enter tag name" required>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
            <button type="button" class="btn btn-primary" id="updateTag">Update Tag</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Include the custom JavaScript file for tags page -->
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/02/src/html/pages/cms/tags.astro?astro&type=script&index=0&lang.ts")}
    ${renderComponent($$result, "Scripts", $$Scripts, { "path": path })}
  </body></html>`;
}, "C:/Users/lyxs/project/adminLTE/02/src/html/pages/cms/tags.astro", void 0);

const $$file = "C:/Users/lyxs/project/adminLTE/02/src/html/pages/cms/tags.astro";
const $$url = "/cms/tags.html";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Tags,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
