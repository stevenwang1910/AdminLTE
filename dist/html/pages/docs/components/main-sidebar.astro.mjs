import { _ as __astro_tag_component__, c as createVNode, F as Fragment, a as createComponent, r as renderComponent, b as renderHead, d as renderTemplate } from '../../../chunks/astro/server_Cu1lKsQV.mjs';
import 'html-escaper';
import { $ as $$Head } from '../../../chunks/_head_D_237q4_.mjs';
import { $ as $$Topbar, a as $$Footer } from '../../../chunks/index_Q8ozo3Qi.mjs';
import 'clsx';
import { $ as $$Sidenav } from '../../../chunks/_sidenav_C2EDHMnv.mjs';
import { $ as $$Scripts } from '../../../chunks/_scripts_BsCE69SU.mjs';
export { renderers } from '../../../renderers.mjs';

const frontmatter = {};
function _createMdxContent(props) {
  const _components = {
    code: "code",
    h2: "h2",
    p: "p",
    pre: "pre",
    span: "span",
    ...props.components
  };
  return createVNode(Fragment, {
    children: [createVNode(_components.p, {
      children: "The sidebar used in this page to the left provides an example of what your sidebar would look like. Construction of a sidebar:"
    }), "\n", createVNode(_components.pre, {
      class: "astro-code dark-plus",
      style: {
        backgroundColor: "#1E1E1E",
        color: "#D4D4D4",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "html",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A9955"
            },
            children: "<!--begin::Sidebar-->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "<"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "aside"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"app-sidebar bg-body-secondary shadow\""
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " data-bs-theme"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"dark\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A9955"
            },
            children: "  <!--begin::Sidebar Brand-->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "  <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "div"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"sidebar-brand\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A9955"
            },
            children: "    <!--begin::Brand Link-->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "    <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "a"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " href"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"./index.html\""
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"brand-link\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A9955"
            },
            children: "      <!--begin::Brand Image-->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "      <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "img"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: "        src"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"./assets/img/AdminLTELogo.png\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: "        alt"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"AdminLTE Logo\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: "        class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"brand-image opacity-75 shadow\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "      />"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A9955"
            },
            children: "      <!--end::Brand Image-->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A9955"
            },
            children: "      <!--begin::Brand Text-->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "      <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "span"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"brand-text fw-light\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "AdminLTE 4"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "</"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "span"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A9955"
            },
            children: "      <!--end::Brand Text-->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "    </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "a"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A9955"
            },
            children: "    <!--end::Brand Link-->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "  </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "div"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A9955"
            },
            children: "  <!--end::Sidebar Brand-->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A9955"
            },
            children: "  <!--begin::Sidebar Wrapper-->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "  <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "div"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"sidebar-wrapper\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "    <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "nav"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"mt-2\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A9955"
            },
            children: "      <!--begin::Sidebar Menu-->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "      <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "ul"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: "        class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav sidebar-menu flex-column\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: "        data-lte-toggle"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"treeview\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: "        role"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"menu\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: "        data-accordion"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"false\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "      >"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "        <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "li"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-header\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "Nav Header"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "</"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "li"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "        <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "li"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-item\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "          <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "a"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " href"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"./index.html\""
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-link\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "            <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "i"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-icon bi bi-circle-fill\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "></"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "i"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "            <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "p"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "Level 1"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "</"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "p"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "          </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "a"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "        </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "li"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "        <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "li"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-item\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "          <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "a"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " href"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"#\""
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-link\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "            <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "i"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-icon bi bi-circle-fill\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "></"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "i"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "            <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "p"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "              Treeview"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "              <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "i"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-arrow bi bi-chevron-right\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "></"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "i"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "            </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "p"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "          </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "a"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "          <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "ul"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav nav-treeview\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "            <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "li"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-item\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "              <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "a"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " href"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"./index.html\""
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-link\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "                <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "i"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-icon bi bi-circle\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "></"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "i"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "                <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "p"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "                  Level 2 (Badge)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "                  <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "span"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: "                    class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-badge badge text-bg-secondary me-3\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "                  >"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "                    6"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "                  </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "span"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "                </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "p"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "              </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "a"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "            </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "li"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "            <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "li"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-item\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "              <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "a"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " href"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"./index.html\""
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-link\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "                <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "i"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-icon bi bi-circle\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "></"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "i"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "                <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "p"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "Level 2"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "</"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "p"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "              </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "a"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "            </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "li"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "          </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "ul"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "        </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "li"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "        <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "li"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-item\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "          <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "a"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " href"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"./index.html\""
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-link active\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "            <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "i"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-icon bi bi-circle-fill\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "></"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "i"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "            <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "p"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "Level 1 Active"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "</"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "p"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "          </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "a"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "        </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "li"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "        <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "li"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-item menu-open\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "          <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "a"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " href"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"#\""
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-link active\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "            <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "i"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-icon bi bi-circle-fill\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "></"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "i"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "            <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "p"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "              Treeview Menu Open"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "              <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "i"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-arrow bi bi-chevron-right\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "></"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "i"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "            </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "p"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "          </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "a"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "          <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "ul"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav nav-treeview\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "            <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "li"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-item\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "              <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "a"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " href"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"./index.html\""
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-link active\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "                <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "i"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-icon bi bi-circle\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "></"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "i"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "                <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "p"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "Level 2 Active"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "</"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "p"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "              </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "a"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "            </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "li"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "            <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "li"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-item\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "              <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "a"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " href"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"./index.html\""
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-link\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "                <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "i"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"nav-icon bi bi-circle\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "></"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "i"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "                <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "p"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "Level 2"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "</"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "p"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "              </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "a"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "            </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "li"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "          </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "ul"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "        </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "li"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "      </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "ul"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A9955"
            },
            children: "      <!--end::Sidebar Menu-->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "    </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "nav"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "  </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "div"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A9955"
            },
            children: "  <!--end::Sidebar Wrapper-->"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "</"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "aside"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A9955"
            },
            children: "<!--end::Sidebar-->"
          })
        })]
      })
    }), "\n", createVNode(_components.h2, {
      id: "alternate-logo",
      children: "Alternate Logo"
    }), "\n", createVNode(_components.p, {
      children: "You can use two logo images instead of logo with text, you only need to change the markup to this:"
    }), "\n", createVNode(_components.pre, {
      class: "astro-code dark-plus",
      style: {
        backgroundColor: "#1E1E1E",
        color: "#D4D4D4",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "html",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "<"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "div"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"sidebar-brand\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "  <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "a"
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " href"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"./index.html\""
          }), createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: " class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"brand-link logo-switch\""
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "    <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "img"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: "      src"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"./assets/img/AdminLTELogo.png\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: "      alt"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"AdminLTE Logo Small\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: "      class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"brand-image-xl logo-xs opacity-75 shadow\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "    />"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "    <"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "img"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: "      src"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"./assets/img/AdminLTEFullLogo.png\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: "      alt"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"AdminLTE Logo Large\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#9CDCFE"
            },
            children: "      class"
          }), createVNode(_components.span, {
            style: {
              color: "#D4D4D4"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#CE9178"
            },
            children: "\"brand-image-xs logo-xl opacity-75\""
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "    />"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "  </"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "a"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: "</"
          }), createVNode(_components.span, {
            style: {
              color: "#569CD6"
            },
            children: "div"
          }), createVNode(_components.span, {
            style: {
              color: "#808080"
            },
            children: ">"
          })]
        })]
      })
    })]
  });
}
function MDXContent(props = {}) {
  const {wrapper: MDXLayout} = props.components || ({});
  return MDXLayout ? createVNode(MDXLayout, {
    ...props,
    children: createVNode(_createMdxContent, {
      ...props
    })
  }) : _createMdxContent(props);
}
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "C:/Users/lyxs/project/adminLTE/03/src/html/components/docs/components/main-sidebar.mdx";
__astro_tag_component__(Content, 'astro:jsx');

const $$MainSidebar = createComponent(($$result, $$props, $$slots) => {
  const title = "Main Sidebar Component | AdminLTE 4";
  const path = "../../../../dist";
  const mainPage = "components";
  const page = "main-sidebar";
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
                <h3 class="mb-0">Main Sidebar Component</h3>
              </div>
              <div class="col-sm-6">
                <ol class="breadcrumb float-sm-end">
                  <li class="breadcrumb-item"><a href="#">Docs</a></li>
                  <li class="breadcrumb-item active" aria-current="page">
                    Main Sidebar Component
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
            ${renderComponent($$result, "MainSidebar", Content, {})}
          </div>
          <!--end::Container-->
        </div>
        <!--end::App Content-->
      </main>
      <!--end::App Main-->
      ${renderComponent($$result, "Footer", $$Footer, {})}
    </div>
    <!--end::App Wrapper-->
    <!--begin::Script-->
    ${renderComponent($$result, "Scripts", $$Scripts, { "path": path })}
    <!--end::Script-->
  </body><!--end::Body--></html>`;
}, "C:/Users/lyxs/project/adminLTE/03/src/html/pages/docs/components/main-sidebar.astro", void 0);

const $$file = "C:/Users/lyxs/project/adminLTE/03/src/html/pages/docs/components/main-sidebar.astro";
const $$url = "/docs/components/main-sidebar.html";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$MainSidebar,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
