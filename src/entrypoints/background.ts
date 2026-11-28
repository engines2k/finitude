import { type FilterSettings, defaultFilterSettings } from "$lib/utils";

const devMode = import.meta.env.DEV

export default defineBackground(() => {

	browser.runtime.onMessage.addListener((message, _, __) => {
		devMode && console.log('[Background] Received message:', message);
		if (message.type === 'saveFilterSettings') {
			devMode && console.log('[Background] Saving settings:', message.settings);
			browser.storage.local.set({
				settings: message.settings,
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
				settings: structuredClone(defaultFilterSettings),
			}).then((result) => {
				devMode && console.log('[Background] Returning settings:', result);
				sendResponse({
					settings: result.settings as FilterSettings,
				});
			}).catch(err => {
				devMode && console.error('[Background] Error getting settings:', err);
			});
			return true;
		}
	});
});
