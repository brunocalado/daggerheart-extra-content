/*!
 * Daggerheart - Extra Content
 * 2025 https://github.com/brunocalado
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License version 3.
 */

export const MODULE_ID = "daggerheart-extra-content";

/**
 * The value stored in `system.attribution.source` of every document in our compendiums. None may lack
 * it: the Browser Settings of the Compendium Browser read it from every index entry without a guard.
 *
 * Characters have no such field in the system, so a pre-generated character loses it when a client
 * saves it. After editing one in Foundry and running `npm run unpack`, put it back in its JSON.
 */
export const ATTRIBUTION_SOURCE = "Extra Content Module";
