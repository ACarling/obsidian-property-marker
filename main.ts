import { App, Editor, MarkdownView, Modal, Notice, Plugin, PluginSettingTab, Setting, TAbstractFile, TFile } from 'obsidian';
import { SettingTab } from 'src/settingsTab';

// Remember to rename these classes and interfaces!

interface PluginSettings {
	trackedProperty: string;
	bubbleWidthPx: number;
}

export const DEFAULT_SETTINGS: PluginSettings = {
	trackedProperty: 'series',
	bubbleWidthPx: 50,
}

export default class MyPlugin extends Plugin {
	settings: PluginSettings;

	async setForFile(f: TFile) {
		const fileLeaf = document.querySelector(`[data-path="${f.path}"]`)
		if(!fileLeaf) {return;}
		let injectedElement = Array.from(fileLeaf.children).find(el => el.classList.contains("nav-injected-box"))

		const frontMatter: any = await new Promise((res,rej) => this.app.fileManager.processFrontMatter(f, (fm) => res(fm)))
		if(frontMatter && frontMatter[this.settings.trackedProperty]) {
			const trackedProp = frontMatter[this.settings.trackedProperty]
			if(!injectedElement) {
				const inj = document.createElement("div")
				inj.classList.add("nav-injected-box")
				injectedElement = inj
				fileLeaf.appendChild(inj)
			}
			(injectedElement as HTMLElement).innerText = trackedProp
		} else {
			if(injectedElement) {
				fileLeaf.removeChild(injectedElement)
			}
		}
	}

	async onload() {
		await this.loadSettings();

		this.addSettingTab(new SettingTab(this.app, this));

		const files = this.app.vault.getFiles();

		files.forEach(f => {
			this.setForFile(f)
		});

		this.app.vault.on("modify", (afile: TAbstractFile) => {
			const file = this.app.vault.getFileByPath(afile.path)
			if(!file) return;
			this.setForFile(file)
		});
	}

	onunload() {
		Array.from(document.querySelectorAll(".nav-injected-box")).forEach(child => {
			child.remove()
		})
	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}