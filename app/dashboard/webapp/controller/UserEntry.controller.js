sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast"
], function (Controller, MessageToast) {
  "use strict";

  return Controller.extend("dashboard.controller.UserEntry", {

    _getInputValue: function (id) {
      const input = this.getView().byId(id);
      return input ? input.getValue() : "";
    },

    _buildPayload: function () {
      return {
        // name: this._getInputValue("name"),
        // age: parseInt(this._getInputValue("age"), 10),
        // gender: this._getInputValue("gender"),
        // location: this._getInputValue("location"),
        // contactNumber: this._getInputValue("contact"),
        // skills: this._getInputValue("skills"),
        // interests: this._getInputValue("interests")

        name: this._getInputValue("name"),
        dob: this._getInputValue("dob"),
        age: parseInt(this._getInputValue("age"), 10),
        gender: this._getInputValue("gender"),
        location: this._getInputValue("location"),
        contactNumber: this._getInputValue("contactNumber"),
        email: this._getInputValue("email"),
        idProof: this._getInputValue("idProof"), 
        maritalStatus: this._getInputValue("maritalStatus"),
        familyMembers: parseInt(this._getInputValue("familyMembers"), 10),
        occupation: this._getInputValue("occupation"),
        income: parseFloat(this._getInputValue("income")),
        education: this._getInputValue("education"),
        joiningAs: this._getInputValue("joiningAs"),
        supportNeeded: this._getInputValue("supportNeeded"),
        languages: this._getInputValue("languages"),
        skills: this._getInputValue("skills"),
        availability: this._getInputValue("availability"),
        emergencyName: this._getInputValue("emergencyName"),
        emergencyRelation: this._getInputValue("emergencyRelation"),
        emergencyContact: this._getInputValue("emergencyContact"),
        interests: this._getInputValue("interests")

      };
    },

    onSubmit: function () {
      const oPayload = this._buildPayload();

      fetch("/odata/v4/upskill/Users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(oPayload)
      })
        .then(response => {
          if (!response.ok) {
            throw new Error("Network response was not ok");
          }
          return response.json();
        })
        .then(data => {
          console.log("User created:", data);
          MessageToast.show("User created successfully.");
        })
        .catch(error => {
          console.error("Error creating user:", error);
          MessageToast.show("Failed to create user.");
        });
    },

    onUpdate: function () {
      const oPayload = this._buildPayload();
      const sContact = oPayload.contactNumber;
    
      if (!sContact) {
        MessageBox.error("Contact number is required to identify the user.");
        return;
      }
    
      fetch(`/odata/v4/upskill/Users('${sContact}')`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(oPayload)
      })
        .then(response => {
          if (!response.ok) {
            throw new Error("Network response was not ok");
          }
          return response.json();
        })
        .then(data => {
          console.log("User updated:", data);
          MessageToast.show("User updated successfully.");
        })
        .catch(error => {
          console.error("Error updating user:", error);
          MessageToast.show("Failed to update user.");
        });
    }
    
    
    
    

  });
});
