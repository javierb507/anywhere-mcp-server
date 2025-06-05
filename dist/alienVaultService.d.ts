import { Pulse, Indicator, Alarm, Event, AlarmsResponse, EventsResponse } from './types';
export declare class AlienVaultService {
    private otxClient?;
    private usmClient?;
    private otxApiKey?;
    private clientId?;
    private clientSecret?;
    private subdomain?;
    private accessToken?;
    private tokenExpiry?;
    constructor(config: {
        otxApiKey?: string;
        clientId?: string;
        clientSecret?: string;
        subdomain?: string;
    });
    private getOAuthToken;
    private makeUSMRequest;
    testOTXConnection(): Promise<{
        success: boolean;
        user?: string;
        error?: string;
    }>;
    testUSMConnection(): Promise<{
        success: boolean;
        error?: string;
    }>;
    searchPulses(query: string, limit?: number): Promise<Pulse[]>;
    getPulse(pulseId: string): Promise<Pulse>;
    getIndicator(indicator: string, type?: string): Promise<Indicator>;
    private detectIndicatorType;
    getAlarms(params: {
        page?: number;
        size?: number;
        sort?: string;
        account_name: string;
        status?: string;
        priority?: string;
        timestamp_received_gte?: number;
        timestamp_received_lte?: number;
    }): Promise<AlarmsResponse>;
    getAlarmDetails(alarmId: string): Promise<Alarm>;
    getEvents(params: {
        page?: number;
        size?: number;
        sort?: string;
        account_name: string;
        suppressed?: boolean;
        plugin?: string;
        event_name?: string;
        source_name?: string;
        sensor_uuid?: string;
        source_username?: string;
        timestamp_occured_gte?: number;
        timestamp_occured_lte?: number;
    }): Promise<EventsResponse>;
    getEventDetails(eventId: string): Promise<Event>;
}
//# sourceMappingURL=alienVaultService.d.ts.map