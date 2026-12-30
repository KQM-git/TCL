---
description: Deacon of the Church of Favonius and the Anemo Archon's representative in the church.
---

import char from '@site/src/data/characters/Dahlia.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Dahlia

<!-- 
Checklist for other pages:
Gauges: docs/resources/compendiums/elemental-gauges.md
Particles: docs/resources/compendiums/elemental-skill-particles.md
Flat damage buffs: docs/combat-mechanics/damage/damage-formula.md
Snapshot/Dynamic: docs/combat-mechanics/snapshot-and-dynamic.md
-->

import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Dahlia.png')} alt="Dahlia's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Dahlia Mains Discord]()
* [Full Dahlia Written Guide]()
* [Dahlia Quick Guide]()
* [# Minute Video Guide to Dahlia]()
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
frames are from https://docs.google.com/spreadsheets/d/1TzEFkSrn0vZ08hBKUMvazkP1A1N82ZQBYrnV3lnvICU/edit and https://github.com/KQM-git/kqmsim, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Favonius_Bladework_-_Ritual
-->

| String | Talent 9%       | Frames | MV/s      | Poise Damage | Impulse Type |
| :----- | :-------------- | :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 80.00%          | 21     | 228.57%/s | 45.60        | 3            |
| 2-Hit  | 73.67%          | 20     | 221.01%/s | 42.00        | 3            |
| 3-Hit  | 43.62% + 53.31% | 39     | 149.12%/s | 27.60 ×2     | 3            |
| 4-Hit  | 120.63%         | 71     | 101.94%/s | 68.70        | 4            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9%        | Frames | MV/s      | Stamina Cost | Poise Damage | Impulse Type |
| :----- | :--------------- | :----- | :-------- | :----------- | :----------- | :----------- |
| CA     | 73.26% + 101.17% | 67     | 156.21%/s | 20           | 60 ×2        | 2 + 6        |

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

| Attribute      | Skill   |
| :------------- | :------ |
| DMG \(T9%\)    | 395.76% |
| Particles      | 3 \(-\) |
| GU             | 1U      |
| ICD            | None    |
| Damage Element | Hydro   |
| Damage Type    | Skill   |
| CD             | 9s      |
| Poise Damage   | 80      |
| Impulse Type   | 7       |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute                 | Burst                                     |
| :------------------------ | :---------------------------------------- |
| DMG \(T9%\)               | 690.88%                                   |
| Shield Absorption \(T9%\) | 5.71% Max HP + 658 \(250% against Hydro\) |
| GU                        | 2U                                        |
| ICD                       | None                                      |
| Damage Element            | Hydro                                     |
| Damage Type               | Burst                                     |
| Energy Cost               | 60                                        |
| Duration                  | 12s                                       |
| Cooldown                  | 15s                                       |
| Poise Damage              | 100                                       |
| Impulse Type              | 4                                         |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

**Notes**

* Normal Attacks that hit multiple enemies only count as one attack towards Benison stacks, but multi-hit Normal Attacks count as multiple attacks.
* Attacks against immune enemies count towards Benison stacks.
* Raiden's Burst attacks do not count towards Benison stacks.

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Dahlia.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1TzEFkSrn0vZ08hBKUMvazkP1A1N82ZQBYrnV3lnvICU/edit" />

## Ascension Passives

import Passive from '@site/src/components/char/Passive'

<Tabs queryString="passive">
<TabItem value='passive' label='Passive'>
<Passive char={char} passive={2} />
</TabItem>

<TabItem value='a1' label='Ascension 1'>
<Passive char={char} passive={0} />

**Notes**

* Hitting multiple enemies at once does not grant additional Benison stacks.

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

<Card item={require('../../evidence/characters/hydro/dahlia.md')} />
