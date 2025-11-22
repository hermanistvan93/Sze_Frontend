/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["northwindproducts/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
