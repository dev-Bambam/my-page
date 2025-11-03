class UI {
    static elements = {
        loadingOverlay: document.getElementById('loading-overlay'),
        headerName: document.getElementById('header-name'),
        heroTitle: document.getElementById('hero-title'),
        heroSubtitle: document.getElementById('hero-subtitle'),
        aboutBio: document.getElementById('about-bio'),
        socialLinks: document.getElementById('social-links'),
        skillsGrid: document.getElementById('skills-grid'),
        projectsGrid: document.getElementById('projects-grid'),
        contactInfo: document.getElementById('contact-info'),
        quickLinks: document.getElementById('quick-links'),
        mobileMenuButton: document.getElementById('mobile-menu-button'),
        mobileMenu: document.getElementById('mobile-menu'),
        currentYear: document.getElementById('current-year'),
    };

    static setInitialLoadingState(isLoading) {
        // Update loading state only for skills and projects sections
        const skillsSection = document.querySelector('#skills');
        const projectsSection = document.querySelector('#projects');
        
        if (isLoading) {
            skillsSection.classList.add('loading-section');
            projectsSection.classList.add('loading-section');
        } else {
            skillsSection.classList.remove('loading-section');
            projectsSection.classList.remove('loading-section');
        }
        
        this.elements.loadingOverlay.style.display = 'none';
    }

    static showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded shadow-lg';
        errorDiv.textContent = message;
        document.body.appendChild(errorDiv);
        setTimeout(() => errorDiv.remove(), 5000);
    }

    static updateProfile(profile) {
        this.elements.headerName.textContent = profile.nickname;
        this.elements.heroTitle.textContent = profile.full_name;
        this.elements.heroSubtitle.textContent = profile.professional_title;
        // Format and split bio into paragraphs
        const formattedBio = profile.bio
            .split(/\. (?=[A-Z])/)
            .map(sentence => {
                // Highlight key terms
                return sentence.replace(
                    /(JavaScript|TypeScript|Node\.js|Express\.js|Python|FastAPI|AI Engineer|LangGraph|Backend Developer)/g,
                    '<span class="bio-highlight">$1</span>'
                );
            })
            .reduce((paragraphs, sentence, index, array) => {
                // Group sentences into paragraphs (3-4 sentences each)
                const paragraphIndex = Math.floor(index / 3);
                if (!paragraphs[paragraphIndex]) {
                    paragraphs[paragraphIndex] = [];
                }
                paragraphs[paragraphIndex].push(sentence + (index < array.length - 1 ? '.' : ''));
                return paragraphs;
            }, [])
            .map(paragraph => `<p>${paragraph.join(' ')}</p>`)
            .join('');

        this.elements.aboutBio.innerHTML = formattedBio;

        // Update social links
        this.elements.socialLinks.innerHTML = profile.social_links.map(link => `
            <a href="${link.url}" 
               target="_blank" 
               rel="noopener noreferrer" 
               class="inline-flex items-center space-x-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors">
                <i class="fab fa-${link.platform.toLowerCase()}"></i>
                <span>${link.platform}</span>
            </a>
        `).join('');

        // Update contact info
        this.elements.contactInfo.innerHTML = `
            <div class="space-y-4">
                <div class="flex items-center space-x-3">
                    <i class="fas fa-envelope text-blue-500"></i>
                    <a href="mailto:${profile.email}" class="hover:text-blue-500 transition-colors">
                        ${profile.email}
                    </a>
                </div>
                <div class="flex items-center space-x-3">
                    <i class="fas fa-phone text-blue-500"></i>
                    <a href="tel:${profile.contact.phone_no}" class="hover:text-blue-500 transition-colors">
                        ${profile.contact.phone_no}
                    </a>
                </div>
                <div class="flex items-center space-x-3">
                    <i class="fab fa-whatsapp text-blue-500"></i>
                    <a href="https://wa.me/${profile.contact.whatsapp}" class="hover:text-blue-500 transition-colors">
                        WhatsApp
                    </a>
                </div>
            </div>
        `;
    }

    static updateSkills(skills) {
        // Group skills by category
        const skillsByCategory = skills.reduce((acc, skill) => {
            const category = skill.category || 'Other';
            if (!acc[category]) {
                acc[category] = [];
            }
            acc[category].push(skill);
            return acc;
        }, {});

        // Create HTML for each category
        this.elements.skillsGrid.innerHTML = Object.entries(skillsByCategory)
            .map(([category, categorySkills]) => `
                <div class="w-full mb-8 last:mb-0 animate-fade-in">
                    <div class="flex items-center mb-4 gap-3">
                        <div class="flex-shrink-0 w-12 h-12 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400">
                            <i class="fas ${this.getCategoryIcon(category)} text-xl"></i>
                        </div>
                        <h3 class="text-xl sm:text-2xl font-bold text-gray-100">${category}</h3>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 
                                pl-4 border-l border-indigo-500/20">
                        ${categorySkills.map(skill => `
                            <div class="bg-gray-800/30 backdrop-blur-sm p-4 rounded hover:bg-gray-800/40 
                                      transition-all duration-300 flex items-center">
                                <h4 class="text-base sm:text-lg font-medium text-gray-100">
                                    ${skill.name}
                                </h4>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `).join('');
    }
    
    static getCategoryIcon(category) {
        const icons = {
            'Backend Development': 'fa-server',
            'AI Engineering': 'fa-brain',
            'Cloud & DevOps': 'fa-cloud',
            'Programming Langugage': 'fa-code',
            'Development Tools': 'fa-tools',
            'Web Technologies': 'fa-globe',
            'Other': 'fa-cube'
        };
        return icons[category] || 'fa-cube';
    }
    static updateProjects(projects) {
        this.elements.projectsGrid.innerHTML = projects.map(project => `
            <div class="project-card glass-card p-8 rounded-lg space-y-6 animate-fade-up">
                <div class="flex items-start justify-between">
                    <div>
                        <h3 class="text-2xl font-bold mb-2">${project.title}</h3>
                        <p class="text-accents-6 leading-relaxed">${project.description}</p>
                    </div>
                    <span class="tag ${this.getStatusColor(project.status)}">
                        ${project.status}
                    </span>
                </div>
                
                <div class="flex flex-wrap gap-2">
                    ${project.tech_stack ? project.tech_stack.map(tech => `
                        <span class="tag">${tech}</span>
                    `).join('') : ''}
                </div>

                <div class="flex flex-wrap gap-6 pt-4">
                    <a href="${project.github_url}" 
                       target="_blank" 
                       rel="noopener noreferrer"
                       class="contact-item inline-flex items-center space-x-2">
                        <i class="fab fa-github text-lg"></i>
                        <span class="font-medium">GitHub</span>
                    </a>
                    ${project.live_url ? `
                        <a href="${project.live_url}" 
                           target="_blank" 
                           rel="noopener noreferrer"
                           class="contact-item inline-flex items-center space-x-2">
                            <i class="fas fa-external-link-alt text-lg"></i>
                            <span class="font-medium">Live Demo</span>
                        </a>
                    ` : ''}
                    <a href="${project.docs_url}" 
                       target="_blank" 
                       rel="noopener noreferrer"
                       class="contact-item inline-flex items-center space-x-2">
                        <i class="fas fa-book text-lg"></i>
                        <span class="font-medium">Documentation</span>
                    </a>
                </div>
            </div>
        `).join('');
    }

    static getStatusColor(status) {
        switch (status) {
            case 'Completed':
                return 'bg-success/10 text-success border-success/20';
            case 'Ongoing':
                return 'bg-warning/10 text-warning border-warning/20';
            case 'Canceled':
                return 'bg-error/10 text-error border-error/20';
            default:
                return '';
        }
    }

    static initializeEventListeners() {
        // Mobile menu toggle
        this.elements.mobileMenuButton.addEventListener('click', () => {
            const mobileMenu = this.elements.mobileMenu;
            const isHidden = mobileMenu.classList.contains('hidden');
            
            if (isHidden) {
                mobileMenu.classList.remove('hidden');
            } else {
                mobileMenu.classList.add('hidden');
            }
        });

        // Close mobile menu when clicking a link
        this.elements.mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                this.elements.mobileMenu.classList.add('hidden');
            });
        });

        // Set current year in footer
        this.elements.currentYear.textContent = new Date().getFullYear();
    }
}