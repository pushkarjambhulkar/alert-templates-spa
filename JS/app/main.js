// ============================================
// MAIN APPLICATION FILE
// Entry point for the application
// ============================================

define(['knockout', 'router', 'alertListVM', 'alertDetailsVM'], function(ko, router, AlertListVM, AlertDetailsVM) {
    'use strict';

    var app = {
        init: function() {
            console.log('Application initializing...');
            
            // Initialize router
            router.init();
            
            // Create main view model
            var mainViewModel = {
                currentView: router.currentView,
                currentParams: router.currentParams,
                listViewModel: null,
                detailsViewModel: null
            };
            
            // Initialize with list view
            mainViewModel.listViewModel = new AlertListVM();
            
            // Watch for view changes
            router.currentView.subscribe(function(newView) {
                console.log('View changed to:', newView);
                
                if (newView === 'alert-list') {
                    mainViewModel.listViewModel = new AlertListVM();
                    mainViewModel.detailsViewModel = null;
                } else if (newView === 'alert-details') {
                    var params = router.currentParams();
                    console.log('Creating Details VM with params:', params);
                    mainViewModel.detailsViewModel = new AlertDetailsVM(params);
                    mainViewModel.listViewModel = null;
                }
            });
            
            // Apply Knockout bindings
            ko.applyBindings(mainViewModel, document.getElementById('app-container'));
            
            // Load initial view (list)
            router.navigate('list');
            
            console.log('Application initialized successfully!');
        }
    };

    return app;
});