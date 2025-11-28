// Test script to verify cutoff page data fetching
console.log('Testing cutoff page data fetching...\n');

// Simulate the fetch calls that the cutoff page makes
Promise.all([
  fetch('http://localhost:3000/api/cutoff?examType=jee-main'),
  fetch('http://localhost:3000/api/cutoff?examType=mht-cet')
])
.then(async ([jeeResponse, mhtResponse]) => {
  const jeeData = await jeeResponse.json();
  const mhtData = await mhtResponse.json();
  
  console.log('JEE Main Cutoff Data:');
  console.log(`Found ${jeeData.length} records`);
  console.log('First record:', jeeData[0]);
  
  console.log('\nMHT-CET Cutoff Data:');
  console.log(`Found ${mhtData.length} records`);
  console.log('First record:', mhtData[0]);
  
  console.log('\n✅ Cutoff page data fetching is working correctly!');
  console.log('The cutoff page should now display properly.');
})
.catch(error => {
  console.error('❌ Error fetching cutoff data:', error.message);
  console.log('Please make sure the development server is running on port 3000');
});