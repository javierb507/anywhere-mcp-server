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
                    };
                    status: {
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
                    plugin?: undefined;
                    event_name?: undefined;
                    source_name?: undefined;
                    sensor_uuid?: undefined;
                    source_username?: undefined;
                    alarm_id?: undefined;
                    event_id?: undefined;
                    query?: undefined;
                    limit?: undefined;
                    indicator?: undefined;
                    section?: undefined;
                    pulse_id?: undefined;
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
                    query?: undefined;
                    limit?: undefined;
                    indicator?: undefined;
                    section?: undefined;
                    pulse_id?: undefined;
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
                    query?: undefined;
                    limit?: undefined;
                    indicator?: undefined;
                    section?: undefined;
                    pulse_id?: undefined;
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
                    query?: undefined;
                    limit?: undefined;
                    indicator?: undefined;
                    section?: undefined;
                    pulse_id?: undefined;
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
                    indicator?: undefined;
                    section?: undefined;
                    pulse_id?: undefined;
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
                    query?: undefined;
                    limit?: undefined;
                    pulse_id?: undefined;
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
                    query?: undefined;
                    limit?: undefined;
                    indicator?: undefined;
                    section?: undefined;
                };
                required: string[];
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
    } | {
        content: {
            type: string;
            text: string;
        }[];
        isError: boolean;
    }>;
    private handleGetAlarms;
    private handleGetEvents;
    private handleGetAlarmDetails;
    private handleGetEventDetails;
    private handleSearchPulses;
    private handleGetIndicator;
    private handleGetPulse;
}
//# sourceMappingURL=tools.d.ts.map