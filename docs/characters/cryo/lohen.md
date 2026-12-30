---
description: Vice Captain of the Knights of Favonius Ranged Company, a knight known for his unorthodox approach and fondness for unconventional tactics.
---

import char from '@site/src/data/characters/Lohen.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Lohen

<!-- 
Checklist for other pages:
Gauges: docs/resources/compendiums/elemental-gauges.md
Particles: docs/resources/compendiums/elemental-skill-particles.md
Flat damage buffs: docs/combat-mechanics/damage/damage-formula.md
Snapshot/Dynamic: docs/combat-mechanics/snapshot-and-dynamic.md
Proc damage: docs/combat=mechanics/damage/damage-formula#proc-damage-sources
-->
import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Lohen.png')} alt="Lohen's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Lohen Mains Discord]()
* [Full Lohen Written Guide]()
* [Lohen Quick Guide]()
* [# Minute Video Guide to Lohen]()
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
frames are from https://github.com/KQM-git/kqmsim, then https://docs.google.com/spreadsheets/d/1OO3sBuskFb85A0kq3cL_QKiXlXtDlgQQvaXgGIEeCPM/edit for what it does not have, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Lohen
Masterstroke ICD is from the datamine (Lohen_ElementalArt) and the wiki, KQMsim has standard
-->

| String | Talent 9%        | Frames | MV/s      | Poise Damage | Impulse Type |
| :----- | :--------------- | :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 99.19%           | 12     | 495.95%/s | 50.20        | 3            |
| 2-Hit  | 103.70%          | 23     | 270.52%/s | 52.50        | 3            |
| 3-Hit  | 46.70% ×3        | 37     | 227.19%/s | 24.00 ×3     | 2 + 3 + 3    |
| 4-Hit  | 138.21%          | 30     | 276.42%/s | 70.00        | 3            |
| 5-Hit  | 67.72% + 101.57% | 69     | 147.21%/s | 43.00 ×2     | 2 + 5        |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9%  | Frames | MV/s      | Stamina Cost | Poise Damage | Impulse Type |
| :----- | :--------- | :----- | :-------- | :----------- | :----------- | :----------- |
| CA     | 121.03% ×2 | 32     | 453.86%/s | 25           | 60 ×2        | 2 + 4        |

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

| Attribute      | Etched Into Bone and Soul               |
| :------------- | :-------------------------------------- |
| DMG \(T9%\)    | 102.00% ×4                              |
| Particles      | 1 \(-\) per Masterstroke hit \(2s ICD\) |
| GU             | 1U                                      |
| ICD            | Standard                                |
| Damage Element | Cryo                                    |
| Damage Type    | Skill                                   |
| Duration       | Masterstroke: 13s                       |
| CD             | 18s                                     |
| Poise Damage   | 35 ×4                                   |
| Impulse Type   | 1st to 3rd hit: 2 <br/> 4th hit: 5      |

| Masterstroke      | Talent 9%         | Frames | MV/s      | GU | ICD               | Poise Damage | Impulse Type |
| :---------------- | :---------------- | :----- | :-------- | :- | :---------------- | :----------- | :----------- |
| 1-Hit             | 148.79%           | 12     | 743.95%/s | 1U | 5s/2 Hits, shared | 50.20        | 3            |
| 2-Hit             | 155.55%           | 23     | 405.78%/s | 1U | 5s/2 Hits, shared | 52.50        | 3            |
| 3-Hit             | 70.05% ×3         | 37     | 340.78%/s | 1U | 5s/2 Hits, shared | 24.00 ×3     | 2 + 3 + 3    |
| 4-Hit             | 207.31%           | 30     | 414.62%/s | 1U | 5s/2 Hits, shared | 70.00        | 3            |
| 5-Hit             | 101.57% + 152.36% | 69     | 220.81%/s | 1U | 5s/2 Hits, shared | 43.00 ×2     | 2 + 5        |
| CA \(10 Stamina\) | 181.54% ×2        | 32     | 680.77%/s | 1U | 5s/2 Hits, shared | 60 ×2        | 2 + 4        |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

**Notes**

* Etched Into Bone and Soul is not used up if it doesn't hit anything. When it hits an enemy, it pulls Lohen to them.
* Alternate Skill casts \(such as with the T key\) are disabled while Lohen does not have enough Joy.

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Burst                              |
| :------------- | :--------------------------------- |
| DMG \(T9%\)    | 201.96% ×6                         |
| GU             | 1U                                 |
| ICD            | Standard                           |
| Damage Element | Cryo                               |
| Damage Type    | Burst                              |
| Energy Cost    | 60                                 |
| Cooldown       | 15s                                |
| Poise Damage   | 40 ×6                              |
| Impulse Type   | 1st to 5th hit: 2 <br/> 6th hit: 7 |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Lohen.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1OO3sBuskFb85A0kq3cL_QKiXlXtDlgQQvaXgGIEeCPM/edit" />

## Ascension Passives

import Passive from '@site/src/components/char/Passive'

<Tabs queryString="passive">
<TabItem value="hexerei" label="Witch's Eve Rite" >
<Passive char={char} passive={3} />
</TabItem>

<TabItem value='passive' label='Passive'>
<Passive char={char} passive={2} />

**Notes**

* The comparison does not include the Skill level boost from this passive, but does include the other characters' talent level boosts from their Constellations and passives.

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

<Card item={require('../../evidence/characters/cryo/lohen.md')} />
