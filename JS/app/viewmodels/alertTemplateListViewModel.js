// ============================================
// ALERT TEMPLATE LIST VIEW MODEL
// ============================================

define(['knockout', 'jquery', 'dataService', 'gridComponent', 'router'], function(ko, $, dataService, GridComponent, router) {
    'use strict';

    function AlertTemplateListViewModel() {
        var self = this;
        
        // Observable properties
        self.alertTemplates = ko.observableArray([]);
        self.searchQuery = ko.observable('');
        self.showAdvancedSearch = ko.observable(false);
        self.selectedCount = ko.observable(0);
        
        // Advanced search filters
        self.advancedFilters = {
            folder: ko.observable(''),
            recurringAlerts: ko.observable(false),
            availableForQuickPublish: ko.observable(false),
            availableForMobilePublishing: ko.observable(false)
        };
        
        // Grid reference
        self.grid = null;
        
        // Computed properties
        self.gridResultsText = ko.computed(function() {
            var total = self.alertTemplates().length;
            return 'Showing 1-' + Math.min(15, total) + ' of ' + total + ' templates';
        });
        
        self.selectedCountText = ko.computed(function() {
            var count = self.selectedCount();
            return count > 0 ? '| ' + count + ' selected' : '';
        });
        
        self.hasSelections = ko.computed(function() {
            return self.selectedCount() > 0;
        });
        
        // Methods
        self.loadData = function() {
            dataService.getAllAlertTemplates().then(function(data) {
                self.alertTemplates(data);
                self.initializeGrid();
            });
        };
        
        self.initializeGrid = function() {
            var gridColumns = [
                { field: "name", title: "Alert Template Name", width: 300 },
                { field: "folder", title: "Folder", width: 150 },
                { field: "updatedOn", title: "Updated On", width: 180 },
                { field: "nextOccurrence", title: "Next Occurrence", width: 180 }
            ];
            
            self.grid = new GridComponent({
                container: '#alertGrid',
                dataSource: self.alertTemplates(),
                columns: gridColumns,
                pageSize: 15,
                onRowClick: function(dataItem) {
                    console.log('Grid row clicked:', dataItem);
                    console.log('Navigating to details with ID:', dataItem.id);
                    router.navigate('details', { id: dataItem.id, name: dataItem.name });
                }
            });
        };
        
        self.toggleAdvancedSearch = function() {
            self.showAdvancedSearch(!self.showAdvancedSearch());
        };
        
        self.clearAll = function() {
            if (self.grid) {
                self.grid.clearSelection();
                self.selectedCount(0);
            }
        };
        
        // New Template button click
        self.createNewTemplate = function() {
            console.log('Creating new template');
            router.navigate('details', { id: 'new', name: 'New Template' });
        };
        
        // Search functionality
        self.searchQuery.subscribe(function(query) {
            self.performSearch();
        });
        
        // Advanced filter subscriptions
        self.advancedFilters.folder.subscribe(function() {
            self.performSearch();
        });
        
        self.advancedFilters.recurringAlerts.subscribe(function() {
            self.performSearch();
        });
        
        self.advancedFilters.availableForQuickPublish.subscribe(function() {
            self.performSearch();
        });
        
        self.advancedFilters.availableForMobilePublishing.subscribe(function() {
            self.performSearch();
        });
        
        self.performSearch = function() {
            var filtered = self.alertTemplates();
            
            // Filter by search query (name)
            if (self.searchQuery()) {
                var query = self.searchQuery().toLowerCase();
                filtered = filtered.filter(function(item) {
                    return item.name.toLowerCase().indexOf(query) !== -1;
                });
            }
            
            // Filter by folder
            if (self.advancedFilters.folder()) {
                filtered = filtered.filter(function(item) {
                    return item.folder === self.advancedFilters.folder();
                });
            }
            
            // Filter by recurring alerts (has nextOccurrence)
            if (self.advancedFilters.recurringAlerts()) {
                filtered = filtered.filter(function(item) {
                    return item.nextOccurrence && item.nextOccurrence !== '';
                });
            }
            
            // Filter by Quick Publish
            if (self.advancedFilters.availableForQuickPublish()) {
                filtered = filtered.filter(function(item) {
                    return item.availableForQuickPublish === true;
                });
            }
            
            // Filter by Mobile Publishing
            if (self.advancedFilters.availableForMobilePublishing()) {
                filtered = filtered.filter(function(item) {
                    return item.availableForMobilePublishing === true;
                });
            }
            
            if (self.grid) {
                self.grid.refresh(filtered);
            }
        };
        
        // Initialize
        self.loadData();
    }

    return AlertTemplateListViewModel;
});