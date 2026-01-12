// Mock server-side API for DataTables
// This simulates a server that returns paginated data

// Mock data set
const mockData = Array.from({ length: 1000 }, (_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  role: i % 3 === 0 ? 'Admin' : i % 3 === 1 ? 'Editor' : 'User',
  status: i % 2 === 0 ? 'Active' : 'Inactive',
  created_at: new Date(Date.now() - i * 86400000).toISOString().split('T')[0]
}));

// Function to handle server-side processing
function handleServerSideRequest(params, callback) {
  // Extract parameters from DataTables request
  const { draw, start, length, search, order, columns, customSearch } = params;
  
  // Filter data based on search term
  let filteredData = [...mockData];
  
  // Apply global search if provided
  if (search.value) {
    const searchTerm = search.value.toLowerCase();
    filteredData = filteredData.filter(row => 
      Object.values(row).some(value => 
        value.toString().toLowerCase().includes(searchTerm)
      )
    );
  }
  
  // Apply custom search criteria if provided
  if (customSearch) {
    const { name, email, role } = customSearch;
    
    if (name) {
      filteredData = filteredData.filter(row => 
        row.name.toLowerCase().includes(name)
      );
    }
    
    if (email) {
      filteredData = filteredData.filter(row => 
        row.email.toLowerCase().includes(email)
      );
    }
    
    if (role) {
      filteredData = filteredData.filter(row => 
        row.role.toLowerCase().includes(role)
      );
    }
  }
  
  // Sort data based on order parameter
  if (order.length > 0) {
    const { column, dir } = order[0];
    const columnName = columns[column].data;
    filteredData.sort((a, b) => {
      const valA = a[columnName];
      const valB = b[columnName];
      
      if (typeof valA === 'string' && typeof valB === 'string') {
        return dir === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      
      return dir === 'asc' ? valA - valB : valB - valA;
    });
  }
  
  // Paginate data
  const paginatedData = filteredData.slice(start, start + length);
  
  // Prepare response
  const response = {
    draw,
    recordsTotal: mockData.length,
    recordsFiltered: filteredData.length,
    data: paginatedData
  };
  
  // Simulate network delay
  setTimeout(() => callback(response), 100);
}

// Export the function for use in DataTables
if (typeof module !== 'undefined' && module.exports) {
  module.exports = handleServerSideRequest;
} else {
  window.handleServerSideRequest = handleServerSideRequest;
}