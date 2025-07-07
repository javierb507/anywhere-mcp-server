import axios from 'axios';
import { OAuthTokenSchema, AlarmsResponseSchema, EventsResponseSchema, AlarmSchema, EventSchema, InvestigationSchema, InvestigationsResponseSchema, CreateInvestigationSchema, UpdateInvestigationSchema, PulseSchema, IndicatorSchema, DomainInfoSchema, IPInfoSchema } from '../types/index.js';
export class AlienVaultService {
    client;
    clientId;
    clientSecret;
    subdomain;
    baseURL;
    otxBaseURL = 'https://otx.alienvault.com/api/v1';
    accessToken = null;
    tokenExpiry = 0;
    constructor(clientId, clientSecret, subdomain) {
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        // Clean subdomain to remove any protocol or suffix (if provided)
        if (subdomain) {
            this.subdomain = subdomain.replace(/^https?:\/\//, '').replace(/\.alienvault\.cloud.*$/, '');
            this.baseURL = `https://${this.subdomain}.alienvault.cloud/api/2.0`;
        }
        else {
            this.subdomain = '';
            this.baseURL = '';
        }
        this.client = axios.create({
            timeout: 30000,
            maxRedirects: 3,
            validateStatus: (status) => status < 500, // Don't throw on 4xx errors
        });
        // Add request interceptor for better error handling
        this.client.interceptors.response.use((response) => response, (error) => {
            if (error.response?.status === 429) {
                console.warn('Rate limit exceeded, consider adding delays between requests');
            }
            return Promise.reject(error);
        });
    }
    /**
     * Authenticate using OAuth 2.0 client credentials flow
     */
    async authenticate() {
        try {
            // Use Basic authentication as required by USM Anywhere API
            const credentials = Buffer.from(`${this.clientId}:${this.clientSecret}`).toString('base64');
            const response = await this.client.post(`${this.baseURL}/oauth/token`, 'grant_type=client_credentials', {
                headers: {
                    'Authorization': `Basic ${credentials}`,
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
            });
            const tokenData = OAuthTokenSchema.parse(response.data);
            this.accessToken = tokenData.access_token;
            this.tokenExpiry = Date.now() + (tokenData.expire_in * 1000) - 60000; // Refresh 1 minute before expiry
            console.error('✓ Successfully authenticated with USM Anywhere API');
        }
        catch (error) {
            console.error('OAuth authentication failed:', error);
            throw new Error(`Failed to authenticate: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Ensure we have a valid access token
     */
    async ensureAuthenticated() {
        if (!this.accessToken || Date.now() >= this.tokenExpiry) {
            await this.authenticate();
        }
    }
    /**
     * Make an authenticated request to the USM Anywhere API
     */
    async makeAuthenticatedRequest(endpoint, params, method = 'GET', data) {
        await this.ensureAuthenticated();
        const config = {
            method: method.toUpperCase(),
            url: `${this.baseURL}${endpoint}`,
            headers: {
                'Authorization': `Bearer ${this.accessToken}`,
                'Content-Type': 'application/json',
            },
            params: method.toUpperCase() === 'GET' ? params : undefined,
            data: method.toUpperCase() !== 'GET' ? data : undefined,
        };
        const response = await this.client.request(config);
        return response.data;
    }
    /**
     * Get alarms from USM Anywhere
     */
    async getAlarms(accountName, page = 0, size = 20, sort, suppressed, priority, status, timestampOccuredGte, timestampOccuredLte) {
        try {
            // Validate required parameters
            if (!accountName?.trim()) {
                throw new Error('Account name is required');
            }
            // Validate pagination parameters
            if (page < 0) {
                throw new Error('Page number must be non-negative');
            }
            if (size < 1 || size > 100) {
                throw new Error('Page size must be between 1 and 100');
            }
            const params = {
                account_name: accountName.trim(),
                page,
                size,
            };
            if (sort)
                params.sort = sort;
            if (suppressed !== undefined)
                params.suppressed = suppressed;
            if (priority)
                params.priority = priority;
            if (status)
                params.status = status;
            if (timestampOccuredGte)
                params.timestamp_occured_gte = timestampOccuredGte;
            if (timestampOccuredLte)
                params.timestamp_occured_lte = timestampOccuredLte;
            const data = await this.makeAuthenticatedRequest('/alarms', params);
            return AlarmsResponseSchema.parse(data);
        }
        catch (error) {
            console.error('Error getting alarms:', error);
            throw new Error(`Failed to get alarms: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Get events from USM Anywhere
     */
    async getEvents(accountName, page = 0, size = 20, sort, suppressed, plugin, eventName, sourceName, sensorUuid, sourceUsername, timestampOccuredGte, timestampOccuredLte) {
        try {
            // Validate required parameters
            if (!accountName?.trim()) {
                throw new Error('Account name is required');
            }
            // Validate pagination parameters
            if (page < 0) {
                throw new Error('Page number must be non-negative');
            }
            if (size < 1 || size > 100) {
                throw new Error('Page size must be between 1 and 100');
            }
            const params = {
                account_name: accountName.trim(),
                page,
                size,
            };
            if (sort)
                params.sort = sort;
            if (suppressed !== undefined)
                params.suppressed = suppressed;
            if (plugin)
                params.plugin = plugin;
            if (eventName)
                params.event_name = eventName;
            if (sourceName)
                params.source_name = sourceName;
            if (sensorUuid)
                params.sensor_uuid = sensorUuid;
            if (sourceUsername)
                params.source_username = sourceUsername;
            if (timestampOccuredGte)
                params.timestamp_occured_gte = timestampOccuredGte;
            if (timestampOccuredLte)
                params.timestamp_occured_lte = timestampOccuredLte;
            const data = await this.makeAuthenticatedRequest('/events', params);
            return EventsResponseSchema.parse(data);
        }
        catch (error) {
            console.error('Error getting events:', error);
            throw new Error(`Failed to get events: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Get alarm details by ID
     */
    async getAlarmDetails(alarmId) {
        try {
            const data = await this.makeAuthenticatedRequest(`/alarms/${alarmId}`);
            return AlarmSchema.parse(data);
        }
        catch (error) {
            console.error('Error getting alarm details:', error);
            if (axios.isAxiosError(error) && error.response?.status === 404) {
                return null;
            }
            throw new Error(`Failed to get alarm details: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Get event details by ID
     */
    async getEventDetails(eventId) {
        try {
            const data = await this.makeAuthenticatedRequest(`/events/${eventId}`);
            return EventSchema.parse(data);
        }
        catch (error) {
            console.error('Error getting event details:', error);
            if (axios.isAxiosError(error) && error.response?.status === 404) {
                return null;
            }
            throw new Error(`Failed to get event details: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    // Investigation Management Methods (USM Anywhere API v2.0)
    /**
     * Get investigations from USM Anywhere
     */
    async getInvestigations(accountName, page = 0, size = 20, sort, status, priority, assignee, createdAfter, createdBefore) {
        try {
            // Validate required parameters
            if (!accountName?.trim()) {
                throw new Error('Account name is required');
            }
            // Validate pagination parameters
            if (page < 0) {
                throw new Error('Page number must be non-negative');
            }
            if (size < 1 || size > 100) {
                throw new Error('Page size must be between 1 and 100');
            }
            const params = {
                account_name: accountName.trim(),
                page,
                size,
            };
            if (sort)
                params.sort = sort;
            if (status)
                params.status = status;
            if (priority)
                params.priority = priority;
            if (assignee)
                params.assignee = assignee;
            if (createdAfter)
                params.created_after = createdAfter;
            if (createdBefore)
                params.created_before = createdBefore;
            const data = await this.makeAuthenticatedRequest('/investigations', params);
            return InvestigationsResponseSchema.parse(data);
        }
        catch (error) {
            console.error('Error getting investigations:', error);
            throw new Error(`Failed to get investigations: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Get investigation details by ID
     */
    async getInvestigationDetails(investigationId) {
        try {
            if (!investigationId?.trim()) {
                throw new Error('Investigation ID is required');
            }
            const data = await this.makeAuthenticatedRequest(`/investigations/${investigationId}`);
            return InvestigationSchema.parse(data);
        }
        catch (error) {
            console.error('Error getting investigation details:', error);
            if (axios.isAxiosError(error) && error.response?.status === 404) {
                return null;
            }
            throw new Error(`Failed to get investigation details: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Create a new investigation
     */
    async createInvestigation(accountName, investigationData) {
        try {
            // Validate required parameters
            if (!accountName?.trim()) {
                throw new Error('Account name is required');
            }
            // Validate investigation data
            const validatedData = CreateInvestigationSchema.parse(investigationData);
            const requestBody = {
                account_name: accountName.trim(),
                ...validatedData,
            };
            const data = await this.makeAuthenticatedRequest('/investigations', {}, 'POST', requestBody);
            return InvestigationSchema.parse(data);
        }
        catch (error) {
            console.error('Error creating investigation:', error);
            throw new Error(`Failed to create investigation: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Update an existing investigation
     */
    async updateInvestigation(investigationId, updateData) {
        try {
            if (!investigationId?.trim()) {
                throw new Error('Investigation ID is required');
            }
            // Validate update data
            const validatedData = UpdateInvestigationSchema.parse(updateData);
            const data = await this.makeAuthenticatedRequest(`/investigations/${investigationId}`, {}, 'PUT', validatedData);
            return InvestigationSchema.parse(data);
        }
        catch (error) {
            console.error('Error updating investigation:', error);
            if (axios.isAxiosError(error) && error.response?.status === 404) {
                throw new Error('Investigation not found');
            }
            throw new Error(`Failed to update investigation: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Delete an investigation
     */
    async deleteInvestigation(investigationId) {
        try {
            if (!investigationId?.trim()) {
                throw new Error('Investigation ID is required');
            }
            await this.makeAuthenticatedRequest(`/investigations/${investigationId}`, {}, 'DELETE');
            return true;
        }
        catch (error) {
            console.error('Error deleting investigation:', error);
            if (axios.isAxiosError(error) && error.response?.status === 404) {
                throw new Error('Investigation not found');
            }
            throw new Error(`Failed to delete investigation: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Add a note to an investigation
     */
    async addInvestigationNote(investigationId, content) {
        try {
            if (!investigationId?.trim()) {
                throw new Error('Investigation ID is required');
            }
            if (!content?.trim()) {
                throw new Error('Note content is required');
            }
            const requestBody = {
                content: content.trim(),
            };
            const data = await this.makeAuthenticatedRequest(`/investigations/${investigationId}/notes`, {}, 'POST', requestBody);
            return InvestigationSchema.parse(data);
        }
        catch (error) {
            console.error('Error adding investigation note:', error);
            if (axios.isAxiosError(error) && error.response?.status === 404) {
                throw new Error('Investigation not found');
            }
            throw new Error(`Failed to add investigation note: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Add alarms to an investigation
     */
    async addAlarmsToInvestigation(investigationId, alarmIds) {
        try {
            if (!investigationId?.trim()) {
                throw new Error('Investigation ID is required');
            }
            if (!alarmIds || alarmIds.length === 0) {
                throw new Error('At least one alarm ID is required');
            }
            const requestBody = {
                alarm_ids: alarmIds.filter(id => id?.trim()),
            };
            const data = await this.makeAuthenticatedRequest(`/investigations/${investigationId}/alarms`, {}, 'POST', requestBody);
            return InvestigationSchema.parse(data);
        }
        catch (error) {
            console.error('Error adding alarms to investigation:', error);
            if (axios.isAxiosError(error) && error.response?.status === 404) {
                throw new Error('Investigation not found');
            }
            throw new Error(`Failed to add alarms to investigation: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Add events to an investigation
     */
    async addEventsToInvestigation(investigationId, eventIds) {
        try {
            if (!investigationId?.trim()) {
                throw new Error('Investigation ID is required');
            }
            if (!eventIds || eventIds.length === 0) {
                throw new Error('At least one event ID is required');
            }
            const requestBody = {
                event_ids: eventIds.filter(id => id?.trim()),
            };
            const data = await this.makeAuthenticatedRequest(`/investigations/${investigationId}/events`, {}, 'POST', requestBody);
            return InvestigationSchema.parse(data);
        }
        catch (error) {
            console.error('Error adding events to investigation:', error);
            if (axios.isAxiosError(error) && error.response?.status === 404) {
                throw new Error('Investigation not found');
            }
            throw new Error(`Failed to add events to investigation: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    // Legacy OTX API methods (keeping for backward compatibility)
    // These methods use API key authentication with the OTX API
    /**
     * Initialize OTX client with API key (for legacy support)
     */
    initializeOTX(apiKey) {
        this.client.defaults.headers['X-OTX-API-KEY'] = apiKey;
    }
    /**
     * Search for threat intelligence pulses (OTX API)
     */
    async searchPulses(query, limit = 10) {
        try {
            const response = await this.client.get(`${this.otxBaseURL}/pulses/subscribed`, {
                params: {
                    q: query,
                    limit,
                },
            });
            if (!response.data || !response.data.results) {
                return [];
            }
            const pulses = response.data.results.map((pulse) => {
                try {
                    return PulseSchema.parse(pulse);
                }
                catch (error) {
                    console.warn('Failed to parse pulse:', error);
                    return null;
                }
            }).filter(Boolean);
            return pulses;
        }
        catch (error) {
            console.error('Error searching pulses:', error);
            throw new Error(`Failed to search pulses: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Get detailed information about a specific pulse (OTX API)
     */
    async getPulse(pulseId) {
        try {
            const response = await this.client.get(`${this.otxBaseURL}/pulses/${pulseId}`);
            if (!response.data) {
                return null;
            }
            return PulseSchema.parse(response.data);
        }
        catch (error) {
            console.error('Error getting pulse:', error);
            throw new Error(`Failed to get pulse: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Get general information about an indicator (OTX API)
     */
    async getIndicator(indicator, section) {
        try {
            const encodedIndicator = encodeURIComponent(indicator);
            const endpoint = section
                ? `${this.otxBaseURL}/indicators/${this.getIndicatorType(indicator)}/${encodedIndicator}/${section}`
                : `${this.otxBaseURL}/indicators/${this.getIndicatorType(indicator)}/${encodedIndicator}/general`;
            const response = await this.client.get(endpoint);
            if (!response.data) {
                return null;
            }
            const indicatorType = this.getIndicatorType(indicator);
            if (indicatorType === 'domain') {
                return DomainInfoSchema.parse(response.data);
            }
            else if (indicatorType === 'IPv4') {
                return IPInfoSchema.parse(response.data);
            }
            else {
                return IndicatorSchema.parse(response.data);
            }
        }
        catch (error) {
            console.error('Error getting indicator:', error);
            throw new Error(`Failed to get indicator: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Get reputation information for an IP address
     */
    async getIPReputation(ip) {
        try {
            const response = await this.client.get(`${this.otxBaseURL}/indicators/IPv4/${encodeURIComponent(ip)}/reputation`);
            return response.data;
        }
        catch (error) {
            console.error('Error getting IP reputation:', error);
            if (axios.isAxiosError(error) && error.response?.status === 404) {
                return null;
            }
            throw new Error(`Failed to get IP reputation: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Get geographical information for an IP address
     */
    async getIPGeo(ip) {
        try {
            const response = await this.client.get(`${this.otxBaseURL}/indicators/IPv4/${encodeURIComponent(ip)}/geo`);
            return response.data;
        }
        catch (error) {
            console.error('Error getting IP geo:', error);
            if (axios.isAxiosError(error) && error.response?.status === 404) {
                return null;
            }
            throw new Error(`Failed to get IP geo: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Get malware information for an indicator
     */
    async getMalwareInfo(indicator) {
        try {
            const indicatorType = this.getIndicatorType(indicator);
            const response = await this.client.get(`${this.otxBaseURL}/indicators/${indicatorType}/${encodeURIComponent(indicator)}/malware`);
            return response.data;
        }
        catch (error) {
            console.error('Error getting malware info:', error);
            if (axios.isAxiosError(error) && error.response?.status === 404) {
                return null;
            }
            throw new Error(`Failed to get malware info: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Get WHOIS information for a domain
     */
    async getDomainWhois(domain) {
        try {
            const response = await this.client.get(`${this.otxBaseURL}/indicators/domain/${encodeURIComponent(domain)}/whois`);
            return response.data;
        }
        catch (error) {
            console.error('Error getting domain WHOIS:', error);
            if (axios.isAxiosError(error) && error.response?.status === 404) {
                return null;
            }
            throw new Error(`Failed to get domain WHOIS: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Get URL analysis information
     */
    async getURLAnalysis(url) {
        try {
            const response = await this.client.get(`${this.otxBaseURL}/indicators/url/${encodeURIComponent(url)}/url_list`);
            return response.data;
        }
        catch (error) {
            console.error('Error getting URL analysis:', error);
            if (axios.isAxiosError(error) && error.response?.status === 404) {
                return null;
            }
            throw new Error(`Failed to get URL analysis: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Helper method to convert date strings to timestamps
     */
    parseTimestamp(dateInput) {
        if (typeof dateInput === 'number') {
            return dateInput;
        }
        if (typeof dateInput === 'string') {
            // Handle relative time strings like "24h", "7d", "30m"
            const relativeMatch = dateInput.match(/^(\d+)([hdwmy])$/i);
            if (relativeMatch) {
                const value = parseInt(relativeMatch[1]);
                const unit = relativeMatch[2].toLowerCase();
                const now = Date.now();
                switch (unit) {
                    case 'm': return now - (value * 60 * 1000);
                    case 'h': return now - (value * 60 * 60 * 1000);
                    case 'd': return now - (value * 24 * 60 * 60 * 1000);
                    case 'w': return now - (value * 7 * 24 * 60 * 60 * 1000);
                    case 'y': return now - (value * 365 * 24 * 60 * 60 * 1000);
                    default: throw new Error(`Invalid relative time unit: ${unit}`);
                }
            }
            // Try to parse as ISO date string
            const parsed = Date.parse(dateInput);
            if (isNaN(parsed)) {
                throw new Error(`Invalid date format: ${dateInput}`);
            }
            return parsed;
        }
        if (dateInput instanceof Date) {
            return dateInput.getTime();
        }
        throw new Error('Invalid date format');
    }
    /**
     * Determine the indicator type based on the indicator value
     */
    getIndicatorType(indicator) {
        const ipv4Pattern = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
        const ipv6Pattern = /^(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/;
        const md5Pattern = /^[a-fA-F0-9]{32}$/;
        const sha1Pattern = /^[a-fA-F0-9]{40}$/;
        const sha256Pattern = /^[a-fA-F0-9]{64}$/;
        const domainPattern = /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
        const urlPattern = /^https?:\/\//;
        if (ipv4Pattern.test(indicator)) {
            return 'IPv4';
        }
        else if (ipv6Pattern.test(indicator)) {
            return 'IPv6';
        }
        else if (md5Pattern.test(indicator)) {
            return 'file';
        }
        else if (sha1Pattern.test(indicator)) {
            return 'file';
        }
        else if (sha256Pattern.test(indicator)) {
            return 'file';
        }
        else if (urlPattern.test(indicator)) {
            return 'url';
        }
        else if (domainPattern.test(indicator)) {
            return 'domain';
        }
        else {
            return 'hostname';
        }
    }
    /**
     * Test the API connection
     */
    async testConnection() {
        try {
            if (!this.clientId || !this.clientSecret || !this.subdomain) {
                console.error('Missing USM Anywhere credentials');
                return false;
            }
            await this.ensureAuthenticated();
            return true;
        }
        catch (error) {
            console.error('API connection test failed:', error);
            return false;
        }
    }
    /**
     * Test OTX API connection (legacy)
     */
    async testOTXConnection() {
        try {
            const response = await this.client.get(`${this.otxBaseURL}/user/me`);
            return response.status === 200;
        }
        catch (error) {
            console.error('OTX API connection test failed:', error);
            return false;
        }
    }
}
//# sourceMappingURL=alienvault.js.map