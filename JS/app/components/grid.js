// ============================================
// GRID COMPONENT (Reusable Kendo Grid)
// ============================================

define(['jquery', 'kendo'], function($, kendo) {
    'use strict';

    function GridComponent(options) {
        this.container = options.container;
        this.dataSource = options.dataSource || [];
        this.columns = options.columns || [];
        this.selectable = options.selectable !== false;
        this.pageable = options.pageable !== false;
        this.sortable = options.sortable !== false;
        this.filterable = options.filterable || false;
        this.onRowClick = options.onRowClick || null;
        this.pageSize = options.pageSize || 15;
        
        this.grid = null;
        
        this.init();
    }

    GridComponent.prototype.init = function() {
        var self = this;
        
        var gridOptions = {
            dataSource: {
                data: this.dataSource,
                pageSize: this.pageSize,
                schema: {
                    model: {
                        id: "id"
                    }
                }
            },
            columns: this.columns,
            selectable: this.selectable ? "row" : false,
            sortable: this.sortable,
            pageable: this.pageable ? {
                refresh: true,
                pageSizes: [10, 15, 20, 50],
                buttonCount: 5
            } : false,
            filterable: this.filterable,
            height: 550,
            change: function(e) {
                if (self.onRowClick) {
                    var selectedRows = this.select();
                    var dataItem = this.dataItem(selectedRows[0]);
                    self.onRowClick(dataItem);
                }
            }
        };

        this.grid = $(this.container).kendoGrid(gridOptions).data("kendoGrid");
    };

    GridComponent.prototype.refresh = function(newData) {
        if (this.grid) {
            this.grid.dataSource.data(newData);
        }
    };

    GridComponent.prototype.getSelectedRow = function() {
        if (this.grid) {
            var selectedRows = this.grid.select();
            if (selectedRows.length > 0) {
                return this.grid.dataItem(selectedRows[0]);
            }
        }
        return null;
    };

    GridComponent.prototype.clearSelection = function() {
        if (this.grid) {
            this.grid.clearSelection();
        }
    };

    GridComponent.prototype.destroy = function() {
        if (this.grid) {
            this.grid.destroy();
            $(this.container).empty();
        }
    };

    return GridComponent;
});