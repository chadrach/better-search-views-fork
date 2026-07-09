import { App, PluginSettingTab, Setting } from "obsidian";
import BetterSearchViewsPlugin from "./plugin";

export interface BetterSearchViewsSettings {
  hideFirstHeadingInBreadcrumbs: boolean;
}

export const DEFAULT_SETTINGS: BetterSearchViewsSettings = {
  hideFirstHeadingInBreadcrumbs: false,
};

export class BetterSearchViewsSettingTab extends PluginSettingTab {
  constructor(
    app: App,
    private readonly plugin: BetterSearchViewsPlugin,
  ) {
    super(app, plugin);
  }

  display(): void {
    const { containerEl } = this;
    containerEl.empty();

    new Setting(containerEl)
      .setName("Hide note title heading in breadcrumbs")
      .setDesc(
        "Omit the note's first level-1 (H1) heading from the breadcrumb trail in search, backlinks and unlinked mentions. Re-run the search or reopen the pane to apply this to results that are already displayed.",
      )
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.settings.hideFirstHeadingInBreadcrumbs)
          .onChange(async (value) => {
            this.plugin.settings.hideFirstHeadingInBreadcrumbs = value;
            await this.plugin.saveSettings();
          }),
      );
  }
}
