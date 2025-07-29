import { Alarm, Event, AlarmsResponse, EventsResponse, Investigation, InvestigationsResponse, CreateInvestigation, UpdateInvestigation, AdvancedQueryResponse, AdvancedQueryPerformance, QueryValidationResponse, Pulse, Indicator, DomainInfo, IPInfo } from '../types/index.js';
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
     * Get investigations from USM Anywhere
     */
    getInvestigations(accountName: string, page?: number, size?: number, sort?: string, status?: 'open' | 'closed' | 'in_progress' | 'resolved', priority?: 'low' | 'medium' | 'high' | 'critical', assignee?: string, createdAfter?: number, createdBefore?: number): Promise<InvestigationsResponse>;
    /**
     * Get investigation details by ID
     */
    getInvestigationDetails(investigationId: string): Promise<Investigation | null>;
    /**
     * Create a new investigation
     */
    createInvestigation(accountName: string, investigationData: CreateInvestigation): Promise<Investigation>;
    /**
     * Update an existing investigation
     */
    updateInvestigation(investigationId: string, updateData: UpdateInvestigation): Promise<Investigation>;
    /**
     * Delete an investigation
     */
    deleteInvestigation(investigationId: string): Promise<boolean>;
    /**
     * Add a note to an investigation
     */
    addInvestigationNote(investigationId: string, content: string): Promise<Investigation>;
    /**
     * Add alarms to an investigation
     */
    addAlarmsToInvestigation(investigationId: string, alarmIds: string[]): Promise<Investigation>;
    /**
     * Add events to an investigation
     */
    addEventsToInvestigation(investigationId: string, eventIds: string[]): Promise<Investigation>;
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
     * Execute advanced query (SQL or PPL) against USM Anywhere
     */
    executeAdvancedQuery(params: {
        tenantId: string;
        queryString: string;
        queryLanguage: 'SQL' | 'PPL';
        timeRangeStart?: number;
        timeRangeEnd?: number;
        page?: number;
        pageSize?: number;
        includePerformance?: boolean;
    }): Promise<AdvancedQueryResponse & {
        performance?: AdvancedQueryPerformance;
    }>;
    /**
     * Validate query syntax without executing it
     */
    validateQuerySyntax(queryString: string, queryLanguage: 'SQL' | 'PPL'): Promise<QueryValidationResponse>;
    /**
     * Get tenant ID from subdomain (helper method)
     */
    getTenantIdFromSubdomain(): string;
    /**
     * Assess query complexity
     */
    private assessQueryComplexity;
    /**
     * Validate SQL query syntax
     */
    private validateSQLQuery;
    /**
     * Validate PPL query syntax
     */
    private validatePPLQuery;
    /**
     * Get suggested optimizations for queries
     */
    private getSuggestedOptimizations;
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