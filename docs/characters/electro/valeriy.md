---
description: Commander of the Special Assignments Battalion. A soldier skilled at protecting key personnel and keeping operations on track.
---

import char from '@site/src/data/characters/Valeriy.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Valeriy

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

<Image img={require('/img/characters/gacha/Valeriy.png')} alt="Valeriy's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Valeriy Mains Discord]()
* [Full Valeriy Written Guide]()
* [Valeriy Quick Guide]()
* [# Minute Video Guide to Valeriy]()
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
frames and mv/s are left out: KQMsim does not have a published frame source yet
everything else is from https://github.com/KQM-git/kqmsim
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Guard_Tactics:_Sword_and_Shield
-->

| String | Talent 9% | Poise Damage | Impulse Type |
| :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 59.68%    | 34.00        | 3            |
| 2-Hit  | 53.88%    | 30.69        | 3            |
| 3-Hit  | 83.44%    | 47.53        | 4            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String                  | Talent 9% | Stamina Cost | GU  | ICD  | Damage Element | Poise Damage | Impulse Type |
| :---------------------- | :-------- | :----------- | :-- | :--- | :------------- | :----------- | :----------- |
| CA                      | 184.23%   | 20           | -   | -    | Physical       | 120          | 4            |
| Point-Blank Bombardment | 389.64%   | -            | 1U  | None | Electro        | 140          | 3            |

| Attribute                         | Offensive Directive |
| :-------------------------------- | :------------------ |
| Electro DMG Bonus \(T9%\)         | 41.34% ATK          |
| Stellar-Conduct DMG Bonus \(T9%\) | 124.03% ATK         |
| Stacks                            | 15                  |
| Duration                          | 18s                 |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Plunging Attack' />

| Damage Type     | Talent 9% | Poise Damage | Impulse Type |
| :-------------- | :-------- | :----------- | :----------- |
| Plunge DMG      | 117.46%   | 25           | 2            |
| Low Plunge DMG  | 234.86%   | 100          | 4            |
| High Plunge DMG | 293.36%   | 150          | 7            |

</div>

<!-- **Notes**

-->

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute                 | Skill DMG          |
| :------------------------ | :----------------- |
| DMG \(T9%\)               | 282.20%            |
| Shield Absorption \(T9%\) | 355.12% ATK + 2663 |
| Particles                 | 3 \(-\)            |
| GU                        | 1U                 |
| ICD                       | None               |
| Damage Element            | Electro            |
| Damage Type               | Skill              |
| Duration                  | 18s                |
| CD                        | 10s                |
| Poise Damage              | 60                 |
| Impulse Type              | 3                  |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Skill DMG | Thunderburst Shell |
| :------------- | :-------- | :----------------- |
| DMG \(T9%\)    | 229.70%   | 53.58%             |
| GU             | 1U        | 1U                 |
| ICD            | None      | 2s                 |
| Damage Element | Electro   | Electro            |
| Damage Type    | Burst     | Burst              |
| Energy Cost    | 60        | 60                 |
| Duration       | -         | 12s                |
| Cooldown       | 15s       | 15s                |
| Poise Damage   | 40        | 15                 |
| Impulse Type   | 4         | 1                  |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

<!-- 
import charFrames from '@site/src/data/frames/Valeriy.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} />
-->

## Ascension Passives

import Passive from '@site/src/components/char/Passive'

<Tabs queryString="passive">
<TabItem value='passive' label='Passive'>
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

<Card item={require('../../evidence/characters/electro/valeriy.md')} />
