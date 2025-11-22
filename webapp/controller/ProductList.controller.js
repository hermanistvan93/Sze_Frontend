sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/json/JSONModel"
], (Controller, Filter, FilterOperator, JSONModel) => {
    "use strict";

    return Controller.extend("northwindproducts.controller.ProductList", {
        onInit() {
        },
        onShowSupplierDetails: function (oEvent) {
                const sProductPath = oEvent.getSource().getParent().getBindingContextPath();


                if (!this.getOwnerComponent().getModel("SupplierDetails")) {
                    this.getOwnerComponent().setModel(new JSONModel(), "SupplierDetails");
                }

                // If Supplier details dialog is not created yet
                if (!this._supplierDetailsDialog) {
                    this._supplierDetailsDialog = sap.ui.xmlfragment("northwindproducts.view.fragments.SupplierDetails", this);
                    this.getView().addDependent(this._supplierDetailsDialog);

                    this._supplierDetailsDialog.bindElement({
                        path: "/",
                        model: "SupplierDetails"
                    });
                }

                this.getOwnerComponent().getModel().read(sProductPath + "/Supplier", {
                    success: function (oData, oResponse) {
                        if (oData) {
                            this.getOwnerComponent().getModel("SupplierDetails").setData(oData);
                        }

                        this._supplierDetailsDialog.open();
                    }.bind(this),
                    error: function (oResponse) {
                        sap.m.MessageBox.error(JSON.stringify(oResponse));
                    }
                });

            },


            onFilter: function (oEvent) {
                // build filter array
                var aFilter = [];
                var sQuery = oEvent.getParameter("query");
                if (sQuery) {
                    aFilter.push(new Filter("ProductName", FilterOperator.Contains, sQuery));
                }

                // filter binding
                var oList = this.byId("productTable");
                var oBinding = oList.getBinding("items");
                oBinding.filter(aFilter);
            }
    });
});