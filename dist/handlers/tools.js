import { 
// USM Anywhere API args
GetAlarmsArgsSchema, GetEventsArgsSchema, GetAlarmDetailsArgsSchema, GetEventDetailsArgsSchema, 
// Investigation API args
GetInvestigationsArgsSchema, GetInvestigationDetailsArgsSchema, CreateInvestigationArgsSchema, UpdateInvestigationArgsSchema, AddInvestigationNoteArgsSchema, DeleteInvestigationArgsSchema, 
// Legacy OTX API args
SearchPulsesArgsSchema, GetIndicatorArgsSchema, GetPulseArgsSchema } from '../types/index.js';
export class ToolHandlers {
    alienVaultService;
    constructor(alienVaultService) {
        this.alienVaultService = alienVaultService;
    }
    /**
     * List all available tools
     */
    async listTools() {
        return {
            tools: [
                // USM Anywhere API v2.0 tools
                {
                    name: 'get_alarms',
                    description: 'Get security alarms from USM Anywhere',
                    inputSchema: {
                        type: 'object',
                        properties: {
                            account_name: {
                                type: 'string',
                                description: 'The account name (required)'
                            },
                            page: {
                                type: 'number',
                                description: 'Page number (zero based)',
                                minimum: 0,
                                default: 0
                            },
                            size: {
                                type: 'number',
                                description: 'Number of results per page (1-100)',
                                minimum: 1,
                                maximum: 100,
                                default: 20
                            },
                            sort: {
                                type: 'string',
                                description: 'Sort parameter and direction (e.g., "timestamp_occured,desc")'
                            },
                            suppressed: {
                                type: 'boolean',
                                description: 'Filter by suppressed flag'
                            },
                            priority: {
                                type: 'string',
                                description: 'Filter by alarm priority'
                            },
                            status: {
                                type: 'string',
                                description: 'Filter by alarm status'
                            },
                            timestamp_occured_gte: {
                                type: 'string',
                                description: 'Filter alarms after this timestamp (ISO date string, relative time like "24h", or milliseconds)'
                            },
                            timestamp_occured_lte: {
                                type: 'string',
                                description: 'Filter alarms before this timestamp (ISO date string, relative time like "24h", or milliseconds)'
                            }
                        },
                        required: ['account_name']
                    }
                },
                {
                    name: 'get_events',
                    description: 'Get security events from USM Anywhere',
                    inputSchema: {
                        type: 'object',
                        properties: {
                            account_name: {
                                type: 'string',
                                description: 'The account name (required)'
                            },
                            page: {
                                type: 'number',
                                description: 'Page number (zero based)',
                                minimum: 0,
                                default: 0
                            },
                            size: {
                                type: 'number',
                                description: 'Number of results per page (1-100)',
                                minimum: 1,
                                maximum: 100,
                                default: 20
                            },
                            sort: {
                                type: 'string',
                                description: 'Sort parameter and direction (e.g., "timestamp_occured,desc")'
                            },
                            suppressed: {
                                type: 'boolean',
                                description: 'Filter by suppressed flag'
                            },
                            plugin: {
                                type: 'string',
                                description: 'Filter by plugin name'
                            },
                            event_name: {
                                type: 'string',
                                description: 'Filter by event name'
                            },
                            source_name: {
                                type: 'string',
                                description: 'Filter by source name'
                            },
                            sensor_uuid: {
                                type: 'string',
                                description: 'Filter by sensor UUID'
                            },
                            source_username: {
                                type: 'string',
                                description: 'Filter by source username'
                            },
                            timestamp_occured_gte: {
                                type: 'string',
                                description: 'Filter events after this timestamp (ISO date string, relative time like "24h", or milliseconds)'
                            },
                            timestamp_occured_lte: {
                                type: 'string',
                                description: 'Filter events before this timestamp (ISO date string, relative time like "24h", or milliseconds)'
                            }
                        },
                        required: ['account_name']
                    }
                },
                {
                    name: 'get_alarm_details',
                    description: 'Get detailed information about a specific alarm',
                    inputSchema: {
                        type: 'object',
                        properties: {
                            alarm_id: {
                                type: 'string',
                                description: 'The UUID of the alarm to retrieve'
                            }
                        },
                        required: ['alarm_id']
                    }
                },
                {
                    name: 'get_event_details',
                    description: 'Get detailed information about a specific event',
                    inputSchema: {
                        type: 'object',
                        properties: {
                            event_id: {
                                type: 'string',
                                description: 'The UUID of the event to retrieve'
                            }
                        },
                        required: ['event_id']
                    }
                },
                // Investigation Management Tools
                {
                    name: 'get_investigations',
                    description: 'Get security investigations from USM Anywhere',
                    inputSchema: {
                        type: 'object',
                        properties: {
                            account_name: {
                                type: 'string',
                                description: 'The account name (required)'
                            },
                            page: {
                                type: 'number',
                                description: 'Page number (zero based)',
                                minimum: 0,
                                default: 0
                            },
                            size: {
                                type: 'number',
                                description: 'Number of results per page (1-100)',
                                minimum: 1,
                                maximum: 100,
                                default: 20
                            },
                            sort: {
                                type: 'string',
                                description: 'Sort parameter and direction (e.g., "created_at,desc")'
                            },
                            status: {
                                type: 'string',
                                description: 'Filter by investigation status',
                                enum: ['open', 'closed', 'in_progress', 'resolved']
                            },
                            priority: {
                                type: 'string',
                                description: 'Filter by investigation priority',
                                enum: ['low', 'medium', 'high', 'critical']
                            },
                            assignee: {
                                type: 'string',
                                description: 'Filter by assignee username'
                            },
                            created_after: {
                                type: 'number',
                                description: 'Filter investigations created after this timestamp (milliseconds)'
                            },
                            created_before: {
                                type: 'number',
                                description: 'Filter investigations created before this timestamp (milliseconds)'
                            }
                        },
                        required: ['account_name']
                    }
                },
                {
                    name: 'get_investigation_details',
                    description: 'Get detailed information about a specific investigation',
                    inputSchema: {
                        type: 'object',
                        properties: {
                            investigation_id: {
                                type: 'string',
                                description: 'The UUID of the investigation to retrieve'
                            }
                        },
                        required: ['investigation_id']
                    }
                },
                {
                    name: 'create_investigation',
                    description: 'Create a new security investigation',
                    inputSchema: {
                        type: 'object',
                        properties: {
                            account_name: {
                                type: 'string',
                                description: 'The account name (required)'
                            },
                            name: {
                                type: 'string',
                                description: 'Investigation name (required)',
                                minLength: 1
                            },
                            description: {
                                type: 'string',
                                description: 'Investigation description'
                            },
                            priority: {
                                type: 'string',
                                description: 'Investigation priority',
                                enum: ['low', 'medium', 'high', 'critical'],
                                default: 'medium'
                            },
                            assignee: {
                                type: 'string',
                                description: 'Username to assign the investigation to'
                            },
                            tags: {
                                type: 'array',
                                items: {
                                    type: 'string'
                                },
                                description: 'Tags for the investigation'
                            },
                            alarm_ids: {
                                type: 'array',
                                items: {
                                    type: 'string'
                                },
                                description: 'Alarm UUIDs to include in the investigation'
                            },
                            event_ids: {
                                type: 'array',
                                items: {
                                    type: 'string'
                                },
                                description: 'Event UUIDs to include in the investigation'
                            }
                        },
                        required: ['account_name', 'name']
                    }
                },
                {
                    name: 'update_investigation',
                    description: 'Update an existing investigation',
                    inputSchema: {
                        type: 'object',
                        properties: {
                            investigation_id: {
                                type: 'string',
                                description: 'The UUID of the investigation to update'
                            },
                            name: {
                                type: 'string',
                                description: 'New investigation name'
                            },
                            description: {
                                type: 'string',
                                description: 'New investigation description'
                            },
                            status: {
                                type: 'string',
                                description: 'New investigation status',
                                enum: ['open', 'closed', 'in_progress', 'resolved']
                            },
                            priority: {
                                type: 'string',
                                description: 'New investigation priority',
                                enum: ['low', 'medium', 'high', 'critical']
                            },
                            assignee: {
                                type: 'string',
                                description: 'New assignee username'
                            },
                            tags: {
                                type: 'array',
                                items: {
                                    type: 'string'
                                },
                                description: 'New tags for the investigation'
                            }
                        },
                        required: ['investigation_id']
                    }
                },
                {
                    name: 'add_investigation_note',
                    description: 'Add a note to an investigation',
                    inputSchema: {
                        type: 'object',
                        properties: {
                            investigation_id: {
                                type: 'string',
                                description: 'The UUID of the investigation'
                            },
                            content: {
                                type: 'string',
                                description: 'Note content',
                                minLength: 1
                            }
                        },
                        required: ['investigation_id', 'content']
                    }
                },
                {
                    name: 'delete_investigation',
                    description: 'Delete an investigation',
                    inputSchema: {
                        type: 'object',
                        properties: {
                            investigation_id: {
                                type: 'string',
                                description: 'The UUID of the investigation to delete'
                            }
                        },
                        required: ['investigation_id']
                    }
                },
                // Legacy OTX API tools (for backward compatibility)
                {
                    name: 'search_pulses',
                    description: 'Search for threat intelligence pulses in AlienVault OTX (Legacy API)',
                    inputSchema: {
                        type: 'object',
                        properties: {
                            query: {
                                type: 'string',
                                description: 'Search query for threat intelligence pulses'
                            },
                            limit: {
                                type: 'number',
                                description: 'Maximum number of results to return (1-100)',
                                minimum: 1,
                                maximum: 100,
                                default: 10
                            }
                        },
                        required: ['query']
                    }
                },
                {
                    name: 'get_indicator',
                    description: 'Get detailed information about a specific indicator (IP, domain, hash, etc.) from OTX (Legacy API)',
                    inputSchema: {
                        type: 'object',
                        properties: {
                            indicator: {
                                type: 'string',
                                description: 'The indicator to lookup (IP address, domain, file hash, etc.)'
                            },
                            section: {
                                type: 'string',
                                description: 'Specific section to retrieve (general, reputation, geo, malware, whois, etc.)',
                                enum: ['general', 'reputation', 'geo', 'malware', 'whois', 'url_list', 'passive_dns']
                            }
                        },
                        required: ['indicator']
                    }
                },
                {
                    name: 'get_pulse',
                    description: 'Get detailed information about a specific threat intelligence pulse from OTX (Legacy API)',
                    inputSchema: {
                        type: 'object',
                        properties: {
                            pulse_id: {
                                type: 'string',
                                description: 'The ID of the pulse to retrieve'
                            }
                        },
                        required: ['pulse_id']
                    }
                }
            ]
        };
    }
    /**
     * Handle tool calls
     */
    async callTool(request) {
        const { name, arguments: args } = request.params;
        try {
            switch (name) {
                // USM Anywhere API v2.0 tools
                case 'get_alarms':
                    return await this.handleGetAlarms(args);
                case 'get_events':
                    return await this.handleGetEvents(args);
                case 'get_alarm_details':
                    return await this.handleGetAlarmDetails(args);
                case 'get_event_details':
                    return await this.handleGetEventDetails(args);
                // Investigation Management tools
                case 'get_investigations':
                    return await this.handleGetInvestigations(args);
                case 'get_investigation_details':
                    return await this.handleGetInvestigationDetails(args);
                case 'create_investigation':
                    return await this.handleCreateInvestigation(args);
                case 'update_investigation':
                    return await this.handleUpdateInvestigation(args);
                case 'add_investigation_note':
                    return await this.handleAddInvestigationNote(args);
                case 'delete_investigation':
                    return await this.handleDeleteInvestigation(args);
                // Legacy OTX API tools
                case 'search_pulses':
                    return await this.handleSearchPulses(args);
                case 'get_indicator':
                    return await this.handleGetIndicator(args);
                case 'get_pulse':
                    return await this.handleGetPulse(args);
                default:
                    throw new Error(`Unknown tool: ${name}`);
            }
        }
        catch (error) {
            return {
                content: [
                    {
                        type: 'text',
                        text: `Error: ${error instanceof Error ? error.message : 'Unknown error occurred'}`
                    }
                ],
                isError: true
            };
        }
    }
    // USM Anywhere API v2.0 handlers
    async handleGetAlarms(args) {
        const validatedArgs = GetAlarmsArgsSchema.parse(args);
        // Parse timestamp parameters if provided
        const timestampOccuredGte = validatedArgs.timestamp_occured_gte
            ? this.alienVaultService.parseTimestamp(validatedArgs.timestamp_occured_gte)
            : undefined;
        const timestampOccuredLte = validatedArgs.timestamp_occured_lte
            ? this.alienVaultService.parseTimestamp(validatedArgs.timestamp_occured_lte)
            : undefined;
        const alarms = await this.alienVaultService.getAlarms(validatedArgs.account_name, validatedArgs.page, validatedArgs.size, validatedArgs.sort, validatedArgs.suppressed, validatedArgs.priority, validatedArgs.status, timestampOccuredGte, timestampOccuredLte);
        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify({
                        account_name: validatedArgs.account_name,
                        page: alarms.page,
                        total_alarms: alarms.page.totalElements,
                        alarms: alarms._embedded.alarms.map(alarm => ({
                            uuid: alarm.uuid,
                            rule_name: alarm.rule_name || 'Unknown',
                            priority: alarm.priority,
                            priority_label: alarm.priority_label || 'unknown',
                            status: alarm.status,
                            timestamp_occured: alarm.timestamp_occured,
                            timestamp_received: alarm.timestamp_received,
                            source_name: alarm.source_name,
                            destination_name: alarm.destination_name,
                            source_username: alarm.source_username,
                            destination_username: alarm.destination_username,
                            suppressed: alarm.suppressed,
                            rule_intent: alarm.rule_intent,
                            rule_method: alarm.rule_method,
                            rule_strategy: alarm.rule_strategy,
                            alarm_events_count: alarm.alarm_events_count
                        }))
                    }, null, 2)
                }
            ]
        };
    }
    async handleGetEvents(args) {
        const validatedArgs = GetEventsArgsSchema.parse(args);
        // Parse timestamp parameters if provided
        const timestampOccuredGte = validatedArgs.timestamp_occured_gte
            ? this.alienVaultService.parseTimestamp(validatedArgs.timestamp_occured_gte)
            : undefined;
        const timestampOccuredLte = validatedArgs.timestamp_occured_lte
            ? this.alienVaultService.parseTimestamp(validatedArgs.timestamp_occured_lte)
            : undefined;
        const events = await this.alienVaultService.getEvents(validatedArgs.account_name, validatedArgs.page, validatedArgs.size, validatedArgs.sort, validatedArgs.suppressed, validatedArgs.plugin, validatedArgs.event_name, validatedArgs.source_name, validatedArgs.sensor_uuid, validatedArgs.source_username, timestampOccuredGte, timestampOccuredLte);
        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify({
                        account_name: validatedArgs.account_name,
                        page: events.page,
                        total_events: events.page.totalElements,
                        events: events._embedded?.events?.map(event => ({
                            uuid: event.uuid,
                            account_name: event.account_name,
                            event_name: event.event_name,
                            event_type: event.event_type,
                            timestamp_occured: event.timestamp_occured,
                            timestamp_received: event.timestamp_received,
                            source_canonical: event.source_canonical,
                            destination_canonical: event.destination_canonical,
                            plugin: event.plugin,
                            plugin_device_type: event.plugin_device_type,
                            has_alarm: event.has_alarm,
                            suppressed: event.suppressed,
                            app_name: event.app_name,
                            packet_type: event.packet_type
                        })) || []
                    }, null, 2)
                }
            ]
        };
    }
    async handleGetAlarmDetails(args) {
        const validatedArgs = GetAlarmDetailsArgsSchema.parse(args);
        const alarm = await this.alienVaultService.getAlarmDetails(validatedArgs.alarm_id);
        if (!alarm) {
            return {
                content: [
                    {
                        type: 'text',
                        text: `No alarm found with ID: ${validatedArgs.alarm_id}`
                    }
                ]
            };
        }
        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify(alarm, null, 2)
                }
            ]
        };
    }
    async handleGetEventDetails(args) {
        const validatedArgs = GetEventDetailsArgsSchema.parse(args);
        const event = await this.alienVaultService.getEventDetails(validatedArgs.event_id);
        if (!event) {
            return {
                content: [
                    {
                        type: 'text',
                        text: `No event found with ID: ${validatedArgs.event_id}`
                    }
                ]
            };
        }
        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify(event, null, 2)
                }
            ]
        };
    }
    // Legacy OTX API handlers
    async handleSearchPulses(args) {
        const validatedArgs = SearchPulsesArgsSchema.parse(args);
        const pulses = await this.alienVaultService.searchPulses(validatedArgs.query, validatedArgs.limit);
        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify({
                        query: validatedArgs.query,
                        count: pulses.length,
                        pulses: pulses.map(pulse => ({
                            id: pulse.id,
                            name: pulse.name,
                            description: pulse.description,
                            author: pulse.author_name,
                            created: pulse.created,
                            modified: pulse.modified,
                            tags: pulse.tags,
                            indicators_count: pulse.indicators.length,
                            targeted_countries: pulse.targeted_countries,
                            malware_families: pulse.malware_families,
                            industries: pulse.industries
                        }))
                    }, null, 2)
                }
            ]
        };
    }
    async handleGetIndicator(args) {
        const validatedArgs = GetIndicatorArgsSchema.parse(args);
        const indicator = await this.alienVaultService.getIndicator(validatedArgs.indicator, validatedArgs.section);
        if (!indicator) {
            return {
                content: [
                    {
                        type: 'text',
                        text: `No information found for indicator: ${validatedArgs.indicator}`
                    }
                ]
            };
        }
        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify({
                        indicator: validatedArgs.indicator,
                        section: validatedArgs.section || 'general',
                        data: indicator
                    }, null, 2)
                }
            ]
        };
    }
    async handleGetPulse(args) {
        const validatedArgs = GetPulseArgsSchema.parse(args);
        const pulse = await this.alienVaultService.getPulse(validatedArgs.pulse_id);
        if (!pulse) {
            return {
                content: [
                    {
                        type: 'text',
                        text: `No pulse found with ID: ${validatedArgs.pulse_id}`
                    }
                ]
            };
        }
        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify(pulse, null, 2)
                }
            ]
        };
    }
    // Investigation Management handlers
    async handleGetInvestigations(args) {
        const validatedArgs = GetInvestigationsArgsSchema.parse(args);
        const investigations = await this.alienVaultService.getInvestigations(validatedArgs.account_name, validatedArgs.page, validatedArgs.size, validatedArgs.sort, validatedArgs.status, validatedArgs.priority, validatedArgs.assignee, validatedArgs.created_after, validatedArgs.created_before);
        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify({
                        account_name: validatedArgs.account_name,
                        page: investigations.page,
                        total_investigations: investigations.page.totalElements,
                        investigations: investigations._embedded.investigations.map(investigation => ({
                            uuid: investigation.uuid,
                            name: investigation.name,
                            description: investigation.description,
                            status: investigation.status,
                            priority: investigation.priority,
                            assignee: investigation.assignee,
                            created_by: investigation.created_by,
                            created_at: investigation.created_at,
                            updated_at: investigation.updated_at,
                            closed_at: investigation.closed_at,
                            tags: investigation.tags,
                            alarm_count: investigation.alarm_count,
                            event_count: investigation.event_count
                        }))
                    }, null, 2)
                }
            ]
        };
    }
    async handleGetInvestigationDetails(args) {
        const validatedArgs = GetInvestigationDetailsArgsSchema.parse(args);
        const investigation = await this.alienVaultService.getInvestigationDetails(validatedArgs.investigation_id);
        if (!investigation) {
            return {
                content: [
                    {
                        type: 'text',
                        text: `No investigation found with ID: ${validatedArgs.investigation_id}`
                    }
                ]
            };
        }
        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify(investigation, null, 2)
                }
            ]
        };
    }
    async handleCreateInvestigation(args) {
        const validatedArgs = CreateInvestigationArgsSchema.parse(args);
        const investigation = await this.alienVaultService.createInvestigation(validatedArgs.account_name, {
            name: validatedArgs.name,
            description: validatedArgs.description,
            priority: validatedArgs.priority,
            assignee: validatedArgs.assignee,
            tags: validatedArgs.tags,
            alarm_ids: validatedArgs.alarm_ids,
            event_ids: validatedArgs.event_ids
        });
        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify({
                        message: 'Investigation created successfully',
                        investigation: {
                            uuid: investigation.uuid,
                            name: investigation.name,
                            description: investigation.description,
                            status: investigation.status,
                            priority: investigation.priority,
                            assignee: investigation.assignee,
                            created_by: investigation.created_by,
                            created_at: investigation.created_at,
                            tags: investigation.tags
                        }
                    }, null, 2)
                }
            ]
        };
    }
    async handleUpdateInvestigation(args) {
        const validatedArgs = UpdateInvestigationArgsSchema.parse(args);
        const investigation = await this.alienVaultService.updateInvestigation(validatedArgs.investigation_id, {
            name: validatedArgs.name,
            description: validatedArgs.description,
            status: validatedArgs.status,
            priority: validatedArgs.priority,
            assignee: validatedArgs.assignee,
            tags: validatedArgs.tags
        });
        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify({
                        message: 'Investigation updated successfully',
                        investigation: {
                            uuid: investigation.uuid,
                            name: investigation.name,
                            description: investigation.description,
                            status: investigation.status,
                            priority: investigation.priority,
                            assignee: investigation.assignee,
                            updated_at: investigation.updated_at,
                            tags: investigation.tags
                        }
                    }, null, 2)
                }
            ]
        };
    }
    async handleAddInvestigationNote(args) {
        const validatedArgs = AddInvestigationNoteArgsSchema.parse(args);
        const investigation = await this.alienVaultService.addInvestigationNote(validatedArgs.investigation_id, validatedArgs.content);
        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify({
                        message: 'Note added to investigation successfully',
                        investigation: {
                            uuid: investigation.uuid,
                            name: investigation.name,
                            notes: investigation.notes
                        }
                    }, null, 2)
                }
            ]
        };
    }
    async handleDeleteInvestigation(args) {
        const validatedArgs = DeleteInvestigationArgsSchema.parse(args);
        const success = await this.alienVaultService.deleteInvestigation(validatedArgs.investigation_id);
        if (success) {
            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify({
                            message: 'Investigation deleted successfully',
                            investigation_id: validatedArgs.investigation_id
                        }, null, 2)
                    }
                ]
            };
        }
        else {
            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify({
                            message: 'Failed to delete investigation',
                            investigation_id: validatedArgs.investigation_id
                        }, null, 2)
                    }
                ],
                isError: true
            };
        }
    }
}
//# sourceMappingURL=tools.js.map