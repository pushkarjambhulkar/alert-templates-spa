// ============================================
// BREADCRUMB COMPONENT (Reusable)
// ============================================

define(['knockout'], function(ko) {
    'use strict';

    function BreadcrumbComponent(params) {
        var self = this;
        
        self.items = params.items || ko.observableArray([]);
        
        self.navigateTo = function(item) {
            if (item.onClick && typeof item.onClick === 'function') {
                item.onClick();
            }
        };
    }

    // Register as Knockout component
    ko.components.register('breadcrumb', {
        viewModel: BreadcrumbComponent,
        template: 
            '<div class="breadcrumb-container" data-bind="visible: items().length > 0">' +
                '<ul class="breadcrumb" data-bind="foreach: items">' +
                    '<li>' +
                        '<!-- ko if: !active -->' +
                        '<a href="#" data-bind="text: label, click: $parent.navigateTo"></a>' +
                        '<!-- /ko -->' +
                        '<!-- ko if: active -->' +
                        '<span class="active" data-bind="text: label"></span>' +
                        '<!-- /ko -->' +
                    '</li>' +
                '</ul>' +
            '</div>'
    });

    return BreadcrumbComponent;
});