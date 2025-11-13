(function (i, s, o, g, r, a, m) {
	i['GoogleAnalyticsObject'] = r;
	i[r] = i[r] || function () {
		(i[r].q = i[r].q || []).push(arguments)
	}, i[r].l = 1 * new Date();
	a = s.createElement(o),
		m = s.getElementsByTagName(o)[0];
	a.async = 1; a.src = g;
	m.parentNode.insertBefore(a, m)
})
	(window, document, 'script', 'https://www.googletagmanager.com/gtag/js?id=G-1ET90YR6XH', 'gtag');

sap.ui.define(['sap/ui/core/UIComponent'],
	function (UIComponent) {
		"use strict";

		var Component = UIComponent.extend("com.ranpak.sap.CustomAnalyticsUpdates.Component", {

			metadata: {
				manifest: "json"
			},
			init: function () {
				debugger;
				window.dataLayer = window.dataLayer || [];
				console.log("Inside getUserInfo")

				var that = this;
				let docName;

				window.dataLayer.forEach(entry => {
				  if (Array.isArray(entry)) return; // skip if it's an array, not an object
				
				  if (
				    entry[0] === "config" &&
				    typeof entry[2] === "object" &&
				    entry[2].page_title
				  ) {
				    docName = entry[2].page_title;
				  }
				});
				
				// console.log("Doc Name:", docName);
				gtag('config', 'G-1ET90YR6XH', {
					'page_title': document.title,
					'name':docName,
				
			});

				UIComponent.prototype.init.apply(this, arguments);

				// Your custom initialization code (if any) goes here
				this.oDataModel = this.getModel("northwindModel");
				var pageLocation = $('.text-widget-content')[0]
				var childNodesArray = pageLocation.childNodes[0].childNodes;
				var allText = "";

				for (var i = 0; i < childNodesArray.length; i++) {
					if (childNodesArray[i].textContent) {
						allText += childNodesArray[i].textContent.trim();
					}
				}
				this.getUserInfo((oInfo) => {
					
					var userId = oInfo.Email;
					var uName = oInfo.FirstName +" "+ oInfo.LastName;

					function gtag() {
						dataLayer.push(arguments);
					}

						gtag('event', 'page_landing',
							{
								
								'page_title': document.title,
								'current_folder': allText,
								'u_Name': uName,
								'name':docName,
							});
				
					debugger;
					//for content click
					$('.widget-item-title').on('click', function () {

						var fileName = $(this).find('span').text();

						console.log("File Name:", fileName);

						function gtag() {
							dataLayer.push(arguments);
						}

						gtag('event', 'page_view', {
							'page_title': document.title,
							'file_name': fileName,
							'current_folder': allText,
							'u_Name': uName,
							'name':docName,
							
						});

						debugger;
					});
					
				}, (oError) => {
					console.log(oError);
				});
			},
			// onAfterRendering: function () {
				
			// },
			
			getUserInfo: function (fnSuccessCallback, fnErrorCallback) {
				try {
					debugger;
					const oCurrentUser = jamApp.currentUser;
					const sUuid = oCurrentUser.toParam();
					const sLastName = oCurrentUser.get("LastName");
					fetch(`/search/member_names?query=${sLastName}`).then(response => response.json())
						.then(oData => {
							const aMemberList = oData.ResultSet.Results;
							const aMember = aMemberList.filter(oMember => oMember.Uuid === sUuid);
							if (aMember.length === 1) {
								fnSuccessCallback && fnSuccessCallback(aMember[0]);
							} else {
								throw new Error("user not found");
							}
						})
						.catch(oError => {
							fnErrorCallback && fnErrorCallback(oError);
						});
				} catch (oError) {
					fnErrorCallback && fnErrorCallback(oError);
				}
			}
		});

		return Component;

	});
