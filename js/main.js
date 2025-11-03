document.addEventListener('DOMContentLoaded', async () => {
    UI.initializeEventListeners();
    
    // Immediately show default content
    UI.updateProfile(DEFAULT_CONTENT.profile);
    UI.setInitialLoadingState(true); // Show loading only for skills and projects sections

    try {
        // Start fetching all data in parallel
        const dataPromises = {
            profile: api.fetchProfile(),
            skills: api.fetchSkills(),
            projects: api.fetchProjects()
        };

        // Update each section as its data becomes available
        Promise.resolve(dataPromises.profile)
            .then(profile => UI.updateProfile(profile))
            .catch(error => console.error('Error loading profile:', error));

        // Skills and projects can load in parallel
        const [skills, projects] = await Promise.all([
            dataPromises.skills,
            dataPromises.projects
        ]);

        UI.updateSkills(skills);
        UI.updateProjects(projects);
    } catch (error) {
        console.error('Error loading dynamic content:', error);
        UI.showError('Some content failed to load. Please refresh the page.');
    } finally {
        UI.setInitialLoadingState(false);
    }
});