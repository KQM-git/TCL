---
description: A Fontainian perfumer, one who bottles secrets.
---

import char from '@site/src/data/characters/Emilie.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Emilie

:::caution
This character has not yet had their findings added to the TCL. Most information will be unavailable.
:::

import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Emilie.png')} alt="Emilie's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources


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
frames are from https://docs.google.com/spreadsheets/d/13BRInR8UcX7PAn4yj7sVx9OQo6IGgyO7lweNMdAfjpU/edit and https://github.com/KQM-git/kqmsim, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Shadow-Hunting_Spear_(Custom)
-->

| String | Talent 9% | Frames | MV/s      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 89.22%    | 20     | 267.66%/s | 46.9         | 3            |
| 2-Hit  | 82.48%    | 19     | 260.46%/s | 43.3         | 3            |
| 3-Hit  | 108.95%   | 40     | 163.43%/s | 59.2         | 3            |
| 4-Hit  | 137.98%   | 70     | 118.27%/s | 72.7         | 6            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9% | Frames | MV/s      | Stamina Cost | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- | :----------- |
| CA     | 167.80%   | 39     | 258.15%/s | 25           | 100          | 4            |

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

| Attribute      | Skill DMG | Lumidouce Case (Level 1)     | Lumidouce Case (Level 2) | Spiritbreath Thorn |
| :------------- | :-------- | :--------------------------- | :----------------------- | :----------------- |
| DMG \(T9%\)    | 80.04%    | 67.32%                       | 142.80% ×2               | 65.48%             |
| Particles      | -         | 1 \(-\) per hit \(2.5s ICD\) | Shared with Level 1      | -                  |
| GU             | 1U        | 1U                           | 1U                       | 0U                 |
| ICD            | None      | 2s                           | 2s, shared with Level 1  | None               |
| Snapshot       | -         | Dynamic                      | Dynamic                  | -                  |
| Damage Element | Dendro    | Dendro                       | Dendro                   | Dendro             |
| Damage Type    | Skill     | Skill                        | Skill                    | Skill              |
| Interval       | -         | 1.5s                         | 1.5s                     | 10s                |
| Duration       | -         | 22s                          | 22s                      | -                  |
| CD             | 14s       | -                            | -                        | -                  |
| Poise Damage   | 100       | 30                           | 30                       | 20                 |
| Impulse Type   | 3         | 1                            | 1                        | 3                  |

<!-- Snapshot of the Skill DMG and Spiritbreath Thorn is left out: no source has it confirmed, needs in-game testing -->

</div>

**Notes**

* Lumidouce Case attacks 14 times in its full duration and generates 7 particles in total.
* At Level 2, only the first hit of each attack can apply Dendro.

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Lumidouce Case (Level 3) |
| :------------- | :----------------------- |
| DMG \(T9%\)    | 369.24%                  |
| GU             | 1U                       |
| ICD            | Standard                 |
| Snapshot       | Dynamic                  |
| Damage Element | Dendro                   |
| Damage Type    | Burst                    |
| Interval       | 0.3s \(0.7s per enemy\)  |
| Energy Cost    | 50                       |
| Duration       | 2.8s                     |
| Cooldown       | 13.5s                    |
| Poise Damage   | 40                       |
| Impulse Type   | 3                        |

</div>

**Notes**

* Scents can also be created while the Level 3 Lumidouce Case is present.

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Emilie.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/13BRInR8UcX7PAn4yj7sVx9OQo6IGgyO7lweNMdAfjpU/edit" />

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

<Card item={require('../../evidence/characters/dendro/emilie.md')} />