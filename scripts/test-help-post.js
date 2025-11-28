const fetch = require('node-fetch');

async function testHelpPost() {
  try {
    const response = await fetch('http://localhost:3001/api/help', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: "Test User",
        email: "test@example.com",
        phone: "1234567890",
        category: "admission",
        subject: "Test Query",
        message: "This is a test query"
      }),
    });

    const result = await response.json();
    console.log('Response:', result);
  } catch (error) {
    console.error('Error:', error);
  }
}

testHelpPost();