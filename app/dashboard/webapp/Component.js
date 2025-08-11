sap.ui.define([
    "sap/ui/core/UIComponent",
    "dashboard/model/models"
], function (UIComponent, models) {
    "use strict";

    return UIComponent.extend("dashboard.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init: function () {
            // Call base component init
            UIComponent.prototype.init.apply(this, arguments);

            // Set device model
            this.setModel(models.createDeviceModel(), "device");

            // Initialize router
            this.getRouter().initialize();
        }
    });
});
