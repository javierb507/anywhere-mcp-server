# LevelBlue USM Anywhere MCP Server

> ⚠️ **DISCLAIMER**: This is **NOT** an official LevelBlue or AlienVault product. This is an independent, community-developed integration. See [DISCLAIMER.md](DISCLAIMER.md) for full terms.

A Model Context Protocol (MCP) server for integrating with LevelBlue's USM Anywhere platform. This server provides secure access to security monitoring data including alarms, events, investigations, and threat intelligence through the USM Anywhere API v2.0.

**Created by**: Javier Ballesteros (javier.ballesteros@gmail.com)
**License**: GNU General Public License v3.0
**Repository**: https://github.com/javierb507/anywhere-mcp-server

**Official Documentation**:
- LevelBlue USM Anywhere: https://docs.levelblue.com/documentation/usm-anywhere
- API Reference: https://cybersecurity.att.com/documentation/api/usm-anywhere-apis.htm
- AlienVault OTX: https://otx.alienvault.com/

## 🚀 Quick Start

**Get up and running in 3 minutes:**

1. **Install & Build**:
   ```bash
   git clone <repository_url>
   cd alienvault-mcp-server
   npm install && npm run build
   chmod +x dist/index.js
   ```

2. **Configure Environment**:
   ```bash
   cp env.example .env
   # Edit .env with your USM credentials
   ```

3. **Test Connection**:
   ```bash
   node dist/test/advanced-query-validation.js
   ```

4. **Add to Claude Code**:
   ```json
   {
     "mcpServers": {
       "alienvault": {
         "command": "node",
         "args": ["/path/to/alienvault-mcp-server/dist/index.js"],
         "env": { /* your credentials */ }
       }
     }
   }
   ```

5. **Start Querying**:
   ```
   "Show me all high priority security alarms from the last 24 hours"
   ```

**📚 Full setup guide below** ⬇️

## Features

- **OAuth 2.0 Authentication**: Secure authentication using client credentials flow
- **USM Anywhere API Integration**: Access to alarms, events, investigations, and security data
- **Advanced Query Engine**: Execute SQL and PPL queries directly against USM data
- **Security Analysis Toolkit**: 15+ pre-built SQL queries for threat hunting and compliance
- **PPL Pipeline Workflows**: 12+ advanced pipeline examples for behavioral analytics
- **Investigation Management**: Create and manage security investigations following SANS methodology
- **Legacy OTX Support**: Backward compatibility with AlienVault OTX API
- **Type-Safe**: Built with TypeScript and Zod validation
- **MCP Protocol**: Standard Model Context Protocol implementation
- **Claude Code Integration**: Ready-to-use with Claude Code IDE and other AI assistants
- **Input Validation**: Comprehensive parameter validation and error handling
- **Rate Limiting**: Built-in rate limit detection and handling
- **Flexible Authentication**: Support for dual API authentication modes
- **Testing Suite**: Validation tests and development tools with live API testing
- **SANS-Aligned Workflows**: Investigation tools support industry-standard incident response
- **Natural Language Queries**: Convert natural language to SQL/PPL through AI integration

## Available Tools

### USM Anywhere API v2.0 Tools

1. **get_alarms** - Retrieve security alarms with filtering options
   - Parameters:
     - `page`: Pagination page number
     - `size`: Items per page
     - `filters`: Optional alarm filters

2. **get_events** - Retrieve security events with filtering options
   - Parameters:
     - `page`: Pagination page number
     - `size`: Items per page
     - `filters`: Optional event filters

3. **get_alarm_details** - Get detailed information about a specific alarm
   - Parameters:
     - `alarm_id`: Unique identifier of the alarm

4. **get_event_details** - Get detailed information about a specific event
   - Parameters:
     - `event_id`: Unique identifier of the event

### Investigation Management Tools

5. **get_investigations** - Retrieve security investigations with advanced filtering
   - Parameters:
     - `account_name`: The account name (required)
     - `page`: Page number for pagination (0-based, default: 0)
     - `size`: Number of results per page (1-100, default: 20)
     - `sort`: Sort parameter (e.g., "created_at,desc")
     - `status`: Filter by investigation status (open, closed, in_progress, resolved)
     - `priority`: Filter by priority (low, medium, high, critical)
     - `assignee`: Filter by assignee username
     - `created_after`: Filter investigations created after timestamp
     - `created_before`: Filter investigations created before timestamp

6. **get_investigation_details** - Get comprehensive details about a specific investigation
   - Parameters:
     - `investigation_id`: UUID of the investigation
   - Returns: Full investigation object including notes, associated alarms/events, timeline

7. **create_investigation** - Create a new security investigation following SANS methodology
   - Parameters:
     - `account_name`: The account name (required)
     - `name`: Investigation name (required)
     - `description`: Investigation description
     - `priority`: Investigation priority (low, medium, high, critical) - default: medium
     - `assignee`: Username to assign the investigation to
     - `tags`: Array of tags for categorization and search
     - `alarm_ids`: Array of alarm UUIDs to associate
     - `event_ids`: Array of event UUIDs to associate

8. **update_investigation** - Modify investigation properties and track changes
   - Parameters:
     - `investigation_id`: UUID of the investigation (required)
     - `name`: Update investigation name
     - `description`: Update investigation description
     - `status`: Change investigation status (open, closed, in_progress, resolved)
     - `priority`: Change investigation priority
     - `assignee`: Reassign to different user
     - `tags`: Update tags array

9. **add_investigation_note** - Document findings, actions, and communications
   - Parameters:
     - `investigation_id`: UUID of the investigation (required)
     - `content`: Note content text (required)
   - Use cases: Document analysis findings, record remediation steps, communication logs

10. **delete_investigation** - Remove an investigation from the system
    - Parameters:
      - `investigation_id`: UUID of the investigation to delete (required)
    - Note: This action is permanent and cannot be undone

### Advanced Query Tools

11. **execute_advanced_query** - Execute SQL or PPL queries against USM data
    - Parameters:
      - `account_name`: The account name for the query (required)
      - `query_string`: The SQL or PPL query string to execute (required)
      - `query_language`: Query language - "SQL" or "PPL" (default: "SQL")
      - `time_range_start`: Start time for query (optional, defaults to 24h ago)
      - `time_range_end`: End time for query (optional, defaults to now)
      - `page`: Page number for pagination (default: 1)
      - `page_size`: Number of results per page (1-1000, default: 20)
      - `include_performance`: Include performance metrics (default: false)

12. **validate_query_syntax** - Validate SQL or PPL query syntax before execution
    - Parameters:
      - `query_string`: The query string to validate (required)
      - `query_language`: Query language - "SQL" or "PPL" (required)
    - Returns: Validation result with errors, warnings, and suggestions

13. **get_query_examples** - Get pre-built query examples for security analysis
    - Parameters:
      - `category`: Query category ("security", "compliance", "performance", "basic")
      - `query_language`: Query language - "SQL" or "PPL" (default: "SQL")
      - `difficulty`: Difficulty level ("beginner", "intermediate", "advanced")
    - Returns: Array of query examples with descriptions and use cases

### Legacy OTX API Tools

14. **search_pulses** - Search threat intelligence pulses
   - Parameters:
     - `query`: Search query string
     - `limit`: Maximum number of results

15. **get_indicator** - Get indicator information (IP, domain, hash)
   - Parameters:
     - `indicator_type`: Type of indicator
     - `indicator`: Indicator value

16. **get_pulse** - Get detailed pulse information
   - Parameters:
     - `pulse_id`: Unique identifier of the pulse

## Installation

1. Clone the repository:
```bash
git clone <repository_url>
cd alienvault-mcp-server
```

2. Install dependencies:
```bash
npm install
```

3. Build the project:
```bash
npm run build
```

4. Make the server executable:
```bash
chmod +x dist/index.js
```

## Configuration

### Environment Setup

Create a `.env` file with your credentials:

```env
# USM Anywhere API v2.0 Configuration
ALIENVAULT_CLIENT_ID=your_client_id
ALIENVAULT_CLIENT_SECRET=your_client_secret
ALIENVAULT_SUBDOMAIN=your_subdomain

# Tenant Configuration (Required for Advanced Queries)
ALIENVAULT_TENANT_URI=/usma:your_tenant_uuid

# Legacy OTX API (Optional)
ALIENVAULT_OTX_API_KEY=your_otx_api_key
```

**Important Notes:**
- `ALIENVAULT_SUBDOMAIN` should be the full domain (e.g., `your-org.alienvault.cloud`)
- `ALIENVAULT_TENANT_URI` is required for advanced SQL/PPL queries (format: `/usma:uuid`)
- Contact your USM Anywhere administrator for the correct tenant URI

## Integration Guide

This MCP server supports multiple AI platforms through the Model Context Protocol.

**📖 For detailed integration instructions**, see [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md) which includes:
- Claude Desktop
- Claude Code (CLI)
- Cline (VS Code Extension)
- Cursor IDE
- Zed Editor
- ChatGPT Custom GPT
- Generic MCP clients
- Troubleshooting guide

### Quick Integration Examples

### Claude Code (Recommended)

Claude Code provides the most seamless integration with advanced query capabilities and natural language processing.

1. **Install the MCP Server**:
   ```bash
   npm install
   npm run build
   chmod +x dist/index.js
   ```

2. **Configure Claude Code MCP Settings**:
   Add to your Claude MCP configuration file:

   ```json
   {
     "mcpServers": {
       "alienvault": {
         "command": "node",
         "args": ["/absolute/path/to/alienvault-mcp-server/dist/index.js"],
         "env": {
           "ALIENVAULT_CLIENT_ID": "your_client_id",
           "ALIENVAULT_CLIENT_SECRET": "your_client_secret",
           "ALIENVAULT_SUBDOMAIN": "your_subdomain.alienvault.cloud",
           "ALIENVAULT_TENANT_URI": "/usma:your_tenant_uuid",
           "ALIENVAULT_OTX_API_KEY": "your_otx_api_key"
         }
       }
     }
   }
   ```

3. **Natural Language Query Examples**:
   ```
   # Security Analysis
   "Show me all high priority alarms from the last 24 hours"
   "Find failed login attempts from non-US countries"
   "Look for potential brute force attacks in the last hour"
   
   # Advanced Queries
   "Use SQL to detect lateral movement in network traffic"
   "Create a PPL pipeline to analyze user behavior anomalies"
   "Run the DNS tunneling detection query from our security guide"
   
   # Investigation Management
   "Create a critical investigation for suspicious file transfers"
   "Show me all open investigations assigned to the security team"
   "Add findings to investigation abc-123 about the malware analysis"
   ```

### Cursor IDE Integration

1. **MCP Server Configuration** (`.cursor/mcp.json`):
   ```json
   {
     "servers": {
       "alienvault": {
         "command": "node",
         "args": ["./dist/index.js"],
         "cwd": "/path/to/alienvault-mcp-server",
         "env": {
           "NODE_ENV": "production"
         }
       }
     }
   }
   ```

2. **Tool Integration** (`.cursor/tools.json`):
   ```json
   {
     "execute_advanced_query": {
       "description": "Execute SQL/PPL queries against USM data",
       "server": "alienvault"
     },
     "get_alarms": {
       "description": "Retrieve security alarms with filtering",
       "server": "alienvault"
     },
     "create_investigation": {
       "description": "Create new security investigation",
       "server": "alienvault"
     }
   }
   ```

### ChatGPT with Custom GPT

Create a Custom GPT with the following configuration:

1. **Instructions**:
   ```
   You are a cybersecurity analyst with access to AlienVault USM Anywhere through MCP tools. 
   You can execute SQL and PPL queries, manage investigations, analyze alarms and events, 
   and search threat intelligence. Always validate queries before execution and provide 
   context for your analysis.
   
   Available capabilities:
   - Advanced SQL/PPL query execution
   - Security investigation management
   - Alarm and event analysis
   - Threat intelligence lookup
   - Pre-built security query examples
   ```

2. **Actions Schema** (OpenAPI):
   ```yaml
   openapi: 3.0.0
   info:
     title: AlienVault USM MCP Server
     version: 1.0.0
   servers:
     - url: http://localhost:3000
   paths:
     /execute_advanced_query:
       post:
         summary: Execute SQL or PPL queries
         requestBody:
           required: true
           content:
             application/json:
               schema:
                 type: object
                 properties:
                   account_name:
                     type: string
                   query_string:
                     type: string
                   query_language:
                     type: string
                     enum: [SQL, PPL]
   ```

### Generic MCP Client Integration

For other MCP-compatible clients:

1. **Server Startup**:
   ```bash
   node dist/index.js
   ```

2. **MCP Protocol Communication**:
   The server communicates via stdio using JSON-RPC 2.0:
   
   ```json
   {
     "jsonrpc": "2.0",
     "method": "tools/call",
     "params": {
       "name": "execute_advanced_query",
       "arguments": {
         "account_name": "your_account",
         "query_string": "SELECT * FROM logs WHERE priority='high' LIMIT 10",
         "query_language": "SQL"
       }
     },
     "id": 1
   }
   ```

### Advanced Configuration Options

#### Query Examples Integration
```json
{
  "query_examples": {
    "enabled": true,
    "categories": ["security", "compliance", "performance"],
    "auto_suggest": true
  }
}
```

#### Performance Monitoring
```json
{
  "monitoring": {
    "enable_metrics": true,
    "log_slow_queries": true,
    "query_timeout": 30000
  }
}
```

#### Security Settings
```json
{
  "security": {
    "validate_queries": true,
    "block_dangerous_operations": true,
    "max_result_size": 10000
  }
}
```

## Query Documentation & Examples

This server includes comprehensive documentation for security analysis queries:

### Pre-Built Query Libraries

1. **Advanced SQL Security Guide** (`QueryLanguage/advanced-sql-security-guide.md`)
   - 15+ tested SQL queries for threat hunting
   - Geographic anomaly detection
   - Brute force attack identification
   - Lateral movement detection
   - Data exfiltration analysis
   - Compliance and audit queries

2. **PPL Security Workflows Guide** (`QueryLanguage/ppl-security-workflows.md`)
   - 12+ advanced PPL pipeline examples
   - Behavioral analytics workflows
   - Statistical security analysis
   - Log correlation patterns
   - Performance-optimized pipelines

### Natural Language Query Examples

#### Security Analysis
```
"Show me all high priority alarms from the last 24 hours"
"Find failed login attempts from non-US countries"
"Look for potential brute force attacks in the last hour"
"Detect lateral movement in network traffic from the past 2 hours"
"Show me DNS queries longer than 40 characters (potential tunneling)"
```

#### Investigation Management
```
"Create a critical investigation for the SQL injection attempts we detected in alarm abc-123"
"Show me all open investigations assigned to our team"
"Add a note to investigation xyz-789 documenting that we've isolated the affected systems"
"Update investigation xyz-789 to resolved status with a note about successful remediation"
```

#### Advanced Queries
```
"Use SQL to find successful logins after multiple failed attempts"
"Create a PPL pipeline to analyze user behavior anomalies"
"Run the DNS tunneling detection query from our security guide"
"Execute the port scanning detection SQL query"
"Show me off-hours data transfers larger than 10MB"
```

### Testing and Validation

All queries in the documentation have been tested against live USM instances:

```bash
# Run query validation tests
npm run build
chmod +x dist/index.js
node dist/test/advanced-query-validation.js

# Test specific query syntax
validate_query_syntax(
  query_string="SELECT message.event_name FROM logs WHERE priority='high' LIMIT 10",
  query_language="SQL"
)
```

## Development

### Building
```bash
npm run build
```

### Development Mode
```bash
npm run dev
```

### Cleaning Build Files
```bash
npm run clean
```

## Error Handling

The server includes comprehensive error handling:

1. Authentication Errors
   - Invalid credentials
   - Expired tokens
   - Missing permissions

2. API Errors
   - Rate limiting
   - Service unavailability
   - Invalid parameters

3. Connection Errors
   - Network issues
   - Timeout errors
   - SSL/TLS errors

## Best Practices

1. **Authentication**
   - Rotate credentials regularly
   - Use environment variables for sensitive data
   - Implement token refresh mechanism

2. **Rate Limiting**
   - Implement request throttling
   - Cache frequently accessed data
   - Use pagination for large datasets

3. **Error Handling**
   - Implement proper error logging
   - Provide meaningful error messages
   - Handle rate limiting gracefully

4. **Security**
   - Keep dependencies updated
   - Use HTTPS for all connections
   - Validate input parameters

## Troubleshooting

Common issues and solutions:

### MCP Server Setup Issues

1. **Error: spawn EACCES (Permission denied)**
   ```bash
   # Fix: Make the server executable
   chmod +x dist/index.js
   
   # Verify permissions
   ls -la dist/index.js
   # Should show: -rwxr-xr-x (executable)
   ```

2. **Error: Cannot find module**
   ```bash
   # Fix: Rebuild the project
   npm run build
   chmod +x dist/index.js
   ```

3. **MCP Connection Failed**
   ```bash
   # Test the server manually
   node dist/index.js
   # Should start without errors and wait for MCP commands
   ```

### API Issues

4. **Authentication Failed**
   - Verify credentials in .env file
   - Check token expiration
   - Ensure proper permissions
   - Verify tenant URI format: `/usma:your-uuid`

5. **Rate Limiting**
   - Implement exponential backoff
   - Cache responses when possible
   - Use bulk operations when available

6. **Connection Issues**
   - Check network connectivity
   - Verify API endpoints
   - Check SSL/TLS configuration

### Query Issues

7. **500 Internal Server Error**
   - Ensure time ranges are provided (defaults to 24h)
   - Check field names match your data schema
   - Verify account name is correct

8. **PPL Query Failures**
   - PPL has known JSON encoding issues
   - Use SQL queries for production
   - PPL syntax validation works, execution may fail

## Important Documents

- **[DISCLAIMER.md](DISCLAIMER.md)** - Legal disclaimer and terms of use (READ BEFORE USING)
- **[TO_FUTURE_DEVELOPERS.md](TO_FUTURE_DEVELOPERS.md)** - A message across time 📜✨
- **[INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md)** - Complete integration guide for all platforms
- **[CLAUDE.md](CLAUDE.md)** - Instructions for Claude Code and AI assistants
- **[LICENSE](LICENSE)** - GNU General Public License v3.0

## Support

For additional support:
- **GitHub Issues**: https://github.com/javierb507/anywhere-mcp-server/issues
- **Email**: javier.ballesteros@gmail.com
- Check the AlienVault API documentation
- Visit the OTX API documentation

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Add tests if applicable
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

**Note**: By contributing, you agree that your contributions will be licensed under the GNU GPL v3.0.

## License

This project is licensed under the **GNU General Public License v3.0** - see the [LICENSE](LICENSE) file for details.

### Key License Points:
- ✅ Free to use, modify, and distribute
- ✅ Source code must remain open
- ✅ Changes must be documented
- ✅ Same license must be used for derivatives
- ❌ No warranty provided
- ❌ Authors not liable for damages

## Author & Credits

**Created and Maintained by:**

**Javier Ballesteros**
- Email: javier.ballesteros@gmail.com
- GitHub: [@javierb507](https://github.com/javierb507)
- LinkedIn: [Javier Ballesteros](https://www.linkedin.com/in/javier-ballesteros)

**First Release**: December 2025
**Current Version**: 3.0.0

### Acknowledgments

- **LevelBlue** - For providing the USM Anywhere API
  - Official Docs: https://docs.levelblue.com/documentation/usm-anywhere
- **AlienVault** - For providing the OTX API
  - OTX Portal: https://otx.alienvault.com/
- **Anthropic** - For the Model Context Protocol specification
- **Open Source Community** - For contributions and feedback

### Trademarks

LevelBlue®, USM Anywhere®, AlienVault®, and OTX® are registered trademarks of their respective owners. This project is not affiliated with or endorsed by LevelBlue, AlienVault, or any of their parent companies.

## Changelog

### v3.0.0 (Latest)
- **Advanced Query Engine**: Added SQL and PPL query execution against USM data
- **Security Analysis Toolkit**: 15+ pre-built SQL queries for threat hunting and compliance
- **PPL Pipeline Workflows**: 12+ advanced pipeline examples for behavioral analytics
- **Query Validation System**: Real-time syntax validation and performance monitoring
- **Comprehensive Documentation**: Complete query guides with tested examples
- **Live API Testing**: Validated all queries against production USM instances
- **Enhanced Chatbot Integration**: Improved support for Claude Code, ChatGPT, and other AI platforms
- **Natural Language Processing**: Convert natural language requests to optimized queries
- **Performance Optimization**: Query performance tips and best practices guide

### v2.0.0
- Added comprehensive investigation management tools
- Implemented SANS-aligned investigation workflows
- Enhanced error handling with specific status codes
- Added investigation examples and API documentation
- Created workflow guide for security analysts

### v1.0.0
- Initial release
- USM Anywhere API v2.0 integration
- OAuth 2.0 authentication
- Legacy OTX API support
- MCP protocol implementation 
