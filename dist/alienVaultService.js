import axios from 'axios';
export class AlienVaultService {
    otxClient;
    usmClient;
    otxApiKey;
    clientId;
    clientSecret;
    subdomain;
    accessToken;
    tokenExpiry;
    constructor(config) {
        this.otxApiKey = config.otxApiKey;
        this.clientId = config.clientId;
        this.clientSecret = config.clientSecret;
        this.subdomain = config.subdomain;
        // Initialize OTX client if API key is provided
        if (this.otxApiKey) {
            this.otxClient = axios.create({
                baseURL: 'https://otx.alienvault.com/api/v1',
                headers: {
                    'X-OTX-API-KEY': this.otxApiKey,
                },
            });
        }
        // Initialize USM client if OAuth credentials are provided
        if (this.clientId && this.clientSecret && this.subdomain) {
            this.usmClient = axios.create({
                baseURL: `https://${this.subdomain}.alienvault.cloud/api/2.0`,
            });
        }
    }
    async getOAuthToken() {
        if (!this.clientId || !this.clientSecret || !this.subdomain) {
            throw new Error('OAuth credentials not configured');
        }
        const now = Date.now();
        if (this.accessToken && this.tokenExpiry && now < this.tokenExpiry) {
            return this.accessToken;
        }
        try {
            const tokenUrl = `https://${this.subdomain}.alienvault.cloud/api/2.0/oauth/token`;
            // Use Basic authentication as required by USM Anywhere API
            const credentials = Buffer.from(`${this.clientId}:${this.clientSecret}`).toString('base64');
            const response = await axios.post(tokenUrl, 'grant_type=client_credentials', {
                headers: {
                    'Authorization': `Basic ${credentials}`,
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
            });
            const { access_token, expire_in } = response.data;
            this.accessToken = access_token;
            this.tokenExpiry = now + (expire_in * 1000) - 60000; // Refresh 1 minute before expiry
            return this.accessToken; // Non-null assertion since we just set it
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                throw new Error(`OAuth authentication failed: ${error.response?.status} ${error.response?.statusText}`);
            }
            throw error;
        }
    }
    async makeUSMRequest(endpoint, params) {
        if (!this.usmClient) {
            throw new Error('USM Anywhere client not initialized');
        }
        const token = await this.getOAuthToken();
        const response = await this.usmClient.get(endpoint, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            params,
        });
        return response.data;
    }
    // Test connection methods
    async testOTXConnection() {
        if (!this.otxClient) {
            return { success: false, error: 'OTX API key not configured' };
        }
        try {
            const response = await this.otxClient.get('/user/me');
            return { success: true, user: response.data.username };
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                return { success: false, error: `${error.response?.status}: ${error.response?.statusText}` };
            }
            return { success: false, error: String(error) };
        }
    }
    async testUSMConnection() {
        if (!this.usmClient) {
            return { success: false, error: 'USM Anywhere credentials not configured' };
        }
        try {
            await this.getOAuthToken();
            return { success: true };
        }
        catch (error) {
            return { success: false, error: String(error) };
        }
    }
    // OTX API methods
    async searchPulses(query, limit = 20) {
        if (!this.otxClient) {
            throw new Error('OTX API not configured');
        }
        const response = await this.otxClient.get('/pulses/subscribed', {
            params: { q: query, limit },
        });
        return response.data.results;
    }
    async getPulse(pulseId) {
        if (!this.otxClient) {
            throw new Error('OTX API not configured');
        }
        const response = await this.otxClient.get(`/pulses/${pulseId}`);
        return response.data;
    }
    async getIndicator(indicator, type) {
        if (!this.otxClient) {
            throw new Error('OTX API not configured');
        }
        const indicatorType = type || this.detectIndicatorType(indicator);
        const response = await this.otxClient.get(`/indicators/${indicatorType}/${indicator}/general`);
        return response.data;
    }
    detectIndicatorType(indicator) {
        // IP address
        if (/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(indicator)) {
            return 'IPv4';
        }
        // Domain
        if (/^[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9]\.[a-zA-Z]{2,}$/.test(indicator)) {
            return 'domain';
        }
        // URL
        if (indicator.startsWith('http://') || indicator.startsWith('https://')) {
            return 'url';
        }
        // Hash (MD5, SHA1, SHA256)
        if (/^[a-fA-F0-9]{32}$/.test(indicator)) {
            return 'file';
        }
        if (/^[a-fA-F0-9]{40}$/.test(indicator)) {
            return 'file';
        }
        if (/^[a-fA-F0-9]{64}$/.test(indicator)) {
            return 'file';
        }
        return 'general';
    }
    // USM Anywhere API methods
    async getAlarms(params) {
        return this.makeUSMRequest('/alarms', params);
    }
    async getAlarmDetails(alarmId) {
        return this.makeUSMRequest(`/alarms/${alarmId}`);
    }
    async getEvents(params) {
        return this.makeUSMRequest('/events', params);
    }
    async getEventDetails(eventId) {
        return this.makeUSMRequest(`/events/${eventId}`);
    }
}
//# sourceMappingURL=alienVaultService.js.map