---
description: An exceptionally ingenious energy specialist and a master of the fine art of "schedule-dodging."
---

import char from '@site/src/data/characters/Mitya.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Mitya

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

<Image img={require('/img/characters/gacha/Mitya.png')} alt="Mitya's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Mitya Mains Discord]()
* [Full Mitya Written Guide]()
* [Mitya Quick Guide]()
* [# Minute Video Guide to Mitya]()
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
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Chain_Reaction
Gradient Detonation ICD is standard in the datamine and on the wiki, KQMsim has none
Gradient Detonation Stellar-Conduct impulse type is left out: the datamine and wiki have both 3 and Heavy, 100, 600 without saying which hits use which, needs in-game testing
-->

| String | Talent 9% | GU  | ICD      | Poise Damage | Impulse Type |
| :----- | :-------- | :-- | :------- | :----------- | :----------- |
| 1-Hit  | 99.96%    | 1U  | Standard | 11.00        | 2            |
| 2-Hit  | 82.11%    | 1U  | Standard | 9.10         | 2            |
| 3-Hit  | 117.34%   | 1U  | Standard | 12.90        | 2            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String                                      | Talent 9%  | Stamina Cost | GU  | ICD      | Damage Type     | Poise Damage | Impulse Type |
| :------------------------------------------ | :--------- | :----------- | :-- | :------- | :-------------- | :----------- | :----------- |
| CA                                          | 232.70%    | 50           | 1U  | None     | Charged         | 80           | 2            |
| Gradient Detonation                         | 285.60%    | -            | 1U  | Standard | Charged         | 30           | 2            |
| Gradient Detonation \(per Gradient Beacon\) | 380.80% EM | -            | 0U  | None     | Stellar-Conduct | 40           | ?            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Plunging Attack' />

| Damage Type     | Talent 9% | Poise Damage | Impulse Type |
| :-------------- | :-------- | :----------- | :----------- |
| Plunge DMG      | 104.41%   | 5            | 2            |
| Low Plunge DMG  | 208.77%   | 50           | 3            |
| High Plunge DMG | 260.76%   | 100          | 4            |

</div>

<!-- **Notes**

-->

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute      | Tap                 | Hold                |
| :------------- | :------------------ | :------------------ |
| DMG \(T9%\)    | 154.22%             | 220.32%             |
| Particles      | 5 \(-\) \(6s ICD\)  | 5 \(-\) \(6s ICD\)  |
| GU             | 1U                  | 1U                  |
| ICD            | None                | None                |
| Damage Element | Electro             | Electro             |
| Damage Type    | Skill               | Skill               |
| Duration       | Detection Core: 25s | Detection Core: 25s |
| CD             | 18s                 | 18s                 |
| Poise Damage   | 75                  | 100                 |
| Impulse Type   | Light, 100, 600     | Light, 100, 600     |

| Attribute      | Steady State Core | Gradient Beacon Consumption | Core Detonation                |
| :------------- | :---------------- | :-------------------------- | :----------------------------- |
| DMG \(T9%\)    | 122.40%           | 136.00% EM                  | 156.40% EM per Gradient Beacon |
| GU             | 1U                | 0U                          | 0U                             |
| ICD            | Standard          | None                        | None                           |
| Damage Element | Electro           | Electro                     | Electro                        |
| Damage Type    | Skill             | Stellar-Conduct             | Stellar-Conduct                |
| Poise Damage   | 20                | 35                          | 35                             |
| Impulse Type   | Light, 100, 600   | Heavy, 100, 600             | Heavy, 100, 600                |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute                  | Burst                     |
| :------------------------- | :------------------------ |
| DMG \(T9%\)                | 567.12% ATK + 1134.24% EM |
| Gradient Beacons Generated | 3                         |
| GU                         | 2U                        |
| ICD                        | None                      |
| Damage Element             | Electro                   |
| Damage Type                | Burst                     |
| Energy Cost                | 60                        |
| Cooldown                   | 15s                       |
| Poise Damage               | 150                       |
| Impulse Type               | Air, 100, 600             |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

<!-- 
import charFrames from '@site/src/data/frames/Mitya.json'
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

<Card item={require('../../evidence/characters/electro/mitya.md')} />
