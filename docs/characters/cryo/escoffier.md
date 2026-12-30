---
description: The ex-head chef of Hotel Debord, renowned throughout Fontaine as the Patissiere Supreme and vanguard of precision gastronomy. Has incomparably strict standards when it comes to cooking.
---

import char from '@site/src/data/characters/Escoffier.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Escoffier

import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Escoffier.png')} alt="Escoffier's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Escoffier Mains Discord]()
* [Full Escoffier Written Guide]()
* [Escoffier Quick Guide]()
* [# Minute Video Guide to Escoffier]()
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
frames are from https://docs.google.com/spreadsheets/d/1jmmWW0RXjYt6VbQjcdumUQaMxAhJDA5zqjubkTqiglg/edit and https://github.com/KQM-git/kqmsim, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Kitchen_Skills
Burst impulse type is Air, 50, 800 in the datamine and 5 on the wiki, needs in-game testing
-->

| String | Talent 9%       | Frames | MV/s      | Poise Damage | Impulse Type |
| :----- | :-------------- | :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 94.71%          | 17     | 334.27%/s | 47.95        | 3            |
| 2-Hit  | 87.44%          | 29     | 180.91%/s | 44.27        | 3            |
| 3-Hit  | 60.63% + 74.10% | 62     | 130.38%/s | 34.11 ×2     | 3            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9% | Frames | MV/s      | Stamina Cost | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- | :----------- |
| CA     | 212.04%   | 53     | 240.05%/s | 25           | 120          | 4            |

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

| Attribute      | Skill DMG               | Frosty Parfait | Surging Blade |
| :------------- | :---------------------- | :------------- | :------------ |
| DMG \(T9%\)    | 85.68%                  | 204.00%        | 57.12%        |
| Particles      | 4 \(-\)                 | -              | -             |
| GU             | 1U                      | 1U             | 0U            |
| ICD            | 1.5s, shared            | 1.5s, shared   | None          |
| Snapshot       | -                       | Dynamic        | -             |
| Damage Element | Cryo                    | Cryo           | Cryo          |
| Damage Type    | Skill                   | Skill          | Skill         |
| Interval       | -                       | 0.98s          | 10s           |
| Duration       | -                       | 20s            | -             |
| CD             | Tap: 15s <br/> Hold: 6s | -              | -             |
| Poise Damage   | 100                     | 30             | 20            |
| Impulse Type   | 1                       | 1              | 3             |

</div>

**Notes**

* The Cooking Mek from Hold can hold auras and trigger reactions, including Swirl and Shatter.
* Furina's Skill summons can move the Cooking Mek from Hold.
* The Cooking Mek from Hold can make up to 10 dishes per week, which count towards the Battle Pass cooking task.

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute       | Burst              |
| :-------------- | :----------------- |
| DMG \(T9%\)     | 1007.76%           |
| Healing \(T9%\) | 292.45% ATK + 2193 |
| GU              | 2U                 |
| ICD             | None               |
| Damage Element  | Cryo               |
| Damage Type     | Burst              |
| Energy Cost     | 60                 |
| Cooldown        | 15s                |
| Poise Damage    | 150                |
| Impulse Type    | Air, 50, 800       |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Escoffier.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1jmmWW0RXjYt6VbQjcdumUQaMxAhJDA5zqjubkTqiglg/edit" />

## Ascension Passives

import Passive from '@site/src/components/char/Passive'

<Tabs queryString="passive">
<TabItem value='passive' label='Passive'>
<Passive char={char} passive={2} />
</TabItem>

<TabItem value='a1' label='Ascension 1'>
<Passive char={char} passive={0} />

**Notes**

* The healing does not snapshot.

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

<Card item={require('../../evidence/characters/cryo/escoffier.md')} />
