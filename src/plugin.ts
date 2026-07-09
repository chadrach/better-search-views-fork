import { Plugin } from "obsidian";
import { Patcher } from "./patcher";
import {
  BetterSearchViewsSettings,
  BetterSearchViewsSettingTab,
  DEFAULT_SETTINGS,
} from "./settings";

export default class BetterBacklinksPlugin extends Plugin {
  settings: BetterSearchViewsSettings;

  async onload() {
    await this.loadSettings();

    const patcher = new Patcher(this);
    const patchAllSearchResultHolders = () => {
      this.app.workspace.iterateAllLeaves((leaf) => {
        patcher.patchSearchResultHolder(leaf?.view);
      });
    };
    const patchAllSoon = () => {
      patchAllSearchResultHolders();
      window.setTimeout(patchAllSearchResultHolders, 100);
      window.setTimeout(patchAllSearchResultHolders, 250);
      window.setTimeout(patchAllSearchResultHolders, 500);
      window.setTimeout(patchAllSearchResultHolders, 1000);
      window.setTimeout(patchAllSearchResultHolders, 2000);
      window.setTimeout(patchAllSearchResultHolders, 5000);
    };

    patcher.patchComponent();
    patchAllSoon();
    this.app.workspace.onLayoutReady(patchAllSoon);
    this.registerEvent(
      this.app.workspace.on("active-leaf-change", patchAllSoon),
    );
    this.registerEvent(this.app.workspace.on("file-open", patchAllSoon));

    this.addSettingTab(new BetterSearchViewsSettingTab(this.app, this));
  }

  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }
}
