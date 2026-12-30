---
description: A multifunctional robot containing integrated mechanical components from various nations. The Source Core in her chest has endured the passage of countless years.
---

import char from '@site/src/data/characters/Ineffa.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Ineffa

<!-- 
Checklist for other pages:
Gauges: docs/resources/compendiums/elemental-gauges.md
Particles: docs/resources/compendiums/elemental-skill-particles.md
Flat damage buffs: docs/combat-mechanics/damage/damage-formula.md
Snapshot/Dynamic: docs/combat-mechanics/snapshot-and-dynamic.md
-->

import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Ineffa.png')} alt="Ineffa's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Ineffa Mains Discord]()
* [Full Ineffa Written Guide]()
* [Ineffa Quick Guide]()
* [# Minute Video Guide to Ineffa]()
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
frames are from https://docs.google.com/spreadsheets/d/15hb6buvXkYlTeK8DJijWUFnTk5IWcz4zJEepKUkoxBw/edit and https://github.com/KQM-git/kqmsim, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Cyclonic_Duster
-->

| String | Talent 9% | Frames | MV/s      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 64.00%    | 13     | 295.38%/s | 32.40        | 3            |
| 2-Hit  | 62.87%    | 19     | 198.54%/s | 31.80        | 3            |
| 3-Hit  | 41.81% ×2 | 35     | 143.35%/s | 21.20 ×2     | 2 + 3        |
| 4-Hit  | 103.01%   | 52     | 118.86%/s | 52.20        | 6            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9% | Frames | MV/s      | Stamina Cost | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- | :----------- |
| CA     | 174.43%   | 46     | 227.52%/s | 25           | 120          | 4            |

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

| Attribute                 | Skill DMG                                   | Birgitta Discharge               |
| :------------------------ | :------------------------------------------ | :------------------------------- |
| DMG \(T9%\)               | 146.88%                                     | 163.20%                          |
| Shield Absorption \(T9%\) | 376.01% ATK + 2820 \(250% against Electro\) | -                                |
| Particles                 | 0~1 \(1:2\) per hit \(0.3s ICD\)            | 0~1 \(1:2\) per hit \(0.3s ICD\) |
| GU                        | 1U                                          | 1U                               |
| ICD                       | None                                        | None                             |
| Snapshot                  | -                                           | Dynamic                          |
| Damage Element            | Electro                                     | Electro                          |
| Damage Type               | Skill                                       | Skill                            |
| Interval                  | -                                           | 2s                               |
| Duration                  | Shield: 20s                                 | 20s                              |
| CD                        | 16s                                         | -                                |
| Poise Damage              | 50                                          | 30                               |
| Impulse Type              | 2                                           | 2                                |

</div>

**Notes**

* If Birgitta is summoned close enough to an object, it can get stuck inside.

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Burst    |
| :------------- | :------- |
| DMG \(T9%\)    | 1150.56% |
| GU             | 1U       |
| ICD            | None     |
| Damage Element | Electro  |
| Damage Type    | Burst    |
| Energy Cost    | 60       |
| Cooldown       | 15s      |
| Poise Damage   | 200      |
| Impulse Type   | 7        |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Ineffa.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/15hb6buvXkYlTeK8DJijWUFnTk5IWcz4zJEepKUkoxBw/edit" />

## Ascension Passives

import Passive from '@site/src/components/char/Passive'

<Tabs queryString="passive">
<TabItem value='passive' label='Passive'>
<Passive char={char} passive={3} />

**Notes**

* Ineffa needs to be the one eating the food, but she does not need to be on field.

</TabItem>

<TabItem value='moonsign' label='Moonsign Benediction'>
<Passive char={char} passive={2} />

**Notes**

* The Base DMG bonus takes Bennett's ATK buff into account.

</TabItem>

<TabItem value='a1' label='Ascension 1'>
<Passive char={char} passive={0} />

**Notes**

* This damage does not snapshot.
* This damage benefits from Kujou Sara's C6.

</TabItem>

<TabItem value="a4" label="Ascension 4">
<Passive char={char} passive={1} />

**Notes**

* The Elemental Mastery bonus does not snapshot Ineffa's ATK, it updates over time.
* This does not increase the ATK bonus from Staff of the Scarlet Sands.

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

<Card item={require('../../evidence/characters/electro/ineffa.md')} />
