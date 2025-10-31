class ApiService {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }

    async handleResponse(response) {
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.err_msg || 'An error occurred');
        }
        return response.json();
    }

    async fetchProfile() {
        try {
            const response = await fetch(`${this.baseURL}${CONFIG.ENDPOINTS.PROFILE}`);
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