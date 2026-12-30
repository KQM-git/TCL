# Chasca

**Main Page:**

<Card item={require('../../../characters/anemo/chasca.md')} />

## Basic Mechanics

[Discussion](https://tickets.deeznuts.moe/transcripts/chasca-basic-mechanics)

* Gauges and ICD:
  * Chasca's Elemental Skill PHEC converted Shells have a 2-hit ICD (they apply an element every other hit) - [Imgur](https://i.imgur.com/e6pAqLT.mp4) - @lesterberne
    * Bullets: Pyro -> Electro -> Cryo -> Electro -> Anemo -> Anemo. Reactions: Melt -> Swirl. Aura left: None
    * At C1: Pyro -> Cryo -> Hydro -> Pyro -> Cryo -> Anemo. Reactions: Overloaded -> Electro-Charged -> Superconduct -> Swirl. Aura left: Infinite Electro
  * Chasca's Elemental Skill can only apply Anemo once, using her Anemo non-converted Shells - [YouTube](https://youtu.be/q8r9zoolAGI) - @lesterberne
  * Chasca's Elemental Burst PHEC converted Shells have a 2-hit ICD (they apply an element every other hit) - [Imgur](https://i.imgur.com/ibVctRD.mp4) - @lesterberne
    * Animation: Pyro -> Cryo -> Pyro -> Electro -> Cryo. Reactions: Overloaded. Aura left: Electro
  * The Anemo Galesplitting Soulseeker Shell applies Anemo. The 6 Anemo non-converted Soulseeker Shells are able to trigger up to 2 Swirls - @lesterberne
    * 2 PHEC (1 Swirl then 1 Swirl) - [YouTube](https://youtu.be/MA66QNvsKTU)
    * 1 PHEC (1 Swirl then 2 Swirls) - [YouTube](https://youtu.be/CD2U2lIad7Y)
    * 0 PHEC (1 Swirl then 2 Swirls) - [YouTube](https://youtu.be/CWHD_Iia0IU), [YouTube](https://youtu.be/Os5FQMib7DA)
    * Datamine suggests the ICD is still 2-hit, and only getting 2 Swirls can be explained by the Damage Sequence preventing a 3rd Swirl from occurring within 0.5s of the 1st

## Attack Mechanics

## Skill Mechanics

* Chasca's Multitarget Fire is hitscan - [YouTube](https://youtu.be/oMY-mj1nvK8) - @sen_rin
  * Passives which rely on projectile flight time, such as Amos' Bow, have no effect for Chasca
* Chasca's Skill bullets don't snapshot when they're loaded, they instead look at her stats at the moment of firing - [YouTube](https://www.youtube.com/watch?v=wAq2xa1mxJY) - @antiguaa
  * Bennett buffed Pyro bullets deal 13130 damage. Loading a few bullets inside the Bennett buff, then moving outside of the circle, waiting for the buff to fade out, and loading the rest of the bullets made all bullets deal 5796 damage instead
* Chasca has Freeze immunity during her Elemental Skill - [YouTube](https://youtu.be/9s0zwmGcH0Q) - @lesterberne
* Chasca has Struggle immunity during her Elemental Skill - [YouTube](https://youtu.be/klcUiCnhzMs) - @lesterberne
* Chasca's Elemental Skill does not load Shells if a target is not in view - [YouTube](https://youtu.be/1cFHKyLWfow) - @lesterberne
* Each Shell Chasca loads in her Elemental Skill locks on a specific target and deals damage to them - [YouTube](https://youtu.be/jr234g_8cyQ) - @lesterberne
* Once marked, targets no longer need to be in Chasca's POV - [YouTube](https://www.youtube.com/watch?v=Vs2h6nWPRKg) - @trosalio
  * The Whopperflower still got hit even though Chasca faced in the opposite direction
* Chasca's E can track an invisible unit - [YouTube](https://www.youtube.com/watch?v=9YjGDF2-NK8) - @trosalio
  * Pyro Agent got hit even after he went invisible
* Bullets on marked targets will be discarded if they are defeated before she fires her shot - [YouTube](https://www.youtube.com/watch?v=AZYUAIRXZkg) - @trosalio
  * Her bullet count went back from 5 to 2 when 2 marked targets were defeated before she fired her shot
* Chasca's charged E will attempt to "evenly" spread out bullets among all enemies within her targeting circle. This is achieved by (probably randomly) selecting one of the enemies tied for lowest locked-on bullet count - [YouTube (5 targets)](https://youtu.be/kUoecHF_sHg), [YouTube (2 targets)](https://youtu.be/Fi4CLDM2uaM) - @jwalk511
  * With 5 targets, every target is selected once before any other target is selected again on every trial. If selection was random with replacement, there should only be a 1/5 chance for this at the last target (>10 trials, p \< 1.1e-7)
* During Chasca's E, if you go into her CA Aiming Mode and release without having loaded any Shadowhunt Shells - [YouTube](https://youtu.be/LdMDokgPt9s) - @nickjr
  * It seems to physically behave like the tap version of her Multitarget Fire (such as its AoE)
  * It is not considered a Normal Attack animation. Xingqiu's Sword Rain doesn't trigger
  * It uses the tap's talent multiplier. With Amos' Bow, both do 1859 crits
  * It is considered Charged Attack damage. With Rust, it does 564 non-crit and 1315 crit, while the tap does 1128 non-crit and 2630 crit

## Burst Mechanics

* The hitting order of Soulseeker Shells is random - [YouTube](https://youtu.be/CaQ9uTNM5W8), [YouTube](https://youtu.be/IXaTzT7roNg), [YouTube](https://youtu.be/lS8WYjSFIJU) - @lesterberne
* The Anemo Galesplitting Soulseeker Shell hits first, directly followed by 1 PHEC converted Soulseeker Shell (if it exists). After a short delay, the rest of the PHEC converted Shells (up to 5) hit the target in random order. Non-converted Shells hit after another short delay - [YouTube (6 converted - 3 PHEC)](https://youtu.be/lS8WYjSFIJU), [Imgur (4 converted - 2 PHEC)](https://i.imgur.com/TsCDeiD.mp4), [Imgur (2 converted - 1 PHEC)](https://i.imgur.com/LqcX5zS.mp4), [Imgur (0 converted - 0 PHEC)](https://i.imgur.com/tAYnPG5.mp4) - @lesterberne
* Chasca's Burst targets random enemies within range of the target of the Galesplitting Soulseeker Shell, with replacement. In AoE, it is possible but not guaranteed that each bullet hits a different enemy - [YouTube (Multiple enemies)](https://youtu.be/YSZWDCbA7Tk), [YouTube (Range)](https://www.youtube.com/watch?v=1xoXSav2WNs) - @jwalk511, @lesterberne
  * Unsure what "within range of the target" actually is, but the range is significantly less than the range of the Galesplitting Soulseeker Shell itself. In the second video, every bullet hits only the vishap the Galesplitting bullet hit, and not the other vishap within the arena

## Ascension Mechanics

## Constellation Mechanics

## Synergies/Interactions

* Chasca can stay low enough to receive Diona's C6 EM buff by starting her CA charge early within her E usage - [Imgur](https://imgur.com/a/hcr1ZdG) - @jwalk511
  * Chasca Cryo Swirls for 740 outside Diona's circle, 1560 inside
