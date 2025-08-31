import MyPlugin, { DEFAULT_SETTINGS } from 'main';
import { App, PluginSettingTab, Setting } from 'obsidian';

export class SettingTab extends PluginSettingTab {
    plugin: MyPlugin;

    constructor(app: App, plugin: MyPlugin) {
        super(app, plugin);
        this.plugin = plugin;
    }

    display(): void {
        let { containerEl } = this;

        containerEl.empty();

        new Setting(containerEl)
            .setName('Tracked Property')
            .addText((text) =>
                text
                .setPlaceholder('series')
                .setValue(this.plugin.settings.trackedProperty)
                .onChange(async (value) => {
                    this.plugin.settings.trackedProperty = value;
                    await this.plugin.saveSettings();
                })
            );

        new Setting(containerEl)
            .setName('My Slider Setting')
            .setDesc('Adjust the number with a slider.')
            .addSlider(slider => slider
                .setLimits(0, 100, 1) // Min, Max, Step
                .setValue(this.plugin.settings.bubbleWidthPx)
                .onChange(async (value) => {
                    this.plugin.settings.bubbleWidthPx = value;
                    await this.plugin.saveSettings();
                    document.documentElement.style.setProperty("--injected-box-width", `${this.plugin.settings.bubbleWidthPx}px`)
                }));

    }
}
