# Anywhere MCP Server

A Model Context Protocol (MCP) server for integrating with Levelblue USM Anywhere platform. This server provides secure access to security monitoring data including alarms, events, and threat intelligence through the USM Anywhere API v2.0.

## Features

- **OAuth 2.0 Authentication**: Secure authentication using client credentials flow
- **USM Anywhere API Integration**: Access to alarms, events, and security data
- **Legacy OTX Support**: Backward compatibility with AlienVault OTX API
- **Type-Safe**: Built with TypeScript and Zod validation
- **MCP Protocol**: Standard Model Context Protocol implementation
- **Claude Integration**: Ready-to-use with Claude AI assistant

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

### Legacy OTX API Tools

5. **search_pulses** - Search threat intelligence pulses
   - Parameters:
     - `query`: Search query string
     - `limit`: Maximum number of results

6. **get_indicator** - Get indicator information (IP, domain, hash)
   - Parameters:
     - `indicator_type`: Type of indicator
     - `indicator`: Indicator value

7. **get_pulse** - Get detailed pulse information
   - Parameters:
     - `pulse_id`: Unique identifier of the pulse

## Installation

1. Clone the repository:
```bash
git clone http://localhost:9000/heraclit0/alienvault-mcp-server.git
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

## Configuration

### USM Anywhere API (Primary)

Create a `.env` file with your USM Anywhere credentials:

```env
# USM Anywhere API v2.0 Configuration
ALIENVAULT_CLIENT_ID=your_client_id
ALIENVAULT_CLIENT_SECRET=your_client_secret
ALIENVAULT_SUBDOMAIN=your_subdomain

# Legacy OTX API (Optional)
ALIENVAULT_OTX_API_KEY=your_otx_api_key
```

### Getting USM Anywhere Credentials

1. Log into your USM Anywhere console
2. Navigate to Settings > API Keys
3. Create a new API key with appropriate permissions
4. Note your subdomain from the URL (e.g., `company.alienvault.cloud`)

## Usage

### Starting the Server

```bash
npm start
```

### Using with Claude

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

2. Example Claude prompt:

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

### Using with MCP Clients

Add to your MCP client configuration:

```json
{
  "mcpServers": {
    "anywhere": {
      "command": "node",
      "args": ["/path/to/anywhere-mcp-server/dist/index.js"],
      "env": {
        "ALIENVAULT_CLIENT_ID": "your_client_id",
        "ALIENVAULT_CLIENT_SECRET": "your_client_secret", 
        "ALIENVAULT_SUBDOMAIN": "your_subdomain"
      }
    }
  }
}
```

### Example Tool Calls

#### Get Recent Alarms
```javascript
{
  "tool": "get_alarms",
  "arguments": {
    "account_name": "Anywhere",
    "page": 0,
    "size": 10,
    "sort": "timestamp_occured,desc"
  }
}
```

#### Get Events by Source
```javascript
{
  "tool": "get_events", 
  "arguments": {
    "account_name": "Anywhere",
    "source_name": "firewall-01",
    "size": 20
  }
}
```

#### Search Threat Intelligence
```javascript
{
  "tool": "search_pulses",
  "arguments": {
    "query": "malware",
    "limit": 5
  }
}
```

## API Reference

### USM Anywhere API Methods

- `getAlarms(accountName, options)` - Retrieve security alarms
- `getEvents(accountName, options)` - Retrieve security events
- `getAlarmDetails(alarmId)` - Get specific alarm details
- `getEventDetails(eventId)` - Get specific event details

### Legacy OTX API Methods

- `searchPulses(query, limit)` - Search threat intelligence
- `getIndicator(indicator, section)` - Get indicator information
- `getPulse(pulseId)` - Get pulse details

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
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the GNU General Public License v3.0 - see the LICENSE file for details.

## Author

**Javier Ballesteros**
- Email: javier.ballesteros@gmail.com
- GitHub: [@javierb507](https://github.com/javierb507)

## Changelog

### v1.0.0
- Initial release
- USM Anywhere API v2.0 integration
- OAuth 2.0 authentication
- Legacy OTX API support
- MCP protocol implementation 
