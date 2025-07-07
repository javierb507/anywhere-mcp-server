# Investigations Feature Demo

This document demonstrates the new investigations management feature in the AlienVault MCP Server.

## Overview

The investigations feature allows you to:
- Create and manage security investigations
- Track investigation status and priority
- Assign investigations to team members
- Add notes and documentation to investigations
- Link alarms and events to investigations

## Available Commands

### 1. List Investigations

**Natural Language:**
> "Show me all open investigations for account MyCompany"

**MCP Tool Call:**
```json
{
  "name": "get_investigations",
  "arguments": {
    "account_name": "MyCompany",
    "status": "open",
    "page": 0,
    "size": 20
  }
}
```

### 2. Get Investigation Details

**Natural Language:**
> "Get details for investigation abc-123-def"

**MCP Tool Call:**
```json
{
  "name": "get_investigation_details",
  "arguments": {
    "investigation_id": "abc-123-def"
  }
}
```

### 3. Create New Investigation

**Natural Language:**
> "Create a new critical investigation called 'Data Breach Response' assigned to security.team with description 'Investigating suspicious data access patterns'"

**MCP Tool Call:**
```json
{
  "name": "create_investigation",
  "arguments": {
    "account_name": "MyCompany",
    "name": "Data Breach Response",
    "description": "Investigating suspicious data access patterns",
    "priority": "critical",
    "assignee": "security.team",
    "tags": ["data-breach", "urgent", "compliance"]
  }
}
```

### 4. Update Investigation Status

**Natural Language:**
> "Update investigation xyz-789 to mark it as resolved"

**MCP Tool Call:**
```json
{
  "name": "update_investigation",
  "arguments": {
    "investigation_id": "xyz-789",
    "status": "resolved"
  }
}
```

### 5. Add Investigation Note

**Natural Language:**
> "Add a note to investigation abc-123 with the latest findings"

**MCP Tool Call:**
```json
{
  "name": "add_investigation_note",
  "arguments": {
    "investigation_id": "abc-123",
    "content": "Investigation findings: No evidence of data exfiltration found. Suspicious activity was due to automated backup process running outside normal hours."
  }
}
```

### 6. Filter Investigations

**Natural Language:**
> "Show me all high priority investigations assigned to john.doe created in the last week"

**MCP Tool Call:**
```json
{
  "name": "get_investigations",
  "arguments": {
    "account_name": "MyCompany",
    "priority": "high",
    "assignee": "john.doe",
    "created_after": 1672531200000,
    "page": 0,
    "size": 50
  }
}
```

## Integration Workflows

### Creating Investigation from Alarm

1. **Get alarm details:**
   ```
   "Get details for alarm alarm-456"
   ```

2. **Create investigation with alarm:**
   ```
   "Create a new investigation called 'Security Incident Investigation' for alarm alarm-456 with high priority"
   ```

### Investigation Lifecycle Management

1. **Create Investigation:** Start with basic information
2. **Add Evidence:** Link relevant alarms and events
3. **Document Progress:** Add notes throughout the investigation
4. **Update Status:** Mark as in_progress → resolved/closed
5. **Archive:** Delete completed investigations when no longer needed

## Best Practices

### Investigation Naming
- Use descriptive names that indicate the type of incident
- Include date or incident ID for reference
- Examples: "2024-01-15 Malware Incident", "INC-001 Data Breach Response"

### Priority Guidelines
- **Critical:** Active breaches, data theft, system compromise
- **High:** Malware infections, policy violations, suspicious activity
- **Medium:** Failed login attempts, configuration issues
- **Low:** Routine investigations, compliance checks

### Documentation
- Add notes for key findings and decisions
- Document evidence collection and analysis steps
- Include remediation actions taken
- Note lessons learned for future reference

## Claude Code Examples

With Claude Code, you can use natural language to manage investigations:

```
User: "I need to investigate the recent malware alerts. Create a new investigation."

Claude: I'll create a new investigation for the malware alerts. Let me gather some information first.

[Creates investigation with appropriate priority and details]

User: "Add a note that we've isolated the affected systems."

Claude: I'll add that note to the investigation.

[Adds note to the investigation with the isolation details]

User: "Show me all my open investigations."

Claude: Here are all your open investigations:

[Lists current open investigations with status and details]
```

This natural language interface makes investigation management intuitive and efficient for security teams.