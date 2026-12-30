---
description: The White Horse Adeptus from Liyue's legends, known as Zibai. The most mysterious figure in Liyue's myths.
---

import char from '@site/src/data/characters/Zibai.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Zibai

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

<Image img={require('/img/characters/gacha/Zibai.png')} alt="Zibai's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Zibai Mains Discord]()
* [Full Zibai Written Guide]()
* [Zibai Quick Guide]()
* [# Minute Video Guide to Zibai]()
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
frames are from https://github.com/KQM-git/kqmsim, then https://docs.google.com/spreadsheets/d/1aHOBC33Q8ML4GTMPlgcmqc5TdkbZJk8pBtK3kgr_ALk/edit for what it does not have, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Golden_Blade's_Petaled_Touch
Skill particles are 1 (2s ICD) in the datamine and on the wiki, KQMsim has a 67% chance of 1
N2 to CA is 36f and N2 to walk is 29f in KQMsim, the frame sheet has 30f and 36f
-->

| String | Talent 9% | Frames | MV/s      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 92.88%    | 18     | 309.60%/s | 52.90        | 3            |
| 2-Hit  | 85.53%    | 18     | 285.10%/s | 48.70        | 3            |
| 3-Hit  | 56.75% ×2 | 40     | 170.25%/s | 32.30 ×2     | 3            |
| 4-Hit  | 143.11%   | 57     | 150.64%/s | 81.50        | 5            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9%  | Frames | MV/s      | Stamina Cost | Poise Damage | Impulse Type |
| :----- | :--------- | :----- | :-------- | :----------- | :----------- | :----------- |
| CA     | 135.33% ×2 | 72     | 225.55%/s | 20           | 60 ×2        | 2 + 5        |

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

| Attribute      | Spirit Steed's Stride 1-Hit                         | Spirit Steed's Stride 2-Hit                         |
| :------------- | :-------------------------------------------------- | :-------------------------------------------------- |
| DMG \(T9%\)    | 293.30% DEF                                         | 239.65% DEF                                         |
| Particles      | 1 \(-\) per hit during Lunar Phase Shift \(2s ICD\) | 1 \(-\) per hit during Lunar Phase Shift \(2s ICD\) |
| GU             | 1U                                                  | 0U                                                  |
| ICD            | None                                                | None                                                |
| Damage Element | Geo                                                 | Geo                                                 |
| Damage Type    | Skill                                               | Lunar-Crystallize                                   |
| Duration       | Lunar Phase Shift: 15s                              | Lunar Phase Shift: 15s                              |
| CD             | 18s                                                 | 18s                                                 |
| Poise Damage   | 75                                                  | 50                                                  |
| Impulse Type   | 3                                                   | 0                                                   |

| Lunar Phase Shift                      | Talent 9%      | Frames | MV/s          | GU  | ICD      | Poise Damage | Impulse Type |
| :------------------------------------- | :------------- | :----- | :------------ | :-- | :------- | :----------- | :----------- |
| 1-Hit                                  | 96.18% DEF     | 18     | 320.60%/s DEF | 1U  | Standard | 52.90        | 3            |
| 2-Hit                                  | 88.57% DEF     | 18     | 295.23%/s DEF | 1U  | Standard | 48.70        | 3            |
| 3-Hit                                  | 58.77% ×2 DEF  | 40     | 176.31%/s DEF | 1U  | Standard | 32.30 ×2     | 3            |
| 4-Hit                                  | 148.20% DEF    | 57     | 156.00%/s DEF | 1U  | Standard | 81.50        | 5            |
| 4-Hit Additional \(Lunar-Crystallize\) | 50.08% DEF     | -      | -             | 0U  | None     | 30           | 2            |
| CA                                     | 112.12% ×2 DEF | 72     | 186.87%/s DEF | 1U  | Standard | 60 ×2        | 2 + 5        |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | 1-Hit       | 2-Hit             |
| :------------- | :---------- | :---------------- |
| DMG \(T9%\)    | 215.83% DEF | 302.16% DEF       |
| GU             | 1U          | 0U                |
| ICD            | None        | None              |
| Damage Element | Geo         | Geo               |
| Damage Type    | Burst       | Lunar-Crystallize |
| Energy Cost    | 60          | 60                |
| Cooldown       | 15s         | 15s               |
| Poise Damage   | 75          | 100               |
| Impulse Type   | 5           | 0                 |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Zibai.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1aHOBC33Q8ML4GTMPlgcmqc5TdkbZJk8pBtK3kgr_ALk/edit" />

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

<Card item={require('../../evidence/characters/geo/zibai.md')} />
