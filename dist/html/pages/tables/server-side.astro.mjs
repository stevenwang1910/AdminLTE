import { a as createComponent, r as renderComponent, i as renderScript, b as renderHead, d as renderTemplate } from '../../chunks/astro/server_Cu1lKsQV.mjs';
import 'html-escaper';
import { $ as $$Head, a as $$Scripts } from '../../chunks/_scripts_C0e3AhIP.mjs';
import { $ as $$Topbar, a as $$Footer } from '../../chunks/index_Q8ozo3Qi.mjs';
import { $ as $$Sidenav } from '../../chunks/_sidenav_MLjAHY-D.mjs';
export { renderers } from '../../renderers.mjs';

const $$ServerSide = createComponent(($$result, $$props, $$slots) => {
  const title = "AdminLTE 4 | Server-Side DataTable";
  const path = "../../../dist";
  const mainPage = "tables";
  const page = "server-side";
  return renderTemplate`<html lang="en">
  <!--begin::Head-->
  <head>
    ${renderComponent($$result, "Head", $$Head, { "title": title, "path": path })}

    <!-- jQuery -->
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=0&lang.ts")}
    <!-- DataTables CSS -->
    <link rel="stylesheet" href="https://cdn.datatables.net/1.13.1/css/dataTables.bootstrap5.min.css">
    <!-- DataTables Buttons CSS -->
    <link rel="stylesheet" href="https://cdn.datatables.net/buttons/2.3.2/css/buttons.bootstrap5.min.css">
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
                <h3 class="mb-0">Server-Side DataTable</h3>
              </div>
              <div class="col-sm-6">
                <ol class="breadcrumb float-sm-end">
                  <li class="breadcrumb-item"><a href="#">Home</a></li>
                  <li class="breadcrumb-item active" aria-current="page">
                    Server-Side DataTable
                  </li>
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
                <div class="card">
                  <div class="card-header">
                    <h3 class="card-title">Server-Side Processing Example</h3>
                    <div class="card-tools">
                      <button type="button" class="btn btn-tool" data-card-widget="collapse">
                        <i class="fas fa-minus"></i>
                      </button>
                      <button type="button" class="btn btn-tool" data-card-widget="remove">
                        <i class="fas fa-times"></i>
                      </button>
                    </div>
                  </div>
                  <!-- /.card-header -->
                  <div class="card-body">
                    <!-- Search Form -->
                    <div class="row mb-3">
                      <div class="col-md-3">
                        <input type="text" id="searchName" class="form-control" placeholder="Search by name">
                      </div>
                      <div class="col-md-3">
                        <input type="text" id="searchEmail" class="form-control" placeholder="Search by email">
                      </div>
                      <div class="col-md-3">
                        <select id="searchRole" class="form-control">
                          <option value="">All Roles</option>
                          <option value="admin">Admin</option>
                          <option value="editor">Editor</option>
                          <option value="user">User</option>
                        </select>
                      </div>
                      <div class="col-md-3">
                        <button id="searchBtn" class="btn btn-primary">Search</button>
                        <button id="resetBtn" class="btn btn-secondary ml-2">Reset</button>
                      </div>
                    </div>

                    <table id="serverSideTable" class="table table-bordered table-striped">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Role</th>
                          <th>Created At</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody></tbody>
                      <tfoot>
                        <tr>
                          <th>ID</th>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Role</th>
                          <th>Created At</th>
                          <th>Actions</th>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                  <!-- /.card-body -->
                </div>
                <!-- /.card -->
              </div>
              <!-- /.col -->
            </div>
            <!-- /.row -->
          </div>
          <!--end::Container-->
        </div>
        <!--end::App Content-->
      </main>
      <!--end::App Main-->
      ${renderComponent($$result, "Footer", $$Footer, { "path": path })}
    </div>
      <!--end::App Wrapper-->


    <!-- jQuery -->
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=1&lang.ts")}
    <!-- DataTables JS -->
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=2&lang.ts")}
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=3&lang.ts")}
    <!-- DataTables Buttons JS -->
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=4&lang.ts")}
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=5&lang.ts")}
    <!-- DataTables Buttons Plugins -->
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=6&lang.ts")}
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=7&lang.ts")}
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=8&lang.ts")}
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=9&lang.ts")}
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=10&lang.ts")}
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=11&lang.ts")}

    <!-- Custom JS for Server-Side Table -->
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=12&lang.ts")}

    <!-- Mock Server-Side API -->
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=13&lang.ts")}

    <!-- AdminLTE JS -->
    ${renderComponent($$result, "Scripts", $$Scripts, { "path": path })}

    <!-- jQuery -->
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=14&lang.ts")}
    <!-- DataTables JS -->
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=15&lang.ts")}
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=16&lang.ts")}
    <!-- DataTables Buttons JS -->
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=17&lang.ts")}
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=18&lang.ts")}
    <!-- DataTables Buttons Plugins -->
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=19&lang.ts")}
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=20&lang.ts")}
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=21&lang.ts")}
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=22&lang.ts")}
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=23&lang.ts")}
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=24&lang.ts")}

    <!-- Mock Server-Side API -->
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=25&lang.ts")}

    <!-- Custom JS for Server-Side Table -->
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro?astro&type=script&index=26&lang.ts")}
  </body>
  <!--end::Body-->
</html>`;
}, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro", void 0);

const $$file = "C:/Users/lyxs/project/adminLTE/03/src/html/pages/tables/server-side.astro";
const $$url = "/tables/server-side.html";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$ServerSide,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
