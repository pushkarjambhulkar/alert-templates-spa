// ============================================
// DATA SERVICE
// Handles all data operations (AJAX calls)
// ============================================

define(['jquery'], function($) {
    'use strict';

    var dataService = {
        
        // Get all alert templates
        getAllAlertTemplates: function() {
            return $.ajax({
                url: 'data/alertTemplates.json',
                type: 'GET',
                dataType: 'json'
            }).then(function(response) {
                console.log('All templates loaded:', response.alertTemplates);
                return response.alertTemplates;
            }).fail(function(error) {
                console.error('Error loading alert templates:', error);
                return [];
            });
        },

        // Get template details by ID
        getTemplateDetails: function(templateId) {
            return $.ajax({
                url: 'data/alertTemplates.json',
                type: 'GET',
                dataType: 'json'
            }).then(function(response) {
                console.log('Full response:', response);
                console.log('Template details for ID ' + templateId + ':', response.templateDetails[templateId]);
                return response.templateDetails[templateId] || null;
            }).fail(function(error) {
                console.error('Error loading template details:', error);
                return null;
            });
        },

        // Save template (mock save)
        saveTemplate: function(templateData) {
            return new Promise(function(resolve, reject) {
                // Simulate API call delay
                setTimeout(function() {
                    console.log('Template saved:', templateData);
                    resolve({ success: true, message: 'Template saved successfully' });
                }, 500);
            });
        },

        // Delete template (mock delete)
        deleteTemplate: function(templateId) {
            return new Promise(function(resolve, reject) {
                setTimeout(function() {
                    console.log('Template deleted:', templateId);
                    resolve({ success: true, message: 'Template deleted successfully' });
                }, 500);
            });
        }
    };

    return dataService;
});