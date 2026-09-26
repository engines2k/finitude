const devMode = import.meta.env.DEV

export default defineBackground(() => {

	browser.runtime.onMessage.addListener((message, _, __) => {
		devMode && console.log('[Background] Received message:', message);
		if (message.type === 'saveFilterSettings') {
			devMode && console.log('[Background] Saving settings:', message.quantity, message.unit);
			browser.storage.local.set({
				power: message.power,
				filterQuantity: message.quantity,
				filterUnit: message.unit,
				hideMostRelevantSection: message.hideMostRelevantSection,
				hideShortsSection: message.hideShortsSection,
				hideWatchedVideos: message.hideWatchedVideos,
				hideVideoPercentage: message.hideVideoPercentage

			}).then(() => {
				devMode && console.log('[Background] Settings saved, querying tabs...');
				browser.tabs.query({ url: 'https://www.youtube.com/*' }).then((tabs) => {
					devMode && console.log('[Background] Found tabs:', tabs.length);
					for (const tab of tabs) {
						browser.tabs.sendMessage(tab.id!, { type: 'filterSettingsChanged' });
					}
				});
			}).catch(err => {
				devMode && console.error('[Background] Error saving settings:', err);
			});
		}
	});

	browser.runtime.onMessage.addListener((message, _, sendResponse) => {
		devMode && console.log('[Background] getFilterSettings request:', message);
		if (message.type === 'getFilterSettings') {
			browser.storage.local.get({
				power: true,
				filterQuantity: '24',
				filterUnit: 'hours',
				hideMostRelevantSection: true,
				hideShortsSection: true,
				hideWatchedVideos: false,
				hideVideoPercentage: .75,
			}).then((result) => {
				devMode && console.log('[Background] Returning settings:', result);
				sendResponse({
					power: result.power as boolean,
					quantity: result.filterQuantity as string,
					unit: result.filterUnit as string,
					hideMostRelevantSection: result.hideMostRelevantSection as boolean,
					hideShortsSection: result.hideShortsSection as boolean,
					hideWatchedVideos: result.hideWatchedVideos as boolean,
					hideVideoPercentage: result.hideVideoPercentage as number,
				});
			}).catch(err => {
				devMode && console.error('[Background] Error getting settings:', err);
			});
			return true;
		}
	});
});
