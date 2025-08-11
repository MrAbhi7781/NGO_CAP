sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast" // ✅ Add this line
], function (Controller, MessageToast) {
  "use strict";

  return Controller.extend("dashboard.controller.Login", {
    onLogin: function () {
      const username = this.byId("username").getValue();
      const password = this.byId("password").getValue();

      if (username === "admin" && password === "admin123") {
        // MessageToast.show("Login successful");
        sap.ui.core.UIComponent.getRouterFor(this).navTo("AdminDashboard");
        MessageToast.show("Login successful");
      } else {

        localStorage.setItem("savedUsername", username);
        localStorage.setItem("savedPassword", password);

        MessageToast.show("Redirecting to user entry");
        sap.ui.core.UIComponent.getRouterFor(this).navTo("UserEntry");
      }
    }
  });
});
