# AlienVault MCP Server - Claude Configuration Guide

This guide provides instructions for configuring and using the AlienVault MCP (Mission Control Protocol) server with Claude.

## Prerequisites

1. Access to USM Anywhere account with API credentials
2. Access to OTX (Open Threat Exchange) account (optional, for legacy support)
3. Node.js and npm installed
4. Git installed
5. Local Gitea instance running (optional, for local development)

## Environment Setup

1. Clone the repository:
```bash
git clone http://localhost:9000/heraclit0/alienvault-mcp-server.git
cd alienvault-mcp-server
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp env.example .env
```

Edit the `.env` file with your credentials:

```env
# USM Anywhere API v2.0 Credentials
ALIENVAULT_CLIENT_ID=your_client_id
ALIENVAULT_CLIENT_SECRET=your_client_secret
ALIENVAULT_SUBDOMAIN=your_subdomain

# Legacy OTX API Credentials (Optional)
ALIENVAULT_OTX_API_KEY=your_otx_api_key
```

## Available MCP Tools

### USM Anywhere API v2.0 Tools

1. `get_alarms`
   - Purpose: Fetch security alarms
   - Parameters:
     - `page`: Pagination page number
     - `size`: Items per page
     - `filters`: Optional alarm filters

2. `get_events`
   - Purpose: Fetch security events
   - Parameters:
     - `page`: Pagination page number
     - `size`: Items per page
     - `filters`: Optional event filters

3. `get_alarm_details`
   - Purpose: Get detailed information about a specific alarm
   - Parameters:
     - `alarm_id`: Unique identifier of the alarm

4. `get_event_details`
   - Purpose: Get detailed information about a specific event
   - Parameters:
     - `event_id`: Unique identifier of the event

### Legacy OTX API Tools

1. `search_pulses`
   - Purpose: Search threat intelligence pulses
   - Parameters:
     - `query`: Search query string
     - `limit`: Maximum number of results

2. `get_indicator`
   - Purpose: Get indicator details
   - Parameters:
     - `indicator_type`: Type of indicator
     - `indicator`: Indicator value

3. `get_pulse`
   - Purpose: Get pulse details
   - Parameters:
     - `pulse_id`: Unique identifier of the pulse

## Using with Claude

1. Import the MCP tools in your Claude configuration:

```typescript
import { MCPTools } from './src/types';
import { initializeMCPServer } from './src/index';

const mcpTools: MCPTools = {
  get_alarms: true,
  get_events: true,
  get_alarm_details: true,
  get_event_details: true,
  search_pulses: true,
  get_indicator: true,
  get_pulse: true
};

initializeMCPServer(mcpTools);
```

2. Example Claude prompt for using the MCP:

```
You are a security analyst with access to AlienVault's USM Anywhere and OTX platforms through the following MCP tools:

Available Tools:
- get_alarms: Fetch security alarms
- get_events: Fetch security events
- get_alarm_details: Get specific alarm info
- get_event_details: Get specific event info
- search_pulses: Search threat intelligence
- get_indicator: Get indicator details
- get_pulse: Get pulse details

Please analyze the security events and provide insights.
```

## Error Handling

The MCP server includes comprehensive error handling:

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

1. Authentication Failed
   - Verify credentials in .env file
   - Check token expiration
   - Ensure proper permissions

2. Rate Limiting
   - Implement exponential backoff
   - Cache responses when possible
   - Use bulk operations when available

3. Connection Issues
   - Check network connectivity
   - Verify API endpoints
   - Check SSL/TLS configuration

## Support

For additional support:
- Check the [USM Anywhere API documentation](https://documentation.alienvault.com/usm-anywhere/api/)
- Visit the [OTX API documentation](https://otx.alienvault.com/api/)
- Submit issues through the repository's issue tracker

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details. 