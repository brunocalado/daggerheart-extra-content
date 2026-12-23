/*!
 * Daggerheart - Extra Content
 * 2025 https://github.com/brunocalado
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License version 3.
 */

import { ATTRIBUTION_SOURCE, MODULE_ID } from "./constants.js";

Hooks.on('init', () => {

  // Lists our source under its own group in the attribution dialog and the Compendium Browser.
  CONFIG.DH.GENERAL.attributionSources[MODULE_ID] = {
    label: "Daggerheart - Extra Content",
    values: [{ label: ATTRIBUTION_SOURCE }]
  };

  // Scattershot
  CONFIG.DH.ITEM.weaponFeatures.scattershot = { 
    label: 'Scattershot',
    description: 'When you make an attack, target all creatures in front of you within range.',
    actions: [], 
    effects: []
  };

  // Reliable
  CONFIG.DH.ITEM.weaponFeatures.reliable = { 
    label: 'Reliable',
    description: 'Gain a +1 bonus to attack rolls.',
    actions: [], 
    effects: []
  };

  // Deadly
  CONFIG.DH.ITEM.weaponFeatures.deadly = { 
    label: 'Deadly',
    description: 'When you deal Severe damage, the target must mark an additional Hit Point.',
    actions: [], 
    effects: []
  };

  // Rapid Fire
  CONFIG.DH.ITEM.weaponFeatures.rapidFire = { 
    label: 'Rapid Fire',
    description: 'When you make an attack, you can mark a Stress to target another creature within range.',
    actions: [], 
    effects: []
  };

  // Stopping Power
  CONFIG.DH.ITEM.weaponFeatures.stoppingPower = { 
    label: 'Stopping Power',
    description: 'When you deal Major or Severe damage, you may push the target back to the edge of Very Close range.',
    actions: [], 
    effects: []
  };

  // Patient Hunter
  CONFIG.DH.ITEM.weaponFeatures.patientHunter = { 
    label: 'Patient Hunter',
    description: 'If you do not move during your spotlight, gain a +2 bonus to your attack roll.',
    actions: [], 
    effects: []
  };

  // Brutal
  CONFIG.DH.ITEM.weaponFeatures.brutal = { 
    label: 'Brutal',
    description: 'On a successful attack, you may roll an additional damage die and drop the lowest result.',
    actions: [], 
    effects: []
  };

  // Infiltrator
  CONFIG.DH.ITEM.weaponFeatures.infiltrator = { 
    label: 'Infiltrator',
    description: 'Making an attack with this weapon while hidden does not automatically reveal your position to enemies beyond Close range.',
    actions: [], 
    effects: []
  };

  // Anti-Materiel Round
  CONFIG.DH.ITEM.weaponFeatures.antiMaterielRound = { 
    label: 'Anti-Materiel Round',
    description: 'The target marks an amount of Stress equal to the number of Hit Points they mark from this attack.',
    actions: [], 
    effects: []
  };

  // --- NEW FEATURES ---

  // Staggering
  CONFIG.DH.ITEM.weaponFeatures.staggering = { 
    label: 'Staggering',
    description: 'When you deal Major or Severe damage, the target becomes Vulnerable.',
    actions: [], 
    effects: []
  };

  // Snap Shot
  CONFIG.DH.ITEM.weaponFeatures.snapShot = { 
    label: 'Snap Shot',
    description: 'If you fail an attack roll with this weapon, you may spend 1 Hope to immediately reroll the attack.',
    actions: [], 
    effects: []
  };

  // Suppressive Fire
  CONFIG.DH.ITEM.weaponFeatures.suppressiveFire = { 
    label: 'Suppressive Fire',
    description: 'On a successful attack, instead of dealing damage, you may mark 1 Stress to make the target and all enemies within Close range of them Restrained.',
    actions: [], 
    effects: []
  };

  // Piercing
  CONFIG.DH.ITEM.weaponFeatures.piercing = { 
    label: 'Piercing',
    description: 'This weapon causes direct damage.',
    actions: [], 
    effects: []
  };

  // Hidden Ace
  CONFIG.DH.ITEM.weaponFeatures.hiddenAce = { 
    label: 'Hidden Ace',
    description: 'You gain advantage to any roll made to hide or conceal this weapon on your person.',
    actions: [], 
    effects: []
  };
  
  // Fire-and-Forget
  CONFIG.DH.ITEM.weaponFeatures.fireAndForget = { 
    label: 'Fire-and-Forget',
    description: 'Mark 1 Stress to automatically succeed on the attack roll (Success with Hope).',
    actions: [], 
    effects: []
  };

  // Flamethrower
  CONFIG.DH.ITEM.weaponFeatures.ablaze = { 
    label: 'Ablaze',
    description: 'If the target takes at least major damage, they are set on fire.',
    actions: [], 
    effects: []
  };  
  
  // Stun
  CONFIG.DH.ITEM.weaponFeatures.stun = { 
    label: 'Stun',
    description: 'On a success, the target becomes temporarily Vulnerable and Restrained.',
    actions: [], 
    effects: []
  };   

  // Splash
  CONFIG.DH.ITEM.weaponFeatures.splash = { 
    label: 'Splash',
    description: 'On a success, deal damage to the target and all others within Very Close range.',
    actions: [], 
    effects: []
  };   

  // Tactical Combat Blade
  CONFIG.DH.ITEM.weaponFeatures.tacticalTool = { 
    label: 'Tactical Tool',
    description: 'This blade is designed for more than just killing. You gain Advantage on Finesse rolls made to cut through tough materials (like paracord, thick vines, or seatbelts).',
    actions: [], 
    effects: []
  };

  // ============================================================================
  // ARMORS
  // ============================================================================
  
  // Concealable
  CONFIG.DH.ITEM.armorFeatures.concealable = { 
    label: 'Concealable',
    description: 'You have advantage on Finesse or Agility rolls made to hide this armor under normal clothing.',
    actions: [], 
    effects: []
  };

  // Blast Padding
  CONFIG.DH.ITEM.armorFeatures.blastPadding = { 
    label: 'Blast Padding',
    description: 'When you mark an Armor Slot to reduce damage from an explosion or area-of-effect attack, you reduce the severity by two thresholds instead of one.',
    actions: [], 
    effects: []
  };
 
});