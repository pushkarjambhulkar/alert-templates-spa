// ============================================
// REQUIRE.JS CONFIGURATION
// ============================================

requirejs.config({
    baseUrl: 'js',
    
    paths: {
        // Third-party libraries from CDN
        'jquery': 'https://code.jquery.com/jquery-3.6.0.min',
        'knockout': 'https://cdnjs.cloudflare.com/ajax/libs/knockout/3.5.1/knockout-latest',
        'kendo': 'https://kendo.cdn.telerik.com/2023.1.117/js/kendo.all.min',
        
        // App modules
        'app': 'app/main',
        'router': 'app/router',
        
        // Services
        'dataService': 'app/services/dataService',
        
        // Components
        'gridComponent': 'app/components/grid',
        'searchComponent': 'app/components/searchBox',
        'breadcrumbComponent': 'app/components/breadcrumb',
        'advancedSearchComponent': 'app/components/advancedSearch',
        
        // ViewModels
        'alertListVM': 'app/viewmodels/alertTemplateListViewModel',
        'alertDetailsVM': 'app/viewmodels/alertTemplateDetailsViewModel'
    },
    
    shim: {
        'kendo': {
            deps: ['jquery'],
            exports: 'kendo'
        }
    }
});

// Start the application
require(['app'], function(app) {
    app.init();
});