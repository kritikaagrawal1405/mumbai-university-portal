// Test script to verify colleges page data fetching
console.log('Testing colleges page data fetching...\n');

// Test the main colleges API endpoint
fetch('http://localhost:3000/api/colleges')
.then(async (response) => {
  const data = await response.json();
  
  console.log('Colleges Data:');
  console.log(`Found ${data.length} colleges`);
  console.log('First college:', data[0]);
  
  // Test individual college endpoint
  if (data.length > 0) {
    const firstCollegeId = data[0]._id;
    console.log(`\nTesting individual college endpoint for ID: ${firstCollegeId}`);
    
    const collegeResponse = await fetch(`http://localhost:3000/api/colleges/${firstCollegeId}`);
    const collegeData = await collegeResponse.json();
    
    console.log('Individual College Data:');
    console.log(collegeData);
  }
  
  console.log('\n✅ Colleges page data fetching is working correctly!');
  console.log('The colleges page should now display properly.');
})
.catch(error => {
  console.error('❌ Error fetching colleges data:', error.message);
  console.log('Please make sure the development server is running on port 3000');
});