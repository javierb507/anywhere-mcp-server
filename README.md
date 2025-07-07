# AlienVault MCP Server

A Model Context Protocol (MCP) server for integrating with AlienVault's USM Anywhere platform. This server provides secure access to security monitoring data including alarms, events, and threat intelligence through the USM Anywhere API v2.0.

## Features

- **OAuth 2.0 Authentication**: Secure authentication using client credentials flow
- **USM Anywhere API Integration**: Access to alarms, events, and security data
- **Legacy OTX Support**: Backward compatibility with AlienVault OTX API
- **Type-Safe**: Built with TypeScript and Zod validation
- **MCP Protocol**: Standard Model Context Protocol implementation
- **Claude Code Integration**: Ready-to-use with Claude Code IDE
- **Input Validation**: Comprehensive parameter validation and error handling
- **Rate Limiting**: Built-in rate limit detection and handling
- **Flexible Authentication**: Support for dual API authentication modes
- **Testing Suite**: Validation tests and development tools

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

5. **get_investigations** - Retrieve security investigations with filtering options
   - Parameters:
     - `account_name`: The account name (required)
     - `page`: Page number for pagination
     - `size`: Number of results per page
     - `status`: Filter by investigation status (open, closed, in_progress, resolved)
     - `priority`: Filter by priority (low, medium, high, critical)
     - `assignee`: Filter by assignee username

6. **get_investigation_details** - Get detailed information about a specific investigation
   - Parameters:
     - `investigation_id`: Unique identifier of the investigation

7. **create_investigation** - Create a new security investigation
   - Parameters:
     - `account_name`: The account name (required)
     - `name`: Investigation name (required)
     - `description`: Investigation description
     - `priority`: Investigation priority (low, medium, high, critical)
     - `assignee`: Username to assign the investigation to
     - `tags`: Array of tags for the investigation
     - `alarm_ids`: Array of alarm UUIDs to include
     - `event_ids`: Array of event UUIDs to include

8. **update_investigation** - Update an existing investigation
   - Parameters:
     - `investigation_id`: Unique identifier of the investigation
     - `name`: New investigation name
     - `description`: New investigation description
     - `status`: New investigation status
     - `priority`: New investigation priority
     - `assignee`: New assignee username
     - `tags`: New tags array

9. **add_investigation_note** - Add a note to an investigation
   - Parameters:
     - `investigation_id`: Unique identifier of the investigation
     - `content`: Note content

10. **delete_investigation** - Delete an investigation
    - Parameters:
      - `investigation_id`: Unique identifier of the investigation

### Legacy OTX API Tools

11. **search_pulses** - Search threat intelligence pulses
   - Parameters:
     - `query`: Search query string
     - `limit`: Maximum number of results

12. **get_indicator** - Get indicator information (IP, domain, hash)
   - Parameters:
     - `indicator_type`: Type of indicator
     - `indicator`: Indicator value

13. **get_pulse** - Get detailed pulse information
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

## Configuration

### Environment Setup

Create a `.env` file with your credentials:

```env
# USM Anywhere API v2.0 Configuration
ALIENVAULT_CLIENT_ID=your_client_id
ALIENVAULT_CLIENT_SECRET=your_client_secret
ALIENVAULT_SUBDOMAIN=your_subdomain

# Legacy OTX API (Optional)
ALIENVAULT_OTX_API_KEY=your_otx_api_key
```

### Cursor Configuration

1. Open Cursor IDE settings
2. Add the following configuration to your `.cursor/settings.json`:

```json
{
  "mcp": {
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
  },
  "tools": {
    "get_alarms": {
      "description": "Retrieve security alarms with filtering",
      "server": "alienvault"
    },
    "get_events": {
      "description": "Retrieve security events with filtering",
      "server": "alienvault"
    },
    "get_alarm_details": {
      "description": "Get detailed alarm information",
      "server": "alienvault"
    },
    "get_event_details": {
      "description": "Get detailed event information",
      "server": "alienvault"
    },
    "search_pulses": {
      "description": "Search threat intelligence pulses",
      "server": "alienvault"
    },
    "get_indicator": {
      "description": "Get indicator information",
      "server": "alienvault"
    },
    "get_pulse": {
      "description": "Get pulse details",
      "server": "alienvault"
    }
  }
}
```

3. Configure Cursor keyboard shortcuts (optional):
```json
{
  "keybindings": {
    "mcp.get_alarms": "cmd+shift+a",
    "mcp.get_events": "cmd+shift+e",
    "mcp.search_pulses": "cmd+shift+p"
  }
}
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
You are a security analyst with access to AlienVault's security tools through the following MCP tools:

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
- Check the AlienVault API documentation
- Visit the OTX API documentation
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
