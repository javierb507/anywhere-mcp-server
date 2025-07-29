🧪 Starting Advanced Query Validation Tests

🔐 Testing API authentication...
✅ Authentication successful

📚 Testing query examples retrieval...
   ✅ Retrieved 1 examples

🔍 Running syntax validation tests...

🔍 Validating syntax: Basic Security Event Query
   ✅ Expected valid: true, Got: true

🔍 Validating syntax: Failed Login Detection
   ✅ Expected valid: true, Got: true

🔍 Validating syntax: Geographic Anomaly Detection
   ✅ Expected valid: true, Got: true

🔍 Validating syntax: Basic PPL Log Analysis
   ✅ Expected valid: true, Got: true

🔍 Validating syntax: PPL Failed Login Analysis
   ✅ Expected valid: true, Got: true

🔍 Validating syntax: Invalid SQL - Missing FROM
   ✅ Expected valid: false, Got: false
   Errors: SQL queries must include a FROM clause
   Warnings: Consider adding LIMIT clause to prevent large result sets

🔍 Validating syntax: Invalid PPL - Missing Source
   ✅ Expected valid: false, Got: false
   Errors: PPL queries must include a source parameter

🔍 Validating syntax: Security Risk - DROP Statement
   ✅ Expected valid: false, Got: false
   Errors: DDL/DML operations are not allowed in queries
   Warnings: Using SELECT * may impact performance - specify columns explicitly, Consider adding LIMIT clause to prevent large result sets

🚀 Running query execution tests...

🚀 Executing query: Basic Security Event Query
   ❌ Execution error: Failed to execute advanced query: Request failed with status code 500

🚀 Executing query: Failed Login Detection
   ❌ Execution error: Failed to execute advanced query: Request failed with status code 500

🚀 Executing query: Geographic Anomaly Detection
   ❌ Execution error: Failed to execute advanced query: Request failed with status code 500

🚀 Executing query: Basic PPL Log Analysis
   ❌ Execution error: Failed to execute advanced query: [
  {
    "code": "invalid_type",
    "expected": "array",
    "received": "undefined",
    "path": [
      "schema"
    ],
    "message": "Required"
  },
  {
    "code": "invalid_type",
    "expected": "number",
    "received": "undefined",
    "path": [
      "total"
    ],
    "message": "Required"
  },
  {
    "code": "invalid_type",
    "expected": "array",
    "received": "undefined",
    "path": [
      "datarows"
    ],
    "message": "Required"
  },
  {
    "code": "invalid_type",
    "expected": "number",
    "received": "undefined",
    "path": [
      "size"
    ],
    "message": "Required"
  },
  {
    "code": "invalid_type",
    "expected": "object",
    "received": "string",
    "path": [
      "error"
    ],
    "message": "Expected object, received string"
  },
  {
    "code": "invalid_type",
    "expected": "number",
    "received": "undefined",
    "path": [
      "status"
    ],
    "message": "Required"
  },
  {
    "code": "invalid_type",
    "expected": "string",
    "received": "undefined",
    "path": [
      "results_id"
    ],
    "message": "Required"
  }
]

🚀 Executing query: PPL Failed Login Analysis
   ❌ Execution error: Failed to execute advanced query: [
  {
    "code": "invalid_type",
    "expected": "array",
    "received": "undefined",
    "path": [
      "schema"
    ],
    "message": "Required"
  },
  {
    "code": "invalid_type",
    "expected": "number",
    "received": "undefined",
    "path": [
      "total"
    ],
    "message": "Required"
  },
  {
    "code": "invalid_type",
    "expected": "array",
    "received": "undefined",
    "path": [
      "datarows"
    ],
    "message": "Required"
  },
  {
    "code": "invalid_type",
    "expected": "number",
    "received": "undefined",
    "path": [
      "size"
    ],
    "message": "Required"
  },
  {
    "code": "invalid_type",
    "expected": "object",
    "received": "string",
    "path": [
      "error"
    ],
    "message": "Expected object, received string"
  },
  {
    "code": "invalid_type",
    "expected": "number",
    "received": "undefined",
    "path": [
      "status"
    ],
    "message": "Required"
  },
  {
    "code": "invalid_type",
    "expected": "string",
    "received": "undefined",
    "path": [
      "results_id"
    ],
    "message": "Required"
  }
]

📋 Test Summary
==================================================
Total Tests: 14
Passed: 9
Failed: 5
Pass Rate: 64.3%

❌ Failed Tests:
  - Execution: Basic Security Event Query: Failed to execute advanced query: Request failed with status code 500
  - Execution: Failed Login Detection: Failed to execute advanced query: Request failed with status code 500
  - Execution: Geographic Anomaly Detection: Failed to execute advanced query: Request failed with status code 500
  - Execution: Basic PPL Log Analysis: Failed to execute advanced query: [
  {
    "code": "invalid_type",
    "expected": "array",
    "received": "undefined",
    "path": [
      "schema"
    ],
    "message": "Required"
  },
  {
    "code": "invalid_type",
    "expected": "number",
    "received": "undefined",
    "path": [
      "total"
    ],
    "message": "Required"
  },
  {
    "code": "invalid_type",
    "expected": "array",
    "received": "undefined",
    "path": [
      "datarows"
    ],
    "message": "Required"
  },
  {
    "code": "invalid_type",
    "expected": "number",
    "received": "undefined",
    "path": [
      "size"
    ],
    "message": "Required"
  },
  {
    "code": "invalid_type",
    "expected": "object",
    "received": "string",
    "path": [
      "error"
    ],
    "message": "Expected object, received string"
  },
  {
    "code": "invalid_type",
    "expected": "number",
    "received": "undefined",
    "path": [
      "status"
    ],
    "message": "Required"
  },
  {
    "code": "invalid_type",
    "expected": "string",
    "received": "undefined",
    "path": [
      "results_id"
    ],
    "message": "Required"
  }
]
  - Execution: PPL Failed Login Analysis: Failed to execute advanced query: [
  {
    "code": "invalid_type",
    "expected": "array",
    "received": "undefined",
    "path": [
      "schema"
    ],
    "message": "Required"
  },
  {
    "code": "invalid_type",
    "expected": "number",
    "received": "undefined",
    "path": [
      "total"
    ],
    "message": "Required"
  },
  {
    "code": "invalid_type",
    "expected": "array",
    "received": "undefined",
    "path": [
      "datarows"
    ],
    "message": "Required"
  },
  {
    "code": "invalid_type",
    "expected": "number",
    "received": "undefined",
    "path": [
      "size"
    ],
    "message": "Required"
  },
  {
    "code": "invalid_type",
    "expected": "object",
    "received": "string",
    "path": [
      "error"
    ],
    "message": "Expected object, received string"
  },
  {
    "code": "invalid_type",
    "expected": "number",
    "received": "undefined",
    "path": [
      "status"
    ],
    "message": "Required"
  },
  {
    "code": "invalid_type",
    "expected": "string",
    "received": "undefined",
    "path": [
      "results_id"
    ],
    "message": "Required"
  }
]

Average Execution Time: 477ms
⚠️  Advanced Query system needs attention.
