import { AlienVaultService } from '../services/alienvault.js';
export declare class ToolHandlers {
    private alienVaultService;
    constructor(alienVaultService: AlienVaultService);
    /**
     * List all available tools
     */
    listTools(): Promise<{
        tools: ({
            name: string;
            description: string;
            inputSchema: {
                type: string;
                properties: {
                    account_name: {
                        type: string;
                        description: string;
                    };
                    page: {
                        type: string;
                        description: string;
                        minimum: number;
                        default: number;
                    };
                    size: {
                        type: string;
                        description: string;
                        minimum: number;
                        maximum: number;
                        default: number;
                    };
                    sort: {
                        type: string;
                        description: string;
                    };
                    suppressed: {
                        type: string;
                        description: string;
                    };
                    priority: {
                        type: string;
                        description: string;
                        enum?: undefined;
                        default?: undefined;
                    };
                    status: {
                        type: string;
                        description: string;
                        enum?: undefined;
                    };
                    timestamp_occured_gte: {
                        type: string;
                        description: string;
                    };
                    timestamp_occured_lte: {
                        type: string;
                        description: string;
                    };
                    plugin?: undefined;
                    event_name?: undefined;
                    source_name?: undefined;
                    sensor_uuid?: undefined;
                    source_username?: undefined;
                    alarm_id?: undefined;
                    event_id?: undefined;
                    assignee?: undefined;
                    created_after?: undefined;
                    created_before?: undefined;
                    investigation_id?: undefined;
                    name?: undefined;
                    description?: undefined;
                    tags?: undefined;
                    alarm_ids?: undefined;
                    event_ids?: undefined;
                    content?: undefined;
                    query?: undefined;
                    limit?: undefined;
                    indicator?: undefined;
                    section?: undefined;
                    pulse_id?: undefined;
                    query_string?: undefined;
                    query_language?: undefined;
                    time_range_start?: undefined;
                    time_range_end?: undefined;
                    page_size?: undefined;
                    include_performance?: undefined;
                    category?: undefined;
                    difficulty?: undefined;
                };
                required: string[];
            };
        } | {
            name: string;
            description: string;
            inputSchema: {
                type: string;
                properties: {
                    account_name: {
                        type: string;
                        description: string;
                    };
                    page: {
                        type: string;
                        description: string;
                        minimum: number;
                        default: number;
                    };
                    size: {
                        type: string;
                        description: string;
                        minimum: number;
                        maximum: number;
                        default: number;
                    };
                    sort: {
                        type: string;
                        description: string;
                    };
                    suppressed: {
                        type: string;
                        description: string;
                    };
                    plugin: {
                        type: string;
                        description: string;
                    };
                    event_name: {
                        type: string;
                        description: string;
                    };
                    source_name: {
                        type: string;
                        description: string;
                    };
                    sensor_uuid: {
                        type: string;
                        description: string;
                    };
                    source_username: {
                        type: string;
                        description: string;
                    };
                    timestamp_occured_gte: {
                        type: string;
                        description: string;
                    };
                    timestamp_occured_lte: {
                        type: string;
                        description: string;
                    };
                    priority?: undefined;
                    status?: undefined;
                    alarm_id?: undefined;
                    event_id?: undefined;
                    assignee?: undefined;
                    created_after?: undefined;
                    created_before?: undefined;
                    investigation_id?: undefined;
                    name?: undefined;
                    description?: undefined;
                    tags?: undefined;
                    alarm_ids?: undefined;
                    event_ids?: undefined;
                    content?: undefined;
                    query?: undefined;
                    limit?: undefined;
                    indicator?: undefined;
                    section?: undefined;
                    pulse_id?: undefined;
                    query_string?: undefined;
                    query_language?: undefined;
                    time_range_start?: undefined;
                    time_range_end?: undefined;
                    page_size?: undefined;
                    include_performance?: undefined;
                    category?: undefined;
                    difficulty?: undefined;
                };
                required: string[];
            };
        } | {
            name: string;
            description: string;
            inputSchema: {
                type: string;
                properties: {
                    alarm_id: {
                        type: string;
                        description: string;
                    };
                    account_name?: undefined;
                    page?: undefined;
                    size?: undefined;
                    sort?: undefined;
                    suppressed?: undefined;
                    priority?: undefined;
                    status?: undefined;
                    timestamp_occured_gte?: undefined;
                    timestamp_occured_lte?: undefined;
                    plugin?: undefined;
                    event_name?: undefined;
                    source_name?: undefined;
                    sensor_uuid?: undefined;
                    source_username?: undefined;
                    event_id?: undefined;
                    assignee?: undefined;
                    created_after?: undefined;
                    created_before?: undefined;
                    investigation_id?: undefined;
                    name?: undefined;
                    description?: undefined;
                    tags?: undefined;
                    alarm_ids?: undefined;
                    event_ids?: undefined;
                    content?: undefined;
                    query?: undefined;
                    limit?: undefined;
                    indicator?: undefined;
                    section?: undefined;
                    pulse_id?: undefined;
                    query_string?: undefined;
                    query_language?: undefined;
                    time_range_start?: undefined;
                    time_range_end?: undefined;
                    page_size?: undefined;
                    include_performance?: undefined;
                    category?: undefined;
                    difficulty?: undefined;
                };
                required: string[];
            };
        } | {
            name: string;
            description: string;
            inputSchema: {
                type: string;
                properties: {
                    event_id: {
                        type: string;
                        description: string;
                    };
                    account_name?: undefined;
                    page?: undefined;
                    size?: undefined;
                    sort?: undefined;
                    suppressed?: undefined;
                    priority?: undefined;
                    status?: undefined;
                    timestamp_occured_gte?: undefined;
                    timestamp_occured_lte?: undefined;
                    plugin?: undefined;
                    event_name?: undefined;
                    source_name?: undefined;
                    sensor_uuid?: undefined;
                    source_username?: undefined;
                    alarm_id?: undefined;
                    assignee?: undefined;
                    created_after?: undefined;
                    created_before?: undefined;
                    investigation_id?: undefined;
                    name?: undefined;
                    description?: undefined;
                    tags?: undefined;
                    alarm_ids?: undefined;
                    event_ids?: undefined;
                    content?: undefined;
                    query?: undefined;
                    limit?: undefined;
                    indicator?: undefined;
                    section?: undefined;
                    pulse_id?: undefined;
                    query_string?: undefined;
                    query_language?: undefined;
                    time_range_start?: undefined;
                    time_range_end?: undefined;
                    page_size?: undefined;
                    include_performance?: undefined;
                    category?: undefined;
                    difficulty?: undefined;
                };
                required: string[];
            };
        } | {
            name: string;
            description: string;
            inputSchema: {
                type: string;
                properties: {
                    account_name: {
                        type: string;
                        description: string;
                    };
                    page: {
                        type: string;
                        description: string;
                        minimum: number;
                        default: number;
                    };
                    size: {
                        type: string;
                        description: string;
                        minimum: number;
                        maximum: number;
                        default: number;
                    };
                    sort: {
                        type: string;
                        description: string;
                    };
                    status: {
                        type: string;
                        description: string;
                        enum: string[];
                    };
                    priority: {
                        type: string;
                        description: string;
                        enum: string[];
                        default?: undefined;
                    };
                    assignee: {
                        type: string;
                        description: string;
                    };
                    created_after: {
                        type: string;
                        description: string;
                    };
                    created_before: {
                        type: string;
                        description: string;
                    };
                    suppressed?: undefined;
                    timestamp_occured_gte?: undefined;
                    timestamp_occured_lte?: undefined;
                    plugin?: undefined;
                    event_name?: undefined;
                    source_name?: undefined;
                    sensor_uuid?: undefined;
                    source_username?: undefined;
                    alarm_id?: undefined;
                    event_id?: undefined;
                    investigation_id?: undefined;
                    name?: undefined;
                    description?: undefined;
                    tags?: undefined;
                    alarm_ids?: undefined;
                    event_ids?: undefined;
                    content?: undefined;
                    query?: undefined;
                    limit?: undefined;
                    indicator?: undefined;
                    section?: undefined;
                    pulse_id?: undefined;
                    query_string?: undefined;
                    query_language?: undefined;
                    time_range_start?: undefined;
                    time_range_end?: undefined;
                    page_size?: undefined;
                    include_performance?: undefined;
                    category?: undefined;
                    difficulty?: undefined;
                };
                required: string[];
            };
        } | {
            name: string;
            description: string;
            inputSchema: {
                type: string;
                properties: {
                    investigation_id: {
                        type: string;
                        description: string;
                    };
                    account_name?: undefined;
                    page?: undefined;
                    size?: undefined;
                    sort?: undefined;
                    suppressed?: undefined;
                    priority?: undefined;
                    status?: undefined;
                    timestamp_occured_gte?: undefined;
                    timestamp_occured_lte?: undefined;
                    plugin?: undefined;
                    event_name?: undefined;
                    source_name?: undefined;
                    sensor_uuid?: undefined;
                    source_username?: undefined;
                    alarm_id?: undefined;
                    event_id?: undefined;
                    assignee?: undefined;
                    created_after?: undefined;
                    created_before?: undefined;
                    name?: undefined;
                    description?: undefined;
                    tags?: undefined;
                    alarm_ids?: undefined;
                    event_ids?: undefined;
                    content?: undefined;
                    query?: undefined;
                    limit?: undefined;
                    indicator?: undefined;
                    section?: undefined;
                    pulse_id?: undefined;
                    query_string?: undefined;
                    query_language?: undefined;
                    time_range_start?: undefined;
                    time_range_end?: undefined;
                    page_size?: undefined;
                    include_performance?: undefined;
                    category?: undefined;
                    difficulty?: undefined;
                };
                required: string[];
            };
        } | {
            name: string;
            description: string;
            inputSchema: {
                type: string;
                properties: {
                    account_name: {
                        type: string;
                        description: string;
                    };
                    name: {
                        type: string;
                        description: string;
                        minLength: number;
                    };
                    description: {
                        type: string;
                        description: string;
                    };
                    priority: {
                        type: string;
                        description: string;
                        enum: string[];
                        default: string;
                    };
                    assignee: {
                        type: string;
                        description: string;
                    };
                    tags: {
                        type: string;
                        items: {
                            type: string;
                        };
                        description: string;
                    };
                    alarm_ids: {
                        type: string;
                        items: {
                            type: string;
                        };
                        description: string;
                    };
                    event_ids: {
                        type: string;
                        items: {
                            type: string;
                        };
                        description: string;
                    };
                    page?: undefined;
                    size?: undefined;
                    sort?: undefined;
                    suppressed?: undefined;
                    status?: undefined;
                    timestamp_occured_gte?: undefined;
                    timestamp_occured_lte?: undefined;
                    plugin?: undefined;
                    event_name?: undefined;
                    source_name?: undefined;
                    sensor_uuid?: undefined;
                    source_username?: undefined;
                    alarm_id?: undefined;
                    event_id?: undefined;
                    created_after?: undefined;
                    created_before?: undefined;
                    investigation_id?: undefined;
                    content?: undefined;
                    query?: undefined;
                    limit?: undefined;
                    indicator?: undefined;
                    section?: undefined;
                    pulse_id?: undefined;
                    query_string?: undefined;
                    query_language?: undefined;
                    time_range_start?: undefined;
                    time_range_end?: undefined;
                    page_size?: undefined;
                    include_performance?: undefined;
                    category?: undefined;
                    difficulty?: undefined;
                };
                required: string[];
            };
        } | {
            name: string;
            description: string;
            inputSchema: {
                type: string;
                properties: {
                    investigation_id: {
                        type: string;
                        description: string;
                    };
                    name: {
                        type: string;
                        description: string;
                        minLength?: undefined;
                    };
                    description: {
                        type: string;
                        description: string;
                    };
                    status: {
                        type: string;
                        description: string;
                        enum: string[];
                    };
                    priority: {
                        type: string;
                        description: string;
                        enum: string[];
                        default?: undefined;
                    };
                    assignee: {
                        type: string;
                        description: string;
                    };
                    tags: {
                        type: string;
                        items: {
                            type: string;
                        };
                        description: string;
                    };
                    account_name?: undefined;
                    page?: undefined;
                    size?: undefined;
                    sort?: undefined;
                    suppressed?: undefined;
                    timestamp_occured_gte?: undefined;
                    timestamp_occured_lte?: undefined;
                    plugin?: undefined;
                    event_name?: undefined;
                    source_name?: undefined;
                    sensor_uuid?: undefined;
                    source_username?: undefined;
                    alarm_id?: undefined;
                    event_id?: undefined;
                    created_after?: undefined;
                    created_before?: undefined;
                    alarm_ids?: undefined;
                    event_ids?: undefined;
                    content?: undefined;
                    query?: undefined;
                    limit?: undefined;
                    indicator?: undefined;
                    section?: undefined;
                    pulse_id?: undefined;
                    query_string?: undefined;
                    query_language?: undefined;
                    time_range_start?: undefined;
                    time_range_end?: undefined;
                    page_size?: undefined;
                    include_performance?: undefined;
                    category?: undefined;
                    difficulty?: undefined;
                };
                required: string[];
            };
        } | {
            name: string;
            description: string;
            inputSchema: {
                type: string;
                properties: {
                    investigation_id: {
                        type: string;
                        description: string;
                    };
                    content: {
                        type: string;
                        description: string;
                        minLength: number;
                    };
                    account_name?: undefined;
                    page?: undefined;
                    size?: undefined;
                    sort?: undefined;
                    suppressed?: undefined;
                    priority?: undefined;
                    status?: undefined;
                    timestamp_occured_gte?: undefined;
                    timestamp_occured_lte?: undefined;
                    plugin?: undefined;
                    event_name?: undefined;
                    source_name?: undefined;
                    sensor_uuid?: undefined;
                    source_username?: undefined;
                    alarm_id?: undefined;
                    event_id?: undefined;
                    assignee?: undefined;
                    created_after?: undefined;
                    created_before?: undefined;
                    name?: undefined;
                    description?: undefined;
                    tags?: undefined;
                    alarm_ids?: undefined;
                    event_ids?: undefined;
                    query?: undefined;
                    limit?: undefined;
                    indicator?: undefined;
                    section?: undefined;
                    pulse_id?: undefined;
                    query_string?: undefined;
                    query_language?: undefined;
                    time_range_start?: undefined;
                    time_range_end?: undefined;
                    page_size?: undefined;
                    include_performance?: undefined;
                    category?: undefined;
                    difficulty?: undefined;
                };
                required: string[];
            };
        } | {
            name: string;
            description: string;
            inputSchema: {
                type: string;
                properties: {
                    query: {
                        type: string;
                        description: string;
                    };
                    limit: {
                        type: string;
                        description: string;
                        minimum: number;
                        maximum: number;
                        default: number;
                    };
                    account_name?: undefined;
                    page?: undefined;
                    size?: undefined;
                    sort?: undefined;
                    suppressed?: undefined;
                    priority?: undefined;
                    status?: undefined;
                    timestamp_occured_gte?: undefined;
                    timestamp_occured_lte?: undefined;
                    plugin?: undefined;
                    event_name?: undefined;
                    source_name?: undefined;
                    sensor_uuid?: undefined;
                    source_username?: undefined;
                    alarm_id?: undefined;
                    event_id?: undefined;
                    assignee?: undefined;
                    created_after?: undefined;
                    created_before?: undefined;
                    investigation_id?: undefined;
                    name?: undefined;
                    description?: undefined;
                    tags?: undefined;
                    alarm_ids?: undefined;
                    event_ids?: undefined;
                    content?: undefined;
                    indicator?: undefined;
                    section?: undefined;
                    pulse_id?: undefined;
                    query_string?: undefined;
                    query_language?: undefined;
                    time_range_start?: undefined;
                    time_range_end?: undefined;
                    page_size?: undefined;
                    include_performance?: undefined;
                    category?: undefined;
                    difficulty?: undefined;
                };
                required: string[];
            };
        } | {
            name: string;
            description: string;
            inputSchema: {
                type: string;
                properties: {
                    indicator: {
                        type: string;
                        description: string;
                    };
                    section: {
                        type: string;
                        description: string;
                        enum: string[];
                    };
                    account_name?: undefined;
                    page?: undefined;
                    size?: undefined;
                    sort?: undefined;
                    suppressed?: undefined;
                    priority?: undefined;
                    status?: undefined;
                    timestamp_occured_gte?: undefined;
                    timestamp_occured_lte?: undefined;
                    plugin?: undefined;
                    event_name?: undefined;
                    source_name?: undefined;
                    sensor_uuid?: undefined;
                    source_username?: undefined;
                    alarm_id?: undefined;
                    event_id?: undefined;
                    assignee?: undefined;
                    created_after?: undefined;
                    created_before?: undefined;
                    investigation_id?: undefined;
                    name?: undefined;
                    description?: undefined;
                    tags?: undefined;
                    alarm_ids?: undefined;
                    event_ids?: undefined;
                    content?: undefined;
                    query?: undefined;
                    limit?: undefined;
                    pulse_id?: undefined;
                    query_string?: undefined;
                    query_language?: undefined;
                    time_range_start?: undefined;
                    time_range_end?: undefined;
                    page_size?: undefined;
                    include_performance?: undefined;
                    category?: undefined;
                    difficulty?: undefined;
                };
                required: string[];
            };
        } | {
            name: string;
            description: string;
            inputSchema: {
                type: string;
                properties: {
                    pulse_id: {
                        type: string;
                        description: string;
                    };
                    account_name?: undefined;
                    page?: undefined;
                    size?: undefined;
                    sort?: undefined;
                    suppressed?: undefined;
                    priority?: undefined;
                    status?: undefined;
                    timestamp_occured_gte?: undefined;
                    timestamp_occured_lte?: undefined;
                    plugin?: undefined;
                    event_name?: undefined;
                    source_name?: undefined;
                    sensor_uuid?: undefined;
                    source_username?: undefined;
                    alarm_id?: undefined;
                    event_id?: undefined;
                    assignee?: undefined;
                    created_after?: undefined;
                    created_before?: undefined;
                    investigation_id?: undefined;
                    name?: undefined;
                    description?: undefined;
                    tags?: undefined;
                    alarm_ids?: undefined;
                    event_ids?: undefined;
                    content?: undefined;
                    query?: undefined;
                    limit?: undefined;
                    indicator?: undefined;
                    section?: undefined;
                    query_string?: undefined;
                    query_language?: undefined;
                    time_range_start?: undefined;
                    time_range_end?: undefined;
                    page_size?: undefined;
                    include_performance?: undefined;
                    category?: undefined;
                    difficulty?: undefined;
                };
                required: string[];
            };
        } | {
            name: string;
            description: string;
            inputSchema: {
                type: string;
                properties: {
                    account_name: {
                        type: string;
                        description: string;
                    };
                    query_string: {
                        type: string;
                        description: string;
                    };
                    query_language: {
                        type: string;
                        description: string;
                        enum: string[];
                        default: string;
                    };
                    time_range_start: {
                        type: string[];
                        description: string;
                    };
                    time_range_end: {
                        type: string[];
                        description: string;
                    };
                    page: {
                        type: string;
                        description: string;
                        minimum: number;
                        default: number;
                    };
                    page_size: {
                        type: string;
                        description: string;
                        minimum: number;
                        maximum: number;
                        default: number;
                    };
                    include_performance: {
                        type: string;
                        description: string;
                        default: boolean;
                    };
                    size?: undefined;
                    sort?: undefined;
                    suppressed?: undefined;
                    priority?: undefined;
                    status?: undefined;
                    timestamp_occured_gte?: undefined;
                    timestamp_occured_lte?: undefined;
                    plugin?: undefined;
                    event_name?: undefined;
                    source_name?: undefined;
                    sensor_uuid?: undefined;
                    source_username?: undefined;
                    alarm_id?: undefined;
                    event_id?: undefined;
                    assignee?: undefined;
                    created_after?: undefined;
                    created_before?: undefined;
                    investigation_id?: undefined;
                    name?: undefined;
                    description?: undefined;
                    tags?: undefined;
                    alarm_ids?: undefined;
                    event_ids?: undefined;
                    content?: undefined;
                    query?: undefined;
                    limit?: undefined;
                    indicator?: undefined;
                    section?: undefined;
                    pulse_id?: undefined;
                    category?: undefined;
                    difficulty?: undefined;
                };
                required: string[];
            };
        } | {
            name: string;
            description: string;
            inputSchema: {
                type: string;
                properties: {
                    query_string: {
                        type: string;
                        description: string;
                    };
                    query_language: {
                        type: string;
                        description: string;
                        enum: string[];
                        default: string;
                    };
                    account_name?: undefined;
                    page?: undefined;
                    size?: undefined;
                    sort?: undefined;
                    suppressed?: undefined;
                    priority?: undefined;
                    status?: undefined;
                    timestamp_occured_gte?: undefined;
                    timestamp_occured_lte?: undefined;
                    plugin?: undefined;
                    event_name?: undefined;
                    source_name?: undefined;
                    sensor_uuid?: undefined;
                    source_username?: undefined;
                    alarm_id?: undefined;
                    event_id?: undefined;
                    assignee?: undefined;
                    created_after?: undefined;
                    created_before?: undefined;
                    investigation_id?: undefined;
                    name?: undefined;
                    description?: undefined;
                    tags?: undefined;
                    alarm_ids?: undefined;
                    event_ids?: undefined;
                    content?: undefined;
                    query?: undefined;
                    limit?: undefined;
                    indicator?: undefined;
                    section?: undefined;
                    pulse_id?: undefined;
                    time_range_start?: undefined;
                    time_range_end?: undefined;
                    page_size?: undefined;
                    include_performance?: undefined;
                    category?: undefined;
                    difficulty?: undefined;
                };
                required: string[];
            };
        } | {
            name: string;
            description: string;
            inputSchema: {
                type: string;
                properties: {
                    category: {
                        type: string;
                        description: string;
                        enum: string[];
                    };
                    query_language: {
                        type: string;
                        description: string;
                        enum: string[];
                        default: string;
                    };
                    difficulty: {
                        type: string;
                        description: string;
                        enum: string[];
                    };
                    account_name?: undefined;
                    page?: undefined;
                    size?: undefined;
                    sort?: undefined;
                    suppressed?: undefined;
                    priority?: undefined;
                    status?: undefined;
                    timestamp_occured_gte?: undefined;
                    timestamp_occured_lte?: undefined;
                    plugin?: undefined;
                    event_name?: undefined;
                    source_name?: undefined;
                    sensor_uuid?: undefined;
                    source_username?: undefined;
                    alarm_id?: undefined;
                    event_id?: undefined;
                    assignee?: undefined;
                    created_after?: undefined;
                    created_before?: undefined;
                    investigation_id?: undefined;
                    name?: undefined;
                    description?: undefined;
                    tags?: undefined;
                    alarm_ids?: undefined;
                    event_ids?: undefined;
                    content?: undefined;
                    query?: undefined;
                    limit?: undefined;
                    indicator?: undefined;
                    section?: undefined;
                    pulse_id?: undefined;
                    query_string?: undefined;
                    time_range_start?: undefined;
                    time_range_end?: undefined;
                    page_size?: undefined;
                    include_performance?: undefined;
                };
                required: never[];
            };
        })[];
    }>;
    /**
     * Handle tool calls
     */
    callTool(request: any): Promise<{
        content: {
            type: string;
            text: string;
        }[];
    }>;
    private handleGetAlarms;
    private handleGetEvents;
    private handleGetAlarmDetails;
    private handleGetEventDetails;
    private handleSearchPulses;
    private handleGetIndicator;
    private handleGetPulse;
    private handleGetInvestigations;
    private handleGetInvestigationDetails;
    private handleCreateInvestigation;
    private handleUpdateInvestigation;
    private handleAddInvestigationNote;
    private handleDeleteInvestigation;
    private handleExecuteAdvancedQuery;
    private handleValidateQuerySyntax;
    private handleGetQueryExamples;
    private parseTimeRange;
    private getQueryExamplesByCategory;
}
//# sourceMappingURL=tools.d.ts.map