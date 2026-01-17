// ============================================
// ALERT TEMPLATE DETAILS VIEW MODEL
// ============================================

define(['knockout', 'dataService', 'router'], function(ko, dataService, router) {
    'use strict';

    function AlertTemplateDetailsViewModel(params) {
        var self = this;
        
        console.log('Params received, ID:', params.id, 'Full params:', params);
        
        // Check if creating new template
        self.isNewTemplate = params.id === 'new';
        self.templateId = self.isNewTemplate ? null : params.id;
        
        // Direct observables (not nested)
        self.name = ko.observable('');
        self.description = ko.observable('');
        self.folder = ko.observable('System Default');
        self.availableForQuickPublish = ko.observable(false);
        self.availableForMobilePublishing = ko.observable(false);
        
        // Content observables
        self.severity = ko.observable('Safety');
        self.type = ko.observable('Safety');
        self.title = ko.observable('');
        self.body = ko.observable('');
        
        // Response options
        self.responseOptions = ko.observable('Custom Response Options');
        self.options = ko.observableArray([]);
        self.moreInfoLink = ko.observable('');
        
        // Methods
        self.loadTemplate = function() {
            // If creating new template, don't load data - use defaults
            if (self.isNewTemplate) {
                console.log('Creating new template - using default values');
                self.name('');
                self.description('');
                self.folder('System Default');
                self.availableForQuickPublish(false);
                self.availableForMobilePublishing(false);
                self.severity('Safety');
                self.type('Safety');
                self.title('');
                self.body('');
                self.responseOptions('Custom Response Options');
                self.options([]);
                self.moreInfoLink('');
                return;
            }
            
            // Load existing template
            console.log('Loading template ID:', self.templateId);
            dataService.getTemplateDetails(self.templateId).then(function(data) {
                console.log('Template data loaded:', data);
                if (data) {
                    self.name(data.name);
                    self.description(data.description);
                    self.folder(data.folder);
                    self.availableForQuickPublish(data.availableForQuickPublish);
                    self.availableForMobilePublishing(data.availableForMobilePublishing);
                    
                    self.severity(data.content.severity);
                    self.type(data.content.type);
                    self.title(data.content.title);
                    self.body(data.content.body);
                    
                    self.responseOptions(data.responseOptions);
                    self.options(data.options || []);
                    self.moreInfoLink(data.moreInfoLink);
                } else {
                    console.error('No data found for template ID:', self.templateId);
                }
            }).catch(function(error) {
                console.error('Error loading template:', error);
            });
        };
        
        self.save = function() {
            var templateData = {
                id: self.isNewTemplate ? null : self.templateId,
                name: self.name(),
                description: self.description(),
                folder: self.folder(),
                availableForQuickPublish: self.availableForQuickPublish(),
                availableForMobilePublishing: self.availableForMobilePublishing(),
                content: {
                    severity: self.severity(),
                    type: self.type(),
                    title: self.title(),
                    body: self.body()
                },
                responseOptions: self.responseOptions(),
                options: self.options(),
                moreInfoLink: self.moreInfoLink()
            };
            
            if (self.isNewTemplate) {
                console.log('Creating new template:', templateData);
                alert('New template created successfully!\n\nName: ' + templateData.name);
            } else {
                console.log('Updating template:', templateData);
                alert('Template saved successfully!');
            }
            
            dataService.saveTemplate(templateData).then(function(response) {
                router.navigate('list');
            });
        };
        
        self.cancel = function() {
            router.navigate('list');
        };
        
        // Initialize
        self.loadTemplate();
    }

    return AlertTemplateDetailsViewModel;
});