---
description: Prima Donna of the Korolevskiy Troupe and a Water Imp who has parted from her kin.
---

import char from '@site/src/data/characters/Vodyanitsa.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Vodyanitsa

<!-- 
Checklist for other pages:
Gauges: docs/resources/compendiums/elemental-gauges.md
Particles: docs/resources/compendiums/elemental-skill-particles.md
Flat damage buffs: docs/combat-mechanics/damage/damage-formula.md
Snapshot/Dynamic: docs/combat-mechanics/snapshot-and-dynamic.md
Proc damage: docs/combat=mechanics/damage/damage-formula#proc-damage-sources
-->
import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Vodyanitsa.png')} alt="Vodyanitsa's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Vodyanitsa Mains Discord]()
* [Full Vodyanitsa Written Guide]()
* [Vodyanitsa Quick Guide]()
* [# Minute Video Guide to Vodyanitsa]()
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
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Psyshkhwe_Arietta
-->

| String | Talent 9% | GU  | ICD      | Poise Damage | Impulse Type |
| :----- | :-------- | :-- | :------- | :----------- | :----------- |
| 1-Hit  | 73.75%    | 1U  | Standard | 8.10         | 2            |
| 2-Hit  | 68.39%    | 1U  | Standard | 7.50         | 2            |
| 3-Hit  | 83.81%    | 1U  | Standard | 9.20         | 2            |
| 4-Hit  | 111.46%   | 1U  | Standard | 12.30        | 2            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9% | Stamina Cost | GU  | ICD  | Poise Damage | Impulse Type |
| :----- | :-------- | :----------- | :-- | :--- | :----------- | :----------- |
| CA     | 210.39%   | 50           | 1U  | None | 90           | 3            |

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

| Attribute      | Skill DMG                    | Horn of Spring's Call        |
| :------------- | :--------------------------- | :--------------------------- |
| DMG \(T9%\)    | 5.56% Max HP                 | 5.56% Max HP                 |
| Particles      | 1 \(-\) per hit \(0.2s ICD\) | 1 \(-\) per hit \(0.2s ICD\) |
| GU             | 1U                           | 1U                           |
| ICD            | Standard, shared             | Standard, shared             |
| Snapshot       | -                            | Dynamic                      |
| Damage Element | Hydro                        | Hydro                        |
| Damage Type    | Skill                        | Skill                        |
| Interval       | -                            | 3s                           |
| Duration       | -                            | 16s                          |
| CD             | 16s                          | -                            |
| Poise Damage   | 50                           | 30                           |
| Impulse Type   | 2                            | 2                            |

| Attribute                           | Song of Ages Past  |
| :---------------------------------- | :----------------- |
| Healing \(T9%\)                     | 4.76% Max HP + 548 |
| Healing Interval                    | 1.5s               |
| Snapshot                            | Dynamic            |
| Hydro and Cryo RES Decrease \(T9%\) | 28.5% \(6s\)       |

</div>

**Notes**

* Each reaction Stellar Swirl DMG instance consumes both a Lead Vocal and a Chorus stack, but only one Chorus stack even with multiple off-field contributors.

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute                           | Burst         |
| :---------------------------------- | :------------ |
| DMG \(T9%\)                         | 77.65% Max HP |
| Song of Ages Past DMG Bonus \(T9%\) | 81.6%         |
| GU                                  | 2U            |
| ICD                                 | None          |
| Damage Element                      | Hydro         |
| Damage Type                         | Burst         |
| Energy Cost                         | 60            |
| Cooldown                            | 15s           |
| Poise Damage                        | 150           |
| Impulse Type                        | 7             |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

<!-- 
import charFrames from '@site/src/data/frames/Vodyanitsa.json'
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

<Card item={require('../../evidence/characters/hydro/vodyanitsa.md')} />
