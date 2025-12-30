# Integration Guide - AlienVault MCP Server

Complete guide for integrating the AlienVault MCP Server with various AI platforms and tools.

## Table of Contents

1. [Claude Desktop (Claude.ai)](#claude-desktop)
2. [Claude Code (CLI)](#claude-code)
3. [Cline (VS Code Extension)](#cline)
4. [Cursor IDE](#cursor-ide)
5. [Zed Editor](#zed-editor)
6. [ChatGPT with Custom GPT](#chatgpt-custom-gpt)
7. [Generic MCP Client](#generic-mcp-client)
8. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before integrating with any platform, ensure you have:

1. **Built the MCP server**:
   ```bash
   npm install
   npm run build
   ```

2. **Created `.env` file** with your credentials:
   ```env
   ALIENVAULT_CLIENT_ID=your_client_id
   ALIENVAULT_CLIENT_SECRET=your_client_secret
   ALIENVAULT_SUBDOMAIN=your_subdomain
   ALIENVAULT_ACCOUNT_NAME=Default
   ALIENVAULT_OTX_API_KEY=your_otx_key
   ```

3. **Verified the absolute path** to your server:
   - Windows: `C:\path\to\anywhere-mcp-server\dist\index.js`
   - macOS/Linux: `/absolute/path/to/anywhere-mcp-server/dist/index.js`

---

## Claude Desktop

**Platform**: Desktop application from Anthropic
**Config Location**:
- macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`
- Windows: `%APPDATA%\Claude\claude_desktop_config.json`
- Linux: `~/.config/Claude/claude_desktop_config.json`

### Configuration

1. Open or create the config file:
   ```json
   {
     "mcpServers": {
       "alienvault": {
         "command": "node",
         "args": [
           "/absolute/path/to/anywhere-mcp-server/dist/index.js"
         ],
         "env": {
           "ALIENVAULT_CLIENT_ID": "your_client_id",
           "ALIENVAULT_CLIENT_SECRET": "your_client_secret",
           "ALIENVAULT_SUBDOMAIN": "your_subdomain",
           "ALIENVAULT_ACCOUNT_NAME": "Default",
           "ALIENVAULT_OTX_API_KEY": "your_otx_key"
         }
       }
     }
   }
   ```

2. Restart Claude Desktop

3. Look for the 🔌 icon in the bottom right - should show "alienvault" connected

### Usage Examples

```
"Show me all critical alarms from the last 24 hours"
"Search for security events related to IP 192.168.1.100"
"Get details for alarm ID abc-123-def"
"Create an investigation for the SQL injection attempts"
```

---

## Claude Code

**Platform**: CLI tool from Anthropic
**Config Location**:
- macOS/Linux: `~/.config/claude/config.json`
- Windows: `%APPDATA%\claude\config.json`

### Configuration

1. Install Claude Code:
   ```bash
   npm install -g @anthropic-ai/claude-code
   ```

2. Configure MCP server:
   ```bash
   claude config mcp add
   ```

3. Or manually edit config:
   ```json
   {
     "mcpServers": {
       "alienvault": {
         "command": "node",
         "args": [
           "C:\\path\\to\\anywhere-mcp-server\\dist\\index.js"
         ],
         "env": {
           "ALIENVAULT_CLIENT_ID": "your_client_id",
           "ALIENVAULT_CLIENT_SECRET": "your_client_secret",
           "ALIENVAULT_SUBDOMAIN": "your_subdomain",
           "ALIENVAULT_ACCOUNT_NAME": "Default"
         }
       }
     }
   }
   ```

4. Verify connection:
   ```bash
   claude mcp list
   ```

### Usage Examples

```bash
claude "Show me high priority alarms from last hour"
claude "Execute SQL query to find failed login attempts"
claude "Create investigation for suspicious network activity"
```

---

## Cline

**Platform**: VS Code extension (formerly Claude Dev)
**Config Location**: VS Code Settings

### Configuration

1. Install Cline extension from VS Code marketplace

2. Open VS Code Settings (JSON):
   - Press `Ctrl/Cmd + Shift + P`
   - Type "Preferences: Open User Settings (JSON)"

3. Add MCP server configuration:
   ```json
   {
     "cline.mcpServers": {
       "alienvault": {
         "command": "node",
         "args": [
           "/absolute/path/to/anywhere-mcp-server/dist/index.js"
         ],
         "env": {
           "ALIENVAULT_CLIENT_ID": "your_client_id",
           "ALIENVAULT_CLIENT_SECRET": "your_client_secret",
           "ALIENVAULT_SUBDOMAIN": "your_subdomain",
           "ALIENVAULT_ACCOUNT_NAME": "Default"
         }
       }
     }
   }
   ```

4. Reload VS Code window

5. Open Cline panel and verify MCP connection

### Usage Examples

Open Cline panel and ask:
```
"Query AlienVault for brute force attempts in the last hour"
"Show me all open investigations assigned to my team"
"Get threat intelligence for domain malicious.com"
```

---

## Cursor IDE

**Platform**: AI-powered code editor
**Config Location**: Workspace or global settings

### Configuration Method 1: Workspace Config

1. Create `.cursor/mcp.json` in your project root:
   ```json
   {
     "mcpServers": {
       "alienvault": {
         "command": "node",
         "args": [
           "/absolute/path/to/anywhere-mcp-server/dist/index.js"
         ],
         "cwd": "/path/to/anywhere-mcp-server",
         "env": {
           "ALIENVAULT_CLIENT_ID": "your_client_id",
           "ALIENVAULT_CLIENT_SECRET": "your_client_secret",
           "ALIENVAULT_SUBDOMAIN": "your_subdomain",
           "ALIENVAULT_ACCOUNT_NAME": "Default"
         }
       }
     }
   }
   ```

### Configuration Method 2: Global Settings

1. Open Cursor Settings
2. Navigate to "Extensions" → "MCP"
3. Add server configuration

### Usage Examples

Use Cursor's AI chat:
```
"@alienvault show critical alarms"
"@alienvault execute SQL query for lateral movement detection"
"@alienvault create investigation for data exfiltration"
```

---

## Zed Editor

**Platform**: High-performance code editor
**Config Location**: `~/.config/zed/settings.json`

### Configuration

1. Open Zed settings:
   - macOS: `Cmd + ,`
   - Linux: `Ctrl + ,`

2. Add MCP server:
   ```json
   {
     "assistant": {
       "version": "2",
       "provider": {
         "name": "anthropic",
         "api_key": "your_anthropic_api_key"
       }
     },
     "context_servers": {
       "alienvault": {
         "command": {
           "path": "node",
           "args": [
             "/absolute/path/to/anywhere-mcp-server/dist/index.js"
           ],
           "env": {
             "ALIENVAULT_CLIENT_ID": "your_client_id",
             "ALIENVAULT_CLIENT_SECRET": "your_client_secret",
             "ALIENVAULT_SUBDOMAIN": "your_subdomain",
             "ALIENVAULT_ACCOUNT_NAME": "Default"
           }
         }
       }
     }
   }
   ```

3. Restart Zed

### Usage Examples

```
"Query AlienVault for AWS CloudTrail errors"
"Show investigations created this week"
"Get OTX threat intelligence for IP 1.2.3.4"
```

---

## ChatGPT Custom GPT

**Platform**: OpenAI ChatGPT Plus (Custom GPTs)
**Requirements**: ChatGPT Plus subscription, ability to create Custom GPTs

### Configuration

1. **Create HTTP Bridge** (Required for ChatGPT):

   Since ChatGPT can't run MCP servers directly, you need a bridge:

   ```javascript
   // bridge-server.js
   import express from 'express';
   import { spawn } from 'child_process';
   import dotenv from 'dotenv';

   dotenv.config();

   const app = express();
   app.use(express.json());

   const PORT = 3000;

   // Start MCP server as subprocess
   const mcpProcess = spawn('node', ['dist/index.js'], {
     env: process.env,
     stdio: ['pipe', 'pipe', 'pipe']
   });

   // Bridge HTTP requests to MCP server
   app.post('/mcp/tools/call', async (req, res) => {
     const { name, arguments: args } = req.body;

     mcpProcess.stdin.write(JSON.stringify({
       jsonrpc: '2.0',
       method: 'tools/call',
       params: { name, arguments: args },
       id: Date.now()
     }) + '\n');

     // Collect response
     mcpProcess.stdout.once('data', (data) => {
       res.json(JSON.parse(data.toString()));
     });
   });

   app.listen(PORT, () => {
     console.log(`MCP Bridge running on http://localhost:${PORT}`);
   });
   ```

2. **Run the bridge**:
   ```bash
   node bridge-server.js
   ```

3. **Create Custom GPT**:
   - Go to https://chat.openai.com/gpts/editor
   - Click "Create a GPT"
   - Configure:

   **Name**: AlienVault Security Analyst

   **Description**:
   ```
   Security analyst with access to AlienVault USM Anywhere for threat detection,
   investigation management, and security analysis.
   ```

   **Instructions**:
   ```
   You are a cybersecurity analyst with access to AlienVault USM Anywhere through
   MCP tools. You can:

   1. Query security alarms and events
   2. Manage security investigations
   3. Execute SQL/PPL queries for threat hunting
   4. Search OTX threat intelligence
   5. Analyze security incidents

   Always:
   - Provide context for your analysis
   - Explain security findings clearly
   - Suggest remediation steps
   - Follow SANS incident response methodology

   When querying data:
   - Use appropriate time ranges
   - Filter by priority when relevant
   - Include account_name parameter
   ```

   **Actions** (Schema):
   ```yaml
   openapi: 3.0.0
   info:
     title: AlienVault MCP Bridge
     version: 1.0.0
   servers:
     - url: http://localhost:3000
   paths:
     /mcp/tools/call:
       post:
         operationId: callMcpTool
         summary: Call an MCP tool
         requestBody:
           required: true
           content:
             application/json:
               schema:
                 type: object
                 properties:
                   name:
                     type: string
                     enum: [get_alarms, get_events, get_investigations, create_investigation,
                            execute_advanced_query, search_pulses, get_indicator]
                   arguments:
                     type: object
         responses:
           '200':
             description: Tool response
   ```

### Usage Examples

In the Custom GPT:
```
"Show me critical alarms from last 24 hours"
"Execute SQL query to detect port scanning"
"Create investigation for ransomware indicators"
"Search OTX for IOCs related to APT29"
```

---

## Generic MCP Client

For any MCP-compatible client that supports stdio transport:

### Configuration Template

```json
{
  "command": "node",
  "args": ["/path/to/anywhere-mcp-server/dist/index.js"],
  "env": {
    "ALIENVAULT_CLIENT_ID": "xxx",
    "ALIENVAULT_CLIENT_SECRET": "xxx",
    "ALIENVAULT_SUBDOMAIN": "xxx",
    "ALIENVAULT_ACCOUNT_NAME": "Default"
  },
  "transport": "stdio"
}
```

### Available Tools

The server exposes these MCP tools:

1. **get_alarms** - Retrieve security alarms
2. **get_events** - Retrieve security events
3. **get_alarm_details** - Get alarm details
4. **get_event_details** - Get event details
5. **get_investigations** - List investigations
6. **get_investigation_details** - Get investigation details
7. **create_investigation** - Create new investigation
8. **update_investigation** - Update investigation
9. **add_investigation_note** - Add investigation note
10. **delete_investigation** - Delete investigation
11. **execute_advanced_query** - Run SQL/PPL queries
12. **validate_query_syntax** - Validate query syntax
13. **get_query_examples** - Get query examples
14. **search_pulses** - Search OTX pulses
15. **get_indicator** - Get threat indicator info
16. **get_pulse** - Get pulse details

---

## Troubleshooting

### Connection Issues

**Problem**: MCP server not connecting

**Solutions**:
1. Verify absolute path is correct:
   ```bash
   # Test manually
   node /absolute/path/to/dist/index.js
   ```

2. Check credentials in `.env`:
   ```bash
   # Test connection
   node test-connection.js
   ```

3. Verify permissions:
   ```bash
   # macOS/Linux
   chmod +x dist/index.js
   ```

4. Check logs in the client application

### Authentication Failures

**Problem**: "Authentication failed" error

**Solutions**:
1. Verify credentials are correct
2. Check subdomain format (without `.alienvault.cloud`)
3. Ensure OAuth credentials have proper permissions
4. Check if credentials are expired

### No Data Returned

**Problem**: Queries return empty results

**Solutions**:
1. Verify account name is correct
2. Check user permissions in USM Anywhere
3. Try different time ranges
4. Use broader filter criteria

### Rate Limiting

**Problem**: "Rate limit exceeded" error

**Solutions**:
1. Reduce query frequency
2. Implement exponential backoff
3. Use larger page sizes to reduce requests
4. Cache results when possible

### Platform-Specific Issues

#### Claude Desktop
- Restart application after config changes
- Check console logs: `Cmd/Ctrl + Shift + I`
- Verify JSON syntax in config file

#### Cursor
- Ensure workspace config is in `.cursor/mcp.json`
- Check Cursor's output panel for errors
- Try global config if workspace config fails

#### VS Code / Cline
- Reload VS Code window after config changes
- Check "Output" panel → "Cline" for logs
- Verify Node.js is in PATH

---

## Support

**Issues**: https://github.com/javierb507/anywhere-mcp-server/issues

**Email**: javier.ballesteros@gmail.com

**Documentation**: See README.md and CLAUDE.md

---

## License

GNU General Public License v3.0

---

**Author**: Javier Ballesteros (javier.ballesteros@gmail.com)

**Created**: December 2025

**Version**: 1.0.0
