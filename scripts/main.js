/*!
 * Daggerheart - Extra Content
 * 2025 https://github.com/brunocalado
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License version 3.
 */

import { ATTRIBUTION_SOURCE, MODULE_ID } from "./constants.js";
import { ARMOR_FEATURES, WEAPON_FEATURES } from "./item-features.js";

Hooks.once("init", () => {
  Object.assign(CONFIG.DH.ITEM.weaponFeatures, WEAPON_FEATURES);
  Object.assign(CONFIG.DH.ITEM.armorFeatures, ARMOR_FEATURES);

  // Lists our source under its own group in the attribution dialog and the Compendium Browser.
  CONFIG.DH.GENERAL.attributionSources[MODULE_ID] = {
    label: "Daggerheart - Extra Content",
    values: [{ label: ATTRIBUTION_SOURCE }]
  };
});
