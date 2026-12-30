---
description: A visitor who once appeared in an Abyssal rift and the Primordial Sea, this solitary warrior mentored Tartaglia in the martial arts.
---

import char from '@site/src/data/characters/Skirk.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Skirk

<!-- 
Checklist for other pages:
Gauges: docs/resources/compendiums/elemental-gauges.md
Particles: docs/resources/compendiums/elemental-skill-particles.md
Flat damage buffs: docs/combat-mechanics/damage/damage-formula.md
Snapshot/Dynamic: docs/combat-mechanics/snapshot-and-dynamic.md
-->

import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Skirk.png')} alt="Skirk's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Skirk Mains Discord]()
* [Full Skirk Written Guide]()
* [Skirk Quick Guide]()
* [# Minute Video Guide to Skirk]()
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
frames are from https://docs.google.com/spreadsheets/d/1GR9gnMj2UQiO3dDhCp9gI2AX2r50u6LPTyQb9oonKCY/edit and https://github.com/KQM-git/kqmsim, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Havoc:_Sunder
-->

| String | Talent 9% | Frames | MV/s      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 100.17%   | 17     | 353.54%/s | 57.00        | 3            |
| 2-Hit  | 91.48%    | 18     | 304.93%/s | 52.10        | 3            |
| 3-Hit  | 59.57% ×2 | 37     | 193.20%/s | 33.90 ×2     | 3            |
| 4-Hit  | 111.71%   | 19     | 352.77%/s | 63.60        | 3            |
| 5-Hit  | 152.31%   | 67     | 136.40%/s | 86.70        | 6            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9%  | Frames | MV/s      | Stamina Cost | Poise Damage | Impulse Type |
| :----- | :--------- | :----- | :-------- | :----------- | :----------- | :----------- |
| CA     | 122.77% ×2 | 43     | 342.61%/s | 20           | 60 ×2        | 3            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Plunging Attack' />

| Damage Type     | Talent 9% | Poise Damage | Impulse Type |
| :-------------- | :-------- | :----------- | :----------- |
| Plunge DMG      | 117.46%   | 25           | 2            |
| Low Plunge DMG  | 234.86%   | 100          | 4            |
| High Plunge DMG | 293.36%   | 150          | 7            |

</div>

**Notes**

* MV/s are calculated using the shortest possible frames without any animation cancels, for different cancels see [below](#frames).

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute                         | Tap                                    | Hold                            |
| :-------------------------------- | :------------------------------------- | :------------------------------ |
| Particles                         | 4 \(-\) on Cryo hit \(15s ICD\)        | 4 \(-\) on Cryo hit \(15s ICD\) |
| Serpent's Subtlety Gained         | 45                                     | 45                              |
| Serpent's Subtlety Consumption    | 7/s in Seven-Phase Flash               | -                               |
| Max Serpent's Subtlety            | 100                                    | 100                             |
| Seven-Phase Flash GU              | 1U                                     | -                               |
| Seven-Phase Flash ICD             | Standard                               | -                               |
| Seven-Phase Flash CA Stamina Cost | 20                                     | -                               |
| Duration                          | Seven-Phase Flash: 12.5s               | -                               |
| CD                                | 8s, starts when Seven-Phase Flash ends | 8s                              |

| Seven-Phase Flash | Talent 9%  | Frames | MV/s       | Poise Damage | Impulse Type  |
| :---------------- | :--------- | :----- | :--------- | :----------- | :------------ |
| 1-Hit             | 244.03%    | 12     | 1220.15%/s | 66.70        | 3             |
| 2-Hit             | 220.10%    | 21     | 628.86%/s  | 60.20        | Heavy, 400, 0 |
| 3-Hit             | 139.12% ×2 | 31     | 538.53%/s  | 38.05 ×2     | 3             |
| 4-Hit             | 147.97% ×2 | 32     | 554.89%/s  | 40.45 ×2     | 4 + 3         |
| 5-Hit             | 361.24%    | 51     | 424.99%/s  | 98.80        | 6             |
| CA                | 81.84% ×3  | 54     | 272.80%/s  | 40 ×3        | 3             |

</div>

**Notes**

* Landing a Charged Attack just before Seven-Phase Flash ends keeps the Serpent's Subtlety points gained from it for the next rotation.

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute                                  | Slash                               | Final Slash                         |
| :----------------------------------------- | :---------------------------------- | :---------------------------------- |
| DMG \(T9%\)                                | 208.69% ×5                          | 347.82%                             |
| DMG per Serpent's Subtlety over 50 \(T9%\) | 32.85% ATK per hit, up to 12 points | 32.85% ATK per hit, up to 12 points |
| GU                                         | 1U                                  | 1U                                  |
| ICD                                        | Standard, shared                    | Standard, shared                    |
| Damage Element                             | Cryo                                | Cryo                                |
| Damage Type                                | Burst                               | Burst                               |
| Serpent's Subtlety Cost                    | All, at least 50                    | All, at least 50                    |
| Cooldown                                   | 15s, shared with Havoc: Extinction  | 15s, shared with Havoc: Extinction  |
| Poise Damage                               | 40                                  | 100                                 |
| Impulse Type                               | 2                                   | Air, 0, 600                         |

| Attribute                       | Havoc: Extinction                                    |
| :------------------------------ | :--------------------------------------------------- |
| Normal Attack DMG Bonus \(T9%\) | 0 / 1 / 2 / 3 Void Rifts: 7.5% / 11.4% / 15.2% / 19% |
| Triggers                        | 10 \(0.1s ICD\)                                      |
| Duration                        | Until Seven-Phase Flash ends                         |
| Serpent's Subtlety Cost         | -                                                    |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Skirk.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1GR9gnMj2UQiO3dDhCp9gI2AX2r50u6LPTyQb9oonKCY/edit" />

## Ascension Passives

import Passive from '@site/src/components/char/Passive'

<Tabs queryString="passive">
<TabItem value='passive' label='Passive'>
<Passive char={char} passive={2} />
</TabItem>

<TabItem value='a1' label='Ascension 1'>
<Passive char={char} passive={0} />

**Notes**

* New Void Rifts replace older ones, which then expire earlier.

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

<Card item={require('../../evidence/characters/cryo/skirk.md')} />
