document.addEventListener('DOMContentLoaded', function() {

    // --- Data for Project Galleries ---
    const projectsData = {
        'proyecto1': {
            title: 'Vivienda Unifamiliar',
            images: [
                'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2574&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1600585152225-3579fe9d9ae9?q=80&w=2670&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1600607687939-ce8a69d62d09?q=80&w=2671&auto=format&fit=crop'
            ]
        },
        'proyecto2': {
            title: 'Edificio Residencial',
            images: [
                'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2670&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1494203484021-3c454daf695d?q=80&w=2670&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1628744448845-a1bdb4274945?q=80&w=2532&auto=format&fit=crop'
            ]
        },
        'proyecto3': {
            title: 'Oficinas Corporativas',
            images: [
                'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2670&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1521737852577-684897f2f17a?q=80&w=2670&auto=format&fit=crop'
            ]
        },
        'proyecto4': {
            title: 'Remodelación Comercial',
            images: [
                'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2670&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2670&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=2574&auto=format&fit=crop'
            ]
        }
    };

    // --- Smooth Scrolling for Navigation ---
    document.querySelectorAll('.main-nav a, .logo a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetElement = document.querySelector(this.getAttribute('href'));
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // --- Project Viewer Logic ---
    const portfolioGrid = document.querySelector('.portfolio-grid');
    const projectViewer = document.getElementById('project-viewer');
    const closeViewerBtn = document.getElementById('close-viewer');
    const viewerContainer = document.getElementById('viewer-container');

    if (portfolioGrid && projectViewer && closeViewerBtn && viewerContainer) {
        
        // Event listener for opening the viewer
        portfolioGrid.addEventListener('click', function(e) {
            const projectItem = e.target.closest('.portfolio-item');
            if (projectItem) {
                const projectId = projectItem.dataset.projectId;
                const project = projectsData[projectId];
                
                if (project && project.images) {
                    // 1. Clear previous images
                    viewerContainer.innerHTML = '';

                    // 2. Load new images
                    project.images.forEach(imageUrl => {
                        const viewerItem = document.createElement('div');
                        viewerItem.className = 'viewer-item';
                        const img = document.createElement('img');
                        img.src = imageUrl;
                        img.alt = project.title;
                        viewerItem.appendChild(img);
                        viewerContainer.appendChild(viewerItem);
                    });

                    // 3. Show the viewer
                    projectViewer.classList.add('active');
                }
            }
        });

        // Event listener for closing the viewer
        closeViewerBtn.addEventListener('click', function() {
            projectViewer.classList.remove('active');
            // Optional: Clear images on close to save memory
            viewerContainer.innerHTML = '';
        });

        // Also close viewer if clicking on the background
        projectViewer.addEventListener('click', function(e) {
            if (e.target === projectViewer) {
                 projectViewer.classList.remove('active');
                 viewerContainer.innerHTML = '';
            }
        });
    }
});
