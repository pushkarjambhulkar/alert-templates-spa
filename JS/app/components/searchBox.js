// ============================================
// SEARCH BOX COMPONENT (Reusable)
// ============================================

define(['jquery', 'knockout'], function($, ko) {
    'use strict';

    function SearchBoxComponent(params) {
        var self = this;
        
        // Properties
        self.searchQuery = params.searchQuery || ko.observable('');
        self.placeholder = params.placeholder || 'Search...';
        self.onSearch = params.onSearch || function() {};
        
        // Subscribe to search query changes
        self.searchQuery.subscribe(function(newValue) {
            self.onSearch(newValue);
        });
    }

    SearchBoxComponent.prototype.clear = function() {
        this.searchQuery('');
    };

    // Register as Knockout component
    ko.components.register('search-box', {
        viewModel: SearchBoxComponent,
        template: 
            '<div class="search-box">' +
                '<input type="text" data-bind="value: searchQuery, valueUpdate: \'input\', attr: { placeholder: placeholder }" />' +
            '</div>'
    });

    return SearchBoxComponent;
});