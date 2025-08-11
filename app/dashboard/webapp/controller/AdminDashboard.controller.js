sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast",
  "sap/ui/core/util/Export",
  "sap/ui/core/util/ExportTypeCSV",
  "sap/ui/core/util/ExportColumn",
  "sap/ui/core/util/ExportCell",
  "sap/m/MessageBox",
  "sap/ui/export/Spreadsheet",
  "sap/ui/export/library"

], function (
  Controller,
  MessageToast,
  Export,
  ExportTypeCSV,
  ExportColumn,
  ExportCell,
  MessageBox,
  Spreadsheet,
  exportLibrary

) {
  "use strict";

  return Controller.extend("dashboard.controller.AdminDashboard", {

    onInit: function () {
      const oModel = new sap.ui.model.odata.v4.ODataModel({
        serviceUrl: "/odata/v4/upskill/"
      });
      this.getView().setModel(oModel);
    },

    onExportCSV: function () {
      const oTable = this.byId("userTable");

      if (!oTable) {
        MessageBox.error("User table not found.");
        return;
      }

      const oBinding = oTable.getBinding("items") || oTable.getBinding("rows");
      if (!oBinding) {
        MessageBox.error("Table binding not found.");
        return;
      }

      const aItems = oBinding.getContexts();
      if (aItems.length === 0) {
        MessageBox.warning("No data available to export.");
        return;
      }

      const aCols = [
  { label: "Name", property: "name" },
  { label: "Date of Birth", property: "dob" },
  { label: "Age", property: "age" },
  { label: "Gender", property: "gender" },
  { label: "Location", property: "location" },
  { label: "Contact Number", property: "contactNumber" },
  { label: "Email", property: "email" },
  { label: "ID Proof", property: "idProof" },
  { label: "Marital Status", property: "maritalStatus" },
  { label: "Family Members", property: "familyMembers" },
  { label: "Occupation", property: "occupation" },
  { label: "Monthly Income", property: "income" },
  { label: "Education Level", property: "education" },
  { label: "Joining As", property: "joiningAs" },
  { label: "Support Needed", property: "supportNeeded" },
  { label: "Languages Known", property: "languages" },
  { label: "Skills", property: "skills" },
  { label: "Availability", property: "availability" },
  { label: "Emergency Contact Name", property: "emergencyName" },
  { label: "Emergency Relation", property: "emergencyRelation" },
  { label: "Emergency Contact Number", property: "emergencyContact" },
  { label: "Interests", property: "interests" },
  { label: "Created At", property: "createdAt" }
];

      const aData = aItems.map(oCtx => oCtx.getObject());

      const oSpreadsheet = new Spreadsheet({
        workbook: {
          columns: aCols,
          hierarchyLevel: "Level"
        },
        dataSource: aData,
        fileName: "UsersExport.xlsx"
      });

      oSpreadsheet.build()
        .then(() => {
          MessageToast.show("Export completed.");
        })
        .catch((err) => {
          MessageBox.error("Export failed: " + err.message);
        });
    }



  });
});
