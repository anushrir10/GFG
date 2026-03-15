const axios = require('axios');

async function testAuth() {
    try {
        console.log('Testing Registration...');
        const regRes = await axios.post('http://localhost:5000/api/auth/register', {
            name: 'Test User',
            email: 'test@test.com',
            password: 'password123'
        });
        console.log('Registration Success:', regRes.status);

        console.log('Testing Login...');
        const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
            email: 'test@test.com',
            password: 'password123',
            githubUrl: 'https://github.com/test'
        });
        console.log('Login Success:', loginRes.status);
        console.log('User data:', loginRes.data.user);
        process.exit(0);
    } catch (err) {
        console.error('Test Failed:');
        if (err.response) {
            console.error('Status:', err.response.status);
            console.error('Data:', err.response.data);
        } else {
            console.error('Error:', err.message);
        }
        process.exit(1);
    }
}

testAuth();
