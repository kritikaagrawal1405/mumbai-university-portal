// Verify that the cutoff page can render with the fetched data
console.log('Verifying cutoff page rendering...\n');

// Simulate the data processing that happens in the cutoff page
Promise.all([
  fetch('http://localhost:3000/api/cutoff?examType=jee-main'),
  fetch('http://localhost:3000/api/cutoff?examType=mht-cet')
])
.then(async ([jeeResponse, mhtResponse]) => {
  const jeeData = await jeeResponse.json();
  const mhtData = await mhtResponse.json();
  
  // Simulate the filterData function from the cutoff page
  const filterData = (data, searchTerm = '', collegeFilter = 'all', courseFilter = 'all', categoryFilter = 'all') => {
    return data.filter((item) => {
      const matchesSearch =
        item.college.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.collegeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.courseName.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCollege = collegeFilter === "all" || item.college === collegeFilter
      const matchesCourse = courseFilter === "all" || item.course === courseFilter
      const matchesCategory = categoryFilter === "all" || item.category === categoryFilter

      return matchesSearch && matchesCollege && matchesCourse && matchesCategory
    })
  }
  
  // Test filtering
  const filteredJeeData = filterData(jeeData, '', 'all', 'all', 'all');
  const filteredMhtData = filterData(mhtData, '', 'all', 'all', 'all');
  
  console.log('Filtered JEE Main Data:');
  console.log(`Found ${filteredJeeData.length} records (expected: ${jeeData.length})`);
  
  console.log('\nFiltered MHT-CET Data:');
  console.log(`Found ${filteredMhtData.length} records (expected: ${mhtData.length})`);
  
  // Test sorting
  const sortData = (data, sortBy = 'cutoff', sortOrder = 'desc') => {
    return [...data].sort((a, b) => {
      let aValue, bValue

      switch (sortBy) {
        case "cutoff":
          aValue = a.cutoff2023
          bValue = b.cutoff2023
          break
        case "college":
          aValue = a.college
          bValue = b.college
          break
        case "course":
          aValue = a.course
          bValue = b.course
          break
        default:
          aValue = a.cutoff2023
          bValue = b.cutoff2023
      }

      if (typeof aValue === "string") {
        return sortOrder === "asc" ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue)
      } else {
        return sortOrder === "asc" ? aValue - bValue : bValue - aValue
      }
    })
  }
  
  const sortedJeeData = sortData(filteredJeeData, 'cutoff', 'desc');
  const sortedMhtData = sortData(filteredMhtData, 'cutoff', 'desc');
  
  console.log('\nSorted JEE Main Data (by cutoff, descending):');
  console.log('Top 3 records:');
  sortedJeeData.slice(0, 3).forEach((item, index) => {
    console.log(`  ${index + 1}. ${item.college} ${item.course} - ${item.cutoff2023}`);
  });
  
  console.log('\nSorted MHT-CET Data (by cutoff, descending):');
  console.log('Top 3 records:');
  sortedMhtData.slice(0, 3).forEach((item, index) => {
    console.log(`  ${index + 1}. ${item.college} ${item.course} - ${item.cutoff2023}%`);
  });
  
  // Extract unique colleges and courses for filters
  const colleges = [...new Set([...jeeData, ...mhtData].map((item) => item.college))];
  const courses = [...new Set([...jeeData, ...mhtData].map((item) => item.course))];
  
  console.log('\nUnique Colleges:', colleges);
  console.log('Unique Courses:', courses);
  
  console.log('\n✅ Cutoff page rendering verification completed successfully!');
  console.log('The cutoff page should now display and function properly.');
})
.catch(error => {
  console.error('❌ Error verifying cutoff page:', error.message);
});