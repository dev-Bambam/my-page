document.addEventListener('DOMContentLoaded', async () => {
    try {
        UI.initializeEventListeners();
        UI.setLoading(true);

        // Fetch all data in parallel
        const [profile, skills, projects] = await Promise.all([
            api.fetchProfile(),
            api.fetchSkills(),
            api.fetchProjects()
        ]);

        // Update UI with fetched data
        UI.updateProfile(profile);
        UI.updateSkills(skills);
        UI.updateProjects(projects);
    } catch (error) {
        console.error('Error initializing portfolio:', error);
        // Here you could show an error message to the user
    } finally {
        UI.setLoading(false);
    }
});