import { Alarm, Event, AlarmsResponse, EventsResponse, Pulse, Indicator, DomainInfo, IPInfo } from '../types/index.js';
export declare class AlienVaultService {
    private client;
    private clientId;
    private clientSecret;
    private subdomain;
    private baseURL;
    private otxBaseURL;
    private accessToken;
    private tokenExpiry;
    constructor(clientId: string, clientSecret: string, subdomain: string);
    /**
     * Authenticate using OAuth 2.0 client credentials flow
     */
    private authenticate;
    /**
     * Ensure we have a valid access token
     */
    private ensureAuthenticated;
    /**
     * Make an authenticated request to the USM Anywhere API
     */
    private makeAuthenticatedRequest;
    /**
     * Get alarms from USM Anywhere
     */
    getAlarms(accountName: string, page?: number, size?: number, sort?: string, suppressed?: boolean, priority?: string, status?: string, timestampOccuredGte?: number, timestampOccuredLte?: number): Promise<AlarmsResponse>;
    /**
     * Get events from USM Anywhere
     */
    getEvents(accountName: string, page?: number, size?: number, sort?: string, suppressed?: boolean, plugin?: string, eventName?: string, sourceName?: string, sensorUuid?: string, sourceUsername?: string, timestampOccuredGte?: number, timestampOccuredLte?: number): Promise<EventsResponse>;
    /**
     * Get alarm details by ID
     */
    getAlarmDetails(alarmId: string): Promise<Alarm | null>;
    /**
     * Get event details by ID
     */
    getEventDetails(eventId: string): Promise<Event | null>;
    /**
     * Initialize OTX client with API key (for legacy support)
     */
    initializeOTX(apiKey: string): void;
    /**
     * Search for threat intelligence pulses (OTX API)
     */
    searchPulses(query: string, limit?: number): Promise<Pulse[]>;
    /**
     * Get detailed information about a specific pulse (OTX API)
     */
    getPulse(pulseId: string): Promise<Pulse | null>;
    /**
     * Get general information about an indicator (OTX API)
     */
    getIndicator(indicator: string, section?: string): Promise<Indicator | DomainInfo | IPInfo | null>;
    /**
     * Get reputation information for an IP address
     */
    getIPReputation(ip: string): Promise<any>;
    /**
     * Get geographical information for an IP address
     */
    getIPGeo(ip: string): Promise<any>;
    /**
     * Get malware information for an indicator
     */
    getMalwareInfo(indicator: string): Promise<any>;
    /**
     * Get WHOIS information for a domain
     */
    getDomainWhois(domain: string): Promise<any>;
    /**
     * Get URL analysis information
     */
    getURLAnalysis(url: string): Promise<any>;
    /**
     * Helper method to convert date strings to timestamps
     */
    parseTimestamp(dateInput: string | number | Date): number;
    /**
     * Determine the indicator type based on the indicator value
     */
    private getIndicatorType;
    /**
     * Test the API connection
     */
    testConnection(): Promise<boolean>;
    /**
     * Test OTX API connection (legacy)
     */
    testOTXConnection(): Promise<boolean>;
}
//# sourceMappingURL=alienvault.d.ts.map