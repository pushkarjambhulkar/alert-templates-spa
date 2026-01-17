// ============================================
// ADVANCED SEARCH COMPONENT (Reusable)
// ============================================

define(['knockout'], function (ko) {
    'use strict';

    function AdvancedSearchComponent(params) {
        var self = this;

        self.visible = params.visible;

        // DIRECT OBSERVABLES FROM PARENT
        self.folder = params.filters.folder;
        self.recurringAlerts = params.filters.recurringAlerts;
        self.availableForQuickPublish = params.filters.availableForQuickPublish;
        self.availableForMobilePublishing = params.filters.availableForMobilePublishing;

        self.onSearch = params.onSearch || function () {};
        self.onClear = params.onClear || function () {};

        [
            self.folder,
            self.recurringAlerts,
            self.availableForQuickPublish,
            self.availableForMobilePublishing
        ].forEach(function (obs) {
            obs.subscribe(self.onSearch);
        });
    }

    AdvancedSearchComponent.prototype.reset = function () {
        this.folder('');
        this.recurringAlerts(false);
        this.availableForQuickPublish(false);
        this.availableForMobilePublishing(false);
        this.onClear();
    };

    // =============================
    // COMPONENT REGISTRATION
    // =============================
    ko.components.register('advanced-search', {
        viewModel: AdvancedSearchComponent,
        template:
            '<div class="advanced-search-panel" data-bind="visible: visible">' +

                '<div class="form-group">' +
                    '<label>Folder</label>' +
                    '<select data-bind="value: folder">' +
                        '<option value="">All Folders</option>' +
                        '<option value="System Default">System Default</option>' +
                        '<option value="test">test</option>' +
                    '</select>' +
                '</div>' +

                '<div class="form-group">' +
                    '<label>Recurring Alerts</label>' +
                    '<input type="checkbox" data-bind="checked: recurringAlerts" />' +
                '</div>' +

                '<div class="form-group">' +
                    '<label>Available for Quick Publish</label>' +
                    '<input type="checkbox" data-bind="checked: availableForQuickPublish" />' +
                '</div>' +

                '<div class="form-group">' +
                    '<label>Available for Mobile Publishing</label>' +
                    '<input type="checkbox" data-bind="checked: availableForMobilePublishing" />' +
                '</div>' +

            '</div>'
    });

    return AdvancedSearchComponent;
});
// End of advancedSearch.js