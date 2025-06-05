#!/usr/bin/env node

import axios from 'axios';

async function testUSMAPI() {
  const clientId = "javi";
  const clientSecret = "f8mR8H1m97AfkIICYRKvIAEqLQRKUoEf";
  const subdomain = "techsupport204082024";
  
  try {
    // Get OAuth token
    console.log('Getting OAuth token...');
    const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
    
    const tokenResponse = await axios.post(
      `https://${subdomain}.alienvault.cloud/api/2.0/oauth/token`,
      'grant_type=client_credentials',
      {
        headers: {
          'Authorization': `Basic ${credentials}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      }
    );
    
    const accessToken = tokenResponse.data.access_token;
    console.log('✓ Got access token');
    
    // Test alarms endpoint
    console.log('\nTesting alarms endpoint...');
    const alarmsResponse = await axios.get(
      `https://${subdomain}.alienvault.cloud/api/2.0/alarms`,
      {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        params: {
          account_name: 'Anywhere',
          page: 0,
          size: 5
        }
      }
    );
    
    console.log('Alarms Response Status:', alarmsResponse.status);
    console.log('Alarms Response Data:');
    console.log(JSON.stringify(alarmsResponse.data, null, 2));
    
    // Test events endpoint
    console.log('\nTesting events endpoint...');
    const eventsResponse = await axios.get(
      `https://${subdomain}.alienvault.cloud/api/2.0/events`,
      {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        params: {
          account_name: 'Anywhere',
          page: 0,
          size: 5
        }
      }
    );
    
    console.log('Events Response Status:', eventsResponse.status);
    console.log('Events Response Data:');
    console.log(JSON.stringify(eventsResponse.data, null, 2));
    
  } catch (error) {
    console.error('Error:', error.response?.status, error.response?.statusText);
    if (error.response?.data) {
      console.error('Response data:', JSON.stringify(error.response.data, null, 2));
    }
  }
}

testUSMAPI(); 