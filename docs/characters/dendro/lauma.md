---
description: A Maiden blessed by moonlight and the grove alike, hope born to the Frostmoon Scions.
---

import char from '@site/src/data/characters/Lauma.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Lauma

<!-- 
Checklist for other pages:
Gauges: docs/resources/compendiums/elemental-gauges.md
Particles: docs/resources/compendiums/elemental-skill-particles.md
Flat damage buffs: docs/combat-mechanics/damage/damage-formula.md
Snapshot/Dynamic: docs/combat-mechanics/snapshot-and-dynamic.md
Proc damage: docs/combat=mechanics/damage/damage-formula#proc-damage-sources
-->

<!-- Remove this warning when adding the basic mechs ticket -->
:::caution
This character has not yet had their findings added to the TCL. Most information will be unavailable.
:::

import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Lauma.png')} alt="Lauma's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Lauma Mains Discord]()
* [Full Lauma Written Guide]()
* [Lauma Quick Guide]()
* [# Minute Video Guide to Lauma]()
-->

## Base Stats

import CharStatsTable from '@site/src/components/char/CharStatsTable'

<CharStatsTable char={char} />

## Attacks

import Skill from '@site/src/components/char/Skill'

<Tabs queryString="ability">
<TabItem value='na' label='Normal Attacks'>
<SkillIcon char={char} skill='na' />
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Normal Attack' />

<!--
frames are from https://github.com/KQM-git/kqmsim, then https://docs.google.com/spreadsheets/d/1fXUE-XpBd3EE3AIjH5flz0KRCG2PfueslfCZWqck_mk/edit for what it does not have, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Peregrination_of_Linnunrata
Skill hitmarks are from KQMsim, the frame sheet has 31f for Tap and 38f for Hold
KQMsim lists Hold Skill to Burst as both 59f and 58f and has no dash, by the frame sheet 59f is Burst and 58f is dash
-->

| String | Talent 9% | Frames | MV/s      | GU  | ICD      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :-- | :------- | :----------- | :----------- |
| 1-Hit  | 57.29%    | 29     | 118.53%/s | 1U  | Standard | 7.40         | 2            |
| 2-Hit  | 54.07%    | 33     | 98.31%/s  | 1U  | Standard | 7.32         | 2            |
| 3-Hit  | 75.64%    | 38     | 119.43%/s | 1U  | Standard | 10.00        | 2            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String            | Talent 9% | Frames | MV/s      | Stamina Cost | GU  | ICD  | Poise Damage | Impulse Type |
| :---------------- | :-------- | :----- | :-------- | :----------- | :-- | :--- | :----------- | :----------- |
| Spiritcall Prayer | 219.37%   | 67     | 196.45%/s | 50           | 1U  | None | 80           | 2            |

| Attribute    | Spirit Envoy      |
| :----------- | :---------------- |
| Stamina Cost | 25/s, 10 per jump |
| Max Duration | 10s               |
| CD           | 4s                |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Plunging Attack' />

| Damage Type     | Talent 9% | Poise Damage | Impulse Type |
| :-------------- | :-------- | :----------- | :----------- |
| Plunge DMG      | 104.41%   | 5            | 2            |
| Low Plunge DMG  | 208.77%   | 50           | 3            |
| High Plunge DMG | 260.76%   | 100          | 4            |

</div>

**Notes**

* MV/s are calculated using the shortest possible frames without any animation cancels, for different cancels see [below](#frames).

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute      | Tap     | Hold 1-Hit | Hold 2-Hit                 | Frostgrove Sanctuary     |
| :------------- | :------ | :--------- | :------------------------- | :----------------------- |
| DMG \(T9%\)    | 206.72% | 268.74%    | 258.40% EM per Verdant Dew | 163.20% ATK + 326.40% EM |
| Particles      | -       | -          | -                          | 1~2 \(2:1\) \(3.3s ICD\) |
| GU             | 1U      | 1U         | 0U                         | 1U                       |
| ICD            | None    | None       | None                       | None                     |
| Damage Element | Dendro  | Dendro     | Dendro                     | Dendro                   |
| Damage Type    | Skill   | Skill      | Lunar-Bloom                | Skill                    |
| Interval       | -       | -          | -                          | 1.95s                    |
| Duration       | -       | -          | -                          | 15s                      |
| CD             | 12s     | 12s        | -                          | -                        |
| Poise Damage   | 50      | 50         | 30                         | 30                       |
| Impulse Type   | 3       | 3          | 1                          | 1                        |

| Attribute                             | RES Shred |
| :------------------------------------ | :-------- |
| Dendro and Hydro RES Decrease \(T9%\) | 22.5%     |
| Duration                              | 10s       |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute                                          | Pale Hymn                     |
| :------------------------------------------------- | :---------------------------- |
| Bloom, Hyperbloom and Burgeon DMG Increase \(T9%\) | 472.19% EM                    |
| Lunar-Bloom DMG Increase \(T9%\)                   | 377.81% EM                    |
| Stacks Gained                                      | 18, +6 per stack of Moon Song |
| Energy Cost                                        | 60                            |
| Duration                                           | 15s                           |
| Cooldown                                           | 15s                           |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Lauma.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1fXUE-XpBd3EE3AIjH5flz0KRCG2PfueslfCZWqck_mk/edit" />

## Ascension Passives

import Passive from '@site/src/components/char/Passive'

<Tabs queryString="passive">
<TabItem value='passive' label='Passive'>
<Passive char={char} passive={3} />
</TabItem>

<TabItem value='moonsign' label='Moonsign Benediction'>
<Passive char={char} passive={2} />
</TabItem>

<TabItem value='a1' label='Ascension 1'>
<Passive char={char} passive={0} />
</TabItem>

<TabItem value="a4" label="Ascension 4">
<Passive char={char} passive={1} />
</TabItem>
</Tabs>

## Constellations

import Constellation from '@site/src/components/char/Constellation'

<Tabs queryString="constellation">
<TabItem value='c1' label='C1'>
<Constellation char={char} constellation={1} />
</TabItem>

<TabItem value='c2' label='C2'>
<Constellation char={char} constellation={2} />
</TabItem>

<TabItem value='c3' label='C3'>
<Constellation char={char} constellation={3} />
</TabItem>

<TabItem value='c4' label='C4'>
<Constellation char={char} constellation={4} />
</TabItem>

<TabItem value='c5' label='C5'>
<Constellation char={char} constellation={5} />
</TabItem>

<TabItem value='c6' label='C6'>
<Constellation char={char} constellation={6} />
</TabItem>
</Tabs>

## Full Talent Values

import TalentsFull from '@site/src/components/char/TalentsFull'

<TalentsFull char={char}/>

## Evidence Vault

<Card item={require('../../evidence/characters/dendro/lauma.md')} />
