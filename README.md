# Anywhere MCP Server

A Model Context Protocol (MCP) server for integrating with AT&T Cybersecurity's USM Anywhere platform. This server provides secure access to security monitoring data including alarms, events, and threat intelligence through the USM Anywhere API v2.0.

## Features

- **OAuth 2.0 Authentication**: Secure authentication using client credentials flow
- **USM Anywhere API Integration**: Access to alarms, events, and security data
- **Legacy OTX Support**: Backward compatibility with AlienVault OTX API
- **Type-Safe**: Built with TypeScript and Zod validation
- **MCP Protocol**: Standard Model Context Protocol implementation

## Available Tools

### USM Anywhere API v2.0 Tools

1. **get_alarms** - Retrieve security alarms with filtering options
2. **get_events** - Retrieve security events with filtering options  
3. **get_alarm_details** - Get detailed information about a specific alarm
4. **get_event_details** - Get detailed information about a specific event

### Legacy OTX API Tools

5. **search_pulses** - Search threat intelligence pulses
6. **get_indicator** - Get indicator information (IP, domain, hash)
7. **get_pulse** - Get detailed pulse information

## Installation

1. Clone the repository:
```bash
git clone https://github.com/jballesteros/anywhere-mcp-server.git
cd anywhere-mcp-server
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
ANYWHERE_CLIENT_ID=your_client_id
ANYWHERE_CLIENT_SECRET=your_client_secret
ANYWHERE_SUBDOMAIN=your_subdomain

# Legacy OTX API (Optional)
OTX_API_KEY=your_otx_api_key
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

### Using with MCP Clients

Add to your MCP client configuration:

```json
{
  "mcpServers": {
    "anywhere": {
      "command": "node",
      "args": ["/path/to/anywhere-mcp-server/dist/index.js"],
      "env": {
        "ANYWHERE_CLIENT_ID": "your_client_id",
        "ANYWHERE_CLIENT_SECRET": "your_client_secret", 
        "ANYWHERE_SUBDOMAIN": "your_subdomain"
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

- OAuth token refresh automation
- API rate limiting respect
- Detailed error messages
- Graceful fallbacks

## Security

- OAuth 2.0 client credentials flow
- Secure token management
- Environment variable configuration
- No hardcoded credentials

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
- GitHub: [@jballesteros](https://github.com/jballesteros)

## Support

For issues and questions:
- GitHub Issues: [anywhere-mcp-server/issues](https://github.com/jballesteros/anywhere-mcp-server/issues)
- Email: javier.ballesteros@gmail.com

## Changelog

### v1.0.0
- Initial release
- USM Anywhere API v2.0 integration
- OAuth 2.0 authentication
- Legacy OTX API support
- MCP protocol implementation 