// ============================================
// ROUTER
// Handles navigation between views
// ============================================

define(['knockout'], function(ko) {
    'use strict';

    var router = {
        currentView: ko.observable('alert-list'),
        currentParams: ko.observable({}),
        
        init: function() {
            console.log('Router initialized');
        },
        
        navigate: function(view, params) {
            params = params || {};
            
            console.log('Router navigate called with:', view, params);
            
            switch(view) {
                case 'list':
                    this.currentView('alert-list');
                    this.currentParams({});
                    break;
                    
                case 'details':
                    this.currentParams(params);  // Set params FIRST
                    this.currentView('alert-details');  // Then change view
                    break;
                    
                default:
                    this.currentView('alert-list');
                    this.currentParams({});
            }
            
            console.log('Navigated to:', view, this.currentParams());
        }
    };

    return router;
});