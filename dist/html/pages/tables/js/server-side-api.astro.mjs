export { renderers } from '../../../renderers.mjs';

// Mock Server-Side API for DataTable
$(document).ready(function() {
  // Mock data
  const mockData = [];
  for (let i = 1; i <= 1000; i++) {
    mockData.push({
      id: i,
      name: `User ${i}`,
      email: `user${i}@example.com`,
      role: ['admin', 'editor', 'user'][Math.floor(Math.random() * 3)],
      created_at: new Date(Date.now() - Math.floor(Math.random() * 365) * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });
  }

  // Intercept DataTable AJAX request
  $.ajaxSetup({
    beforeSend: function(xhr, settings) {
      if (settings.url === 'data/server-side-data.php') {
        xhr.abort();
        const data = settings.data;
        const params = new URLSearchParams(data);
        const draw = parseInt(params.get('draw'));
        const start = parseInt(params.get('start'));
        const length = parseInt(params.get('length'));
        const search = params.get('search[value]');
        const orderColumn = parseInt(params.get('order[0][column]'));
        const orderDir = params.get('order[0][dir]');
        const searchName = params.get('searchName');
        const searchEmail = params.get('searchEmail');
        const searchRole = params.get('searchRole');

        // Filter data
        let filteredData = [...mockData];
        if (search) {
          filteredData = filteredData.filter(item => {
            return item.name.toLowerCase().includes(search.toLowerCase()) ||
                   item.email.toLowerCase().includes(search.toLowerCase()) ||
                   item.role.toLowerCase().includes(search.toLowerCase());
          });
        }
        if (searchName) {
          filteredData = filteredData.filter(item => item.name.toLowerCase().includes(searchName.toLowerCase()));
        }
        if (searchEmail) {
          filteredData = filteredData.filter(item => item.email.toLowerCase().includes(searchEmail.toLowerCase()));
        }
        if (searchRole) {
          filteredData = filteredData.filter(item => item.role === searchRole);
        }

        // Sort data
        const columns = ['id', 'name', 'email', 'role', 'created_at'];
        const sortColumn = columns[orderColumn];
        filteredData.sort((a, b) => {
          if (a[sortColumn] < b[sortColumn]) return orderDir === 'asc' ? -1 : 1;
          if (a[sortColumn] > b[sortColumn]) return orderDir === 'asc' ? 1 : -1;
          return 0;
        });

        // Paginate data
        const paginatedData = filteredData.slice(start, start + length);

        // Return response
        settings.success({
          draw: draw,
          recordsTotal: mockData.length,
          recordsFiltered: filteredData.length,
          data: paginatedData
        });
        return false;
      }
    }
  });
});

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
