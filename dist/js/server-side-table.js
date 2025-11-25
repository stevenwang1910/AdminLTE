// Server-side DataTable initialization
$(function () {
  // Store search criteria
  let searchCriteria = {
    name: '',
    email: '',
    role: ''
  };
  
  const table = $('#serverSideTable').DataTable({
    processing: true,
    serverSide: true,
    ajax: function (data, callback, settings) {
      // Add custom search criteria to the data object
      data.customSearch = searchCriteria;
      // Call our mock server-side API
      handleServerSideRequest(data, callback);
    },
    columns: [
      { data: 'id' },
      { data: 'name' },
      { data: 'email' },
      { data: 'role' },
      { data: 'created_at' },
      { 
        data: null, 
        render: function (data, type, row) {
          return '<button class="btn btn-sm btn-primary">Edit</button> <button class="btn btn-sm btn-danger">Delete</button>';
        }
      }
    ],
    responsive: true,
    lengthChange: false,
    autoWidth: false,
    buttons: [
      { extend: 'copy', text: 'Copy' },
      { extend: 'csv', text: 'CSV' },
      { extend: 'excel', text: 'Excel' },
      { extend: 'pdf', text: 'PDF' },
      { extend: 'print', text: 'Print' },
      { extend: 'colvis', text: 'Column Visibility' }
    ],
    language: {
      processing: 'Processing...',
      emptyTable: 'No data available in table',
      info: 'Showing _START_ to _END_ of _TOTAL_ entries',
      infoEmpty: 'Showing 0 to 0 of 0 entries',
      infoFiltered: '(filtered from _MAX_ total entries)',
      lengthMenu: 'Show _MENU_ entries',
      search: 'Search:',
      zeroRecords: 'No matching records found',
      paginate: {
        first: 'First',
        last: 'Last',
        next: 'Next',
        previous: 'Previous'
      }
    }
  });

  // Add custom search button functionality
  $('#searchBtn').on('click', function () {
    // Update search criteria
    searchCriteria = {
      name: $('#searchName').val().toLowerCase(),
      email: $('#searchEmail').val().toLowerCase(),
      role: $('#searchRole').val().toLowerCase()
    };
    
    // Redraw the table to trigger a new server-side request
    table.draw();
  });

  // Add reset button functionality
  $('#resetBtn').on('click', function () {
    // Clear search inputs
    $('#searchName').val('');
    $('#searchEmail').val('');
    $('#searchRole').val('');
    
    // Reset search criteria
    searchCriteria = {
      name: '',
      email: '',
      role: ''
    };
    
    // Redraw the table to trigger a new server-side request
    table.draw();
  });

  // Append buttons to the specified container
  table.buttons().container().appendTo('#serverSideTable_wrapper .col-md-6:eq(0)');

  // Treeview is no longer available in AdminLTE 4.x

  // AdminLTE layout.fix() is no longer available in AdminLTE 4.x

  // Initialize tooltips
  $('[data-bs-toggle="tooltip"]').tooltip();

  // Initialize popovers
  $('[data-bs-toggle="popover"]').popover();
});