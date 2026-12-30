---
description: A famed Snezhnayan ballerina who blossoms against the frozen landscape with a beauty as sharp as frost.
---

import char from '@site/src/data/characters/Odette.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Odette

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

<Image img={require('/img/characters/gacha/Odette.png')} alt="Odette's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Odette Mains Discord]()
* [Full Odette Written Guide]()
* [Odette Quick Guide]()
* [# Minute Video Guide to Odette]()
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
frames are from https://github.com/KQM-git/kqmsim, then https://docs.google.com/spreadsheets/d/1J1HoWicrDBr5rsnYc399OzKWH5V--1nC3LT8z_VGTEQ/edit for what it does not have, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Odette
-->

| String | Talent 9%       | Frames | MV/s      | Poise Damage | Impulse Type |
| :----- | :-------------- | :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 95.27%          | 17     | 336.25%/s | 54.27        | 3            |
| 2-Hit  | 94.64%          | 19     | 298.86%/s | 53.91        | 3            |
| 3-Hit  | 59.91% + 70.33% | 54     | 144.71%/s | 37.09 ×2     | 3            |
| 4-Hit  | 137.01%         | 53     | 155.11%/s | 78.04        | 3            |
| 5-Hit  | 165.74%         | 62     | 160.39%/s | 94.41        | 6            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9% | Frames | MV/s      | Stamina Cost | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- | :----------- |
| CA     | 197.34%   | 83     | 142.66%/s | 20           | 120          | 4            |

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

| Attribute      | Skill DMG           | Coda at Dawn's Tolling DoT | Coda at Dawn's Tolling Final Hit                            |
| :------------- | :------------------ | :------------------------- | :---------------------------------------------------------- |
| DMG \(T9%\)    | 183.74%             | 162.93% ×3                 | 519.79% \(Stellar-Conduct\) <br/> 779.69% \(Stellar Swirl\) |
| Particles      | 5 \(-\) \(12s ICD\) | -                          | -                                                           |
| GU             | 1U                  | 1U                         | 0U                                                          |
| ICD            | None                | 3s                         | None                                                        |
| Damage Element | Cryo                | Cryo                       | Cryo                                                        |
| Damage Type    | Skill               | Skill                      | Stellar-Conduct or Stellar Swirl                            |
| CD             | 15s                 | 15s                        | -                                                           |
| Poise Damage   | 20                  | 15                         | 35                                                          |
| Impulse Type   | 1                   | Air, 5, 600                | Air, 20, 800                                                |

| Attribute                   | "Plume" Dance Move                              | "Wing" Dance Move                               |
| :-------------------------- | :---------------------------------------------- | :---------------------------------------------- |
| DMG \(T9%\)                 | 73.17%                                          | 87.49%                                          |
| Stellar-Conduct DMG \(T9%\) | 45.94%                                          | 54.93%                                          |
| Stellar Swirl DMG \(T9%\)   | 68.90%                                          | 82.39%                                          |
| GU                          | 1U \(0U for Stellar-Conduct and Stellar Swirl\) | 1U \(0U for Stellar-Conduct and Stellar Swirl\) |
| ICD                         | None                                            | None                                            |
| Damage Element              | Cryo                                            | Cryo                                            |
| Damage Type                 | Skill, Stellar-Conduct or Stellar Swirl         | Skill, Stellar-Conduct or Stellar Swirl         |
| Duration                    | Dance Double: 20s                               | Dance Double: 20s                               |
| Poise Damage                | 15 \(10 for Stellar-Conduct and Stellar Swirl\) | 15 \(10 for Stellar-Conduct and Stellar Swirl\) |
| Impulse Type                | 2                                               | 2                                               |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute                                  | Slash DMG        | Final Slash DMG  |
| :----------------------------------------- | :--------------- | :--------------- |
| DMG \(T9%\)                                | 187.30% ×3       | 289.46%          |
| Stellar Glimmer Reaction DMG Bonus \(T9%\) | 46%              | 46%              |
| GU                                         | 1U               | 1U               |
| ICD                                        | Standard, shared | Standard, shared |
| Damage Element                             | Cryo             | Cryo             |
| Damage Type                                | Burst            | Burst            |
| Energy Cost                                | 60               | 60               |
| Duration                                   | 20s              | 20s              |
| Cooldown                                   | 15s              | 15s              |
| Poise Damage                               | 30 ×3            | 40               |
| Impulse Type                               | 2                | Air, 0, 600      |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Odette.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1J1HoWicrDBr5rsnYc399OzKWH5V--1nC3LT8z_VGTEQ/edit" />

## Ascension Passives

import Passive from '@site/src/components/char/Passive'

<Tabs queryString="passive">
<TabItem value='passive' label='Passive'>
<Passive char={char} passive={3} />
</TabItem>

<TabItem value='a1' label='Ascension 1'>
<Passive char={char} passive={0} />
</TabItem>

<TabItem value="a4" label="Ascension 4">
<Passive char={char} passive={1} />
</TabItem>

<TabItem value='stellar' label='Stellar Jubilee'>
<Passive char={char} passive={2} />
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

<Card item={require('../../evidence/characters/cryo/odette.md')} />
