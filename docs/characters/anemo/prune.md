---
description: A diminutive Witch Hunter who has journeyed all the way from Nod-Krai with the singular purpose of rooting out a witch who, to hear her tell it, has committed every sin imaginable — including bullying little kids!
---

import char from '@site/src/data/characters/Prune.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Prune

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

<Image img={require('/img/characters/gacha/Prune.png')} alt="Prune's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Prune Mains Discord]()
* [Full Prune Written Guide]()
* [Prune Quick Guide]()
* [# Minute Video Guide to Prune]()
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
frames are from https://github.com/KQM-git/kqmsim, then https://docs.google.com/spreadsheets/d/1VuV6vKu9V6P6VUFYopiiJXx6eJmwP3fX_3j16NmGGqk/edit for what it does not have, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Prune
-->

| String | Talent 9% | Frames | MV/s      | GU  | ICD      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :-- | :------- | :----------- | :----------- |
| 1-Hit  | 82.66%    | 23     | 215.63%/s | 1U  | Standard | 54.70        | 3            |
| 2-Hit  | 82.08%    | 49     | 100.51%/s | 1U  | Standard | 54.30        | 3            |
| 3-Hit  | 115.56%   | 63     | 110.06%/s | 1U  | Standard | 76.50        | 3            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9% | Frames | MV/s      | Stamina Cost | GU  | ICD  | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :-- | :--- | :----------- | :----------- |
| CA     | 226.98%   | 96     | 141.86%/s | 50           | 1U  | None | 120          | 3            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Plunging Attack' />

| Damage Type     | Talent 9% | Poise Damage | Impulse Type |
| :-------------- | :-------- | :----------- | :----------- |
| Plunge DMG      | 104.41%   | 5            | 2            |
| Low Plunge DMG  | 208.77%   | 50           | 3            |
| High Plunge DMG | 260.76%   | 100          | 4            |

</div>

**Notes**

* MV/s are calculated using the shortest possible frames without any animation cancels, for different cancels see [below](#frames).

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute      | Skill DMG | Special Skill DMG       |
| :------------- | :-------- | :---------------------- |
| DMG \(T9%\)    | 284.65%   | 347.75%                 |
| Particles      | 5 \(-\)   | 5 \(-\)                 |
| GU             | 1U        | 1U                      |
| ICD            | None      | None                    |
| Damage Element | Anemo     | Pyro/Hydro/Electro/Cryo |
| Damage Type    | Skill     | Skill                   |
| CD             | 15s       | 15s                     |
| Poise Damage   | 50        | 75                      |
| Impulse Type   | 3         | 4                       |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Skill DMG | Witchlure Bell |
| :------------- | :-------- | :------------- |
| DMG \(T9%\)    | 164.83%   | 119.75%        |
| GU             | 1U        | 1U             |
| ICD            | None      | None           |
| Damage Element | Anemo     | Anemo          |
| Damage Type    | Burst     | Burst          |
| Interval       | -         | 2s             |
| Energy Cost    | 70        | 70             |
| Duration       | -         | 12s            |
| Cooldown       | 18s       | 18s            |
| Poise Damage   | 30        | 10             |
| Impulse Type   | 4         | 2              |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Prune.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1VuV6vKu9V6P6VUFYopiiJXx6eJmwP3fX_3j16NmGGqk/edit" />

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

<TabItem value="hexerei" label="Witch's Eve Rite" >
<Passive char={char} passive={3} />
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

<Card item={require('../../evidence/characters/anemo/prune.md')} />
