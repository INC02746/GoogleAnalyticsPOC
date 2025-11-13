sap.ui.define([
	"sap/m/MessageToast",
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/json/JSONModel"
], function (MessageToast, Controller, JSONModel) {
	"use strict";

	return Controller.extend("com.ranpak.sap.CustomAnalyticsUpdates.Card", {
		onInit: function () {
            var cardId = "com.ranpak.sap.CustomAnalyticsUpdates";
            cardId = cardId.replace(/\./g,'/');
			
		}
	});
});