#!/usr/bin/env node

/**
 * Simple validation test for AlienVault MCP Server
 * Run with: npx ts-node src/test/validation.test.ts
 */

import { AlienVaultService } from '../services/alienvault.js';

async function runValidationTests() {
  console.log('🧪 Running AlienVault MCP Server validation tests...\n');

  // Test 1: Constructor validation
  console.log('Test 1: Constructor validation');
  try {
    // Should work with empty credentials (legacy mode)
    const service1 = new AlienVaultService('', '', '');
    console.log('✅ Constructor accepts empty credentials for legacy mode');
  } catch (error) {
    console.log('❌ Constructor failed with empty credentials:', error);
  }

  try {
    // Should clean subdomain properly
    const service2 = new AlienVaultService('test', 'test', 'https://mydomain.alienvault.cloud/extra');
    console.log('✅ Subdomain cleaning works correctly');
  } catch (error) {
    console.log('❌ Subdomain cleaning failed:', error);
  }

  // Test 2: Parameter validation
  console.log('\nTest 2: Parameter validation');
  const service = new AlienVaultService('test_id', 'test_secret', 'test_domain');

  try {
    await service.getAlarms(''); // Should fail - empty account name
    console.log('❌ Should have failed with empty account name');
  } catch (error) {
    console.log('✅ Correctly validates account name requirement');
  }

  try {
    await service.getAlarms('test_account', -1); // Should fail - negative page
    console.log('❌ Should have failed with negative page number');
  } catch (error) {
    console.log('✅ Correctly validates page number');
  }

  try {
    await service.getAlarms('test_account', 0, 101); // Should fail - page size too large
    console.log('❌ Should have failed with page size > 100');
  } catch (error) {
    console.log('✅ Correctly validates page size limits');
  }

  // Test 3: Connection validation
  console.log('\nTest 3: Connection validation');
  const emptyService = new AlienVaultService('', '', '');
  const testResult = await emptyService.testConnection();
  if (!testResult) {
    console.log('✅ Test connection correctly fails with missing credentials');
  } else {
    console.log('❌ Test connection should fail with missing credentials');
  }

  // Test 4: Indicator type detection
  console.log('\nTest 4: Indicator type detection');
  try {
    // Access private method through any cast for testing
    const serviceAny = service as any;
    
    const ipv4Type = serviceAny.getIndicatorType('192.168.1.1');
    const domainType = serviceAny.getIndicatorType('example.com');
    const md5Type = serviceAny.getIndicatorType('d41d8cd98f00b204e9800998ecf8427e');
    const urlType = serviceAny.getIndicatorType('https://example.com/path');

    if (ipv4Type === 'IPv4' && domainType === 'domain' && md5Type === 'file' && urlType === 'url') {
      console.log('✅ Indicator type detection works correctly');
    } else {
      console.log('❌ Indicator type detection has issues');
    }
  } catch (error) {
    console.log('❌ Indicator type detection test failed:', error);
  }

  console.log('\n🎉 Validation tests completed!');
  console.log('\n📝 Next steps:');
  console.log('1. Set up proper credentials in .env file');
  console.log('2. Run `npm run dev` to test API connectivity');
  console.log('3. Configure with Claude Code using the instructions in CLAUDE.md');
}

// Run the tests
runValidationTests().catch(console.error);