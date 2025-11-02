class ApiService {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }

    async handleResponse(response) {
        console.log(`API Response (${response.url}):`, {
            status: response.status,
            statusText: response.statusText,
            headers: Object.fromEntries(response.headers.entries())
        });

        if (!response.ok) {
            try {
                const error = await response.json();
                console.error('API Error:', error);
                
                // Handle specific status codes
                switch (response.status) {
                    case 404:
                        throw new Error('The requested information is not available at the moment. Please try again later.');
                    
                    case 429:
                        throw new Error('Too many requests. Please wait a moment before trying again.');
                    
                    case 500:
                        throw new Error('Unable to load data due to a server error. Please try again later.');
                    
                    default:
                        // Handle validation errors or other specific error messages
                        if (error.detail && Array.isArray(error.detail)) {
                            const messages = error.detail.map(err => err.msg).join('; ');
                            throw new Error(`Error: ${messages}`);
                        }
                        throw new Error(error.detail || error.error_description || `Failed to load data (${response.status})`);
                }
            } catch (e) {
                if (e instanceof SyntaxError) {
                    console.error('Error parsing response:', e);
                    throw new Error(`Unable to process server response (${response.status})`);
                }
                throw e;
            }
        }

        const data = await response.json();
        console.log('API Success:', data);
        return data;
    }

    async fetchProfile() {
        try {
            console.log('Fetching profile from:', `${this.baseURL}${CONFIG.ENDPOINTS.PROFILE}`);
            const response = await fetch(`${this.baseURL}${CONFIG.ENDPOINTS.PROFILE}`, {
                headers: {
                    'Accept': 'application/json'
                }
            });
            return this.handleResponse(response);
        } catch (error) {
            console.error('Error fetching profile:', error);
            throw error;
        }
    }

    async fetchSkills() {
        try {
            const response = await fetch(`${this.baseURL}${CONFIG.ENDPOINTS.SKILLS}`);
            return this.handleResponse(response);
        } catch (error) {
            console.error('Error fetching skills:', error);
            throw error;
        }
    }

    async fetchProjects() {
        try {
            const response = await fetch(`${this.baseURL}${CONFIG.ENDPOINTS.PROJECTS}`);
            return this.handleResponse(response);
        } catch (error) {
            console.error('Error fetching projects:', error);
            throw error;
        }
    }
}

const api = new ApiService(CONFIG.BASE_URL);