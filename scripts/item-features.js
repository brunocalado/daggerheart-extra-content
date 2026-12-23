/*!
 * Daggerheart - Extra Content
 * 2025 https://github.com/brunocalado
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License version 3.
 */

/**
 * Weapon and armor features added to the system's own lists (`CONFIG.DH.ITEM`).
 *
 * A key must never exist in the system: both share one object, so ours would replace the system's
 * feature, and with it the effects and actions of every weapon that uses it.
 *
 * The system copies `effects` and `actions` to an item only at the moment the feature is added to
 * it. Items that already have the feature keep what they were given.
 */

export const WEAPON_FEATURES = {
  ablaze: {
    label: "Ablaze",
    description: "If the target takes at least major damage, they are set on fire."
  },
  antiMaterielRound: {
    label: "Anti-Materiel Round",
    description: "The target marks an amount of Stress equal to the number of Hit Points they mark from this attack."
  },
  armorPiercing: {
    label: "Armor-Piercing",
    // The damage of each weapon is flagged as direct on the weapon itself; no effect can do that.
    description: "This weapon deals direct damage."
  },
  fireAndForget: {
    label: "Fire-and-Forget",
    description: "Mark 1 Stress to automatically succeed on the attack roll (Success with Hope)."
  },
  hiddenAce: {
    label: "Hidden Ace",
    description: "You gain advantage to any roll made to hide or conceal this weapon on your person."
  },
  infiltrator: {
    label: "Infiltrator",
    description: "Making an attack with this weapon while hidden does not automatically reveal your position to enemies beyond Close range."
  },
  patientHunter: {
    label: "Patient Hunter",
    description: "If you do not move during your spotlight, gain a +2 bonus to your attack roll."
  },
  rapidFire: {
    label: "Rapid Fire",
    description: "When you make an attack, you can mark a Stress to target another creature within range."
  },
  scattershot: {
    label: "Scattershot",
    description: "When you make an attack, target all creatures in front of you within range."
  },
  snapShot: {
    label: "Snap Shot",
    description: "If you fail an attack roll with this weapon, you may spend 1 Hope to immediately reroll the attack."
  },
  splash: {
    label: "Splash",
    description: "On a success, deal damage to the target and all others within Very Close range."
  },
  staggering: {
    label: "Staggering",
    description: "When you deal Major or Severe damage, the target becomes Vulnerable."
  },
  stoppingPower: {
    label: "Stopping Power",
    description: "When you deal Major or Severe damage, you may push the target back to the edge of Very Close range."
  },
  stun: {
    label: "Stun",
    description: "On a success, the target becomes temporarily Vulnerable and Restrained."
  },
  suppressiveFire: {
    label: "Suppressive Fire",
    description: "On a successful attack, instead of dealing damage, you may mark 1 Stress to make the target and all enemies within Close range of them Restrained."
  },
  tacticalTool: {
    label: "Tactical Tool",
    description: "This blade is designed for more than just killing. You gain Advantage on Finesse rolls made to cut through tough materials (like paracord, thick vines, or seatbelts)."
  }
};

export const ARMOR_FEATURES = {
  blastPadding: {
    label: "Blast Padding",
    description: "When you mark an Armor Slot to reduce damage from an explosion or area-of-effect attack, you reduce the severity by two thresholds instead of one."
  },
  concealable: {
    label: "Concealable",
    description: "You have advantage on Finesse or Agility rolls made to hide this armor under normal clothing."
  }
};
