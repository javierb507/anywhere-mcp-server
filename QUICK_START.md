# Quick Start Guide

**⚠️ READ FIRST**: [DISCLAIMER.md](DISCLAIMER.md) - This is NOT an official LevelBlue product

---

## 1. Installation (2 minutes)

```bash
# Clone repository
git clone https://github.com/javierb507/anywhere-mcp-server.git
cd anywhere-mcp-server

# Install dependencies
npm install

# Build project
npm run build
```

---

## 2. Configuration (1 minute)

Create `.env` file:

```env
# USM Anywhere API v2.0 (Required)
ALIENVAULT_CLIENT_ID=your_client_id
ALIENVAULT_CLIENT_SECRET=your_client_secret
ALIENVAULT_SUBDOMAIN=your_subdomain

# Account name (Required for queries)
ALIENVAULT_ACCOUNT_NAME=Default

# Legacy OTX API (Optional)
ALIENVAULT_OTX_API_KEY=your_otx_key
```

**Get Credentials**:
- USM Anywhere: Admin → Settings → API Credentials
- OTX API: https://otx.alienvault.com/api

---

## 3. Test Connection (30 seconds)

```bash
node test-connection.js
```

Expected output:
```
✅ Connection successful!
Received 365970 total alarms
```

---

## 4. Integration

### Claude Desktop

**Config File**:
- macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`
- Windows: `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "alienvault": {
      "command": "node",
      "args": ["C:\\full\\path\\to\\anywhere-mcp-server\\dist\\index.js"],
      "env": {
        "ALIENVAULT_CLIENT_ID": "your_id",
        "ALIENVAULT_CLIENT_SECRET": "your_secret",
        "ALIENVAULT_SUBDOMAIN": "your_subdomain",
        "ALIENVAULT_ACCOUNT_NAME": "Default"
      }
    }
  }
}
```

**Restart Claude Desktop** → Look for 🔌 icon

### Claude Code (CLI)

```json
{
  "mcpServers": {
    "alienvault": {
      "command": "node",
      "args": ["/path/to/anywhere-mcp-server/dist/index.js"],
      "env": {
        "ALIENVAULT_CLIENT_ID": "your_id",
        "ALIENVAULT_CLIENT_SECRET": "your_secret",
        "ALIENVAULT_SUBDOMAIN": "your_subdomain",
        "ALIENVAULT_ACCOUNT_NAME": "Default"
      }
    }
  }
}
```

### Cline (VS Code)

Add to VS Code Settings (JSON):

```json
{
  "cline.mcpServers": {
    "alienvault": {
      "command": "node",
      "args": ["/path/to/anywhere-mcp-server/dist/index.js"],
      "env": {
        "ALIENVAULT_CLIENT_ID": "your_id",
        "ALIENVAULT_CLIENT_SECRET": "your_secret",
        "ALIENVAULT_SUBDOMAIN": "your_subdomain",
        "ALIENVAULT_ACCOUNT_NAME": "Default"
      }
    }
  }
}
```

### Cursor IDE

Create `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "alienvault": {
      "command": "node",
      "args": ["/path/to/anywhere-mcp-server/dist/index.js"],
      "cwd": "/path/to/anywhere-mcp-server",
      "env": {
        "ALIENVAULT_CLIENT_ID": "your_id",
        "ALIENVAULT_CLIENT_SECRET": "your_secret",
        "ALIENVAULT_SUBDOMAIN": "your_subdomain",
        "ALIENVAULT_ACCOUNT_NAME": "Default"
      }
    }
  }
}
```

---

## 5. Usage Examples

### Query Alarms
```
"Show me all critical alarms from the last 24 hours"
"Get details for alarm ID abc-123"
"Find alarms related to source IP 192.168.1.100"
```

### Manage Investigations
```
"Create a critical investigation for SQL injection attempts"
"Show me all open investigations assigned to john.doe"
"Add a note to investigation xyz-789 about remediation steps"
```

### Advanced Queries
```
"Execute SQL query to find failed login attempts from non-US countries"
"Run PPL pipeline to analyze user behavior anomalies"
"Use the DNS tunneling detection query from the security guide"
```

### Threat Intelligence
```
"Search OTX for threat intelligence about domain malicious.com"
"Get indicator information for IP 1.2.3.4"
"Show me recent pulses about ransomware"
```

---

## Available Tools

| Tool | Description |
|------|-------------|
| `get_alarms` | Retrieve security alarms with filters |
| `get_events` | Retrieve security events |
| `get_alarm_details` | Get detailed alarm information |
| `get_event_details` | Get detailed event information |
| `get_investigations` | List investigations with filters |
| `get_investigation_details` | Get investigation details |
| `create_investigation` | Create new investigation |
| `update_investigation` | Update investigation status/priority |
| `add_investigation_note` | Add notes to investigation |
| `delete_investigation` | Delete investigation |
| `execute_advanced_query` | Run SQL/PPL queries |
| `validate_query_syntax` | Validate query syntax |
| `get_query_examples` | Get pre-built query examples |
| `search_pulses` | Search OTX threat intelligence |
| `get_indicator` | Get threat indicator info |
| `get_pulse` | Get pulse details |

---

## Common Issues

### Connection Failed
✅ **Solution**: Verify credentials in `.env` file
```bash
node test-connection.js
```

### No Data Returned
✅ **Solution**: Check account name
```env
ALIENVAULT_ACCOUNT_NAME=YourActualAccountName
```

### MCP Server Not Found
✅ **Solution**: Use absolute path
```bash
# Get absolute path
pwd  # Linux/macOS
cd   # Windows
```

### Permission Denied
✅ **Solution**: Make executable (Linux/macOS)
```bash
chmod +x dist/index.js
```

---

## Documentation

- **Full Setup**: [README.md](README.md)
- **Integration Guide**: [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md)
- **Legal Terms**: [DISCLAIMER.md](DISCLAIMER.md)
- **Claude Instructions**: [CLAUDE.md](CLAUDE.md)

---

## Support

- **Issues**: https://github.com/javierb507/anywhere-mcp-server/issues
- **Email**: javier.ballesteros@gmail.com
- **Version**: 3.0.0
- **License**: GNU GPL v3.0

---

## Important Notes

1. ⚠️ **NOT OFFICIAL**: This is NOT an LevelBlue or AlienVault product
2. 🔒 **Security**: Never commit `.env` file with real credentials
3. 📝 **Account Name**: Required for all USM Anywhere queries
4. ✅ **Testing**: Always test in non-production first
5. 📖 **Read Disclaimer**: See [DISCLAIMER.md](DISCLAIMER.md) before using

---

**Created by**: Javier Ballesteros (javier.ballesteros@gmail.com)

**Repository**: https://github.com/javierb507/anywhere-mcp-server
