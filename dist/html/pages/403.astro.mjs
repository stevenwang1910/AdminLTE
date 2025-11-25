import { c as createComponent, a as addAttribute, r as renderHead, b as renderScript, d as renderTemplate } from '../chunks/astro/server_BcPHT5rb.mjs';
import 'html-escaper';
import 'clsx';
export { renderers } from '../renderers.mjs';

const $$403 = createComponent(($$result, $$props, $$slots) => {
  const title = "AdminLTE 4 | 403 Forbidden";
  const description = "AdminLTE 4 403 Forbidden page";
  return renderTemplate`<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description"${addAttribute(description, "content")}>
    <meta name="author" content="AdminLTE.io">
    <title>${title}</title>

    <!-- Google Font: Source Sans Pro -->
    <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Source+Sans+Pro:300,400,400i,700&display=fallback">
    <!-- Font Awesome -->
    <link rel="stylesheet" href="../plugins/fontawesome-free/css/all.min.css">
    <!-- icheck bootstrap -->
    <link rel="stylesheet" href="../plugins/icheck-bootstrap/icheck-bootstrap.min.css">
    <!-- Theme style -->
    <link rel="stylesheet" href="../dist/css/adminlte.min.css">
  ${renderHead()}</head>
  <body class="hold-transition login-page">
    <div class="login-box">
      <div class="card card-outline card-danger">
        <div class="card-header text-center">
          <a href="../index.html" class="h1"><b>Admin</b>LTE</a>
        </div>
        <div class="card-body">
          <p class="login-box-msg">403 - Forbidden</p>
          <p class="text-center">
            <i class="fas fa-exclamation-triangle fa-5x text-danger mb-3"></i>
          </p>
          <p class="text-center">
            You do not have permission to access this page.
          </p>
          <p class="text-center">
            Please contact your administrator if you believe this is an error.
          </p>
          <div class="row">
            <div class="col-12">
              <a href="../index.html" class="btn btn-primary btn-block">
                <i class="fas fa-home mr-2"></i> Return to Dashboard
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- jQuery -->
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/02/src/html/pages/403.astro?astro&type=script&index=0&lang.ts")}
    <!-- Bootstrap 4 -->
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/02/src/html/pages/403.astro?astro&type=script&index=1&lang.ts")}
    <!-- AdminLTE App -->
    ${renderScript($$result, "C:/Users/lyxs/project/adminLTE/02/src/html/pages/403.astro?astro&type=script&index=2&lang.ts")}
  </body>
</html>`;
}, "C:/Users/lyxs/project/adminLTE/02/src/html/pages/403.astro", void 0);

const $$file = "C:/Users/lyxs/project/adminLTE/02/src/html/pages/403.astro";
const $$url = "/403.html";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$403,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
