---
description: Grand Master of the Knights of Favonius. Knight of Boreas, protector of Mondstadt.
---

import char from '@site/src/data/characters/Varka.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Varka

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

<Image img={require('/img/characters/gacha/Varka.png')} alt="Varka's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Varka Mains Discord]()
* [Full Varka Written Guide]()
* [Varka Quick Guide]()
* [# Minute Video Guide to Varka]()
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
frames are from https://github.com/KQM-git/kqmsim, then https://docs.google.com/spreadsheets/d/1UVYs8kvZzwubh1BhsWSd63uW7RJVh7jlbLU5FEFFTAA/edit for what it does not have, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Favonius_Bladework:_Dancing_Radiance
Four Winds' Ascension to walk is 65f and to swap is 68f in KQMsim, the frame sheet has 68f and 65f
-->

| String | Talent 9%        | Frames | MV/s      | Poise Damage  | Impulse Type |
| :----- | :--------------- | :----- | :-------- | :------------ | :----------- |
| 1-Hit  | 120.26%          | 23     | 313.72%/s | 87.53         | 3            |
| 2-Hit  | 44.07% + 81.85%  | 29     | 260.52%/s | 32.08 + 59.57 | 2 + 3        |
| 3-Hit  | 59.59% + 110.67% | 55     | 185.74%/s | 43.37 + 80.55 | 2 + 3        |
| 4-Hit  | 101.84% + 54.84% | 40     | 235.02%/s | 74.12 + 39.91 | 2 + 3        |
| 5-Hit  | 128.15% + 69.00% | 73     | 162.04%/s | 93.27 + 50.22 | 6            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9%        | Frames | MV/s      | Stamina Cost | Poise Damage | Impulse Type |
| :----- | :--------------- | :----- | :-------- | :----------- | :----------- | :----------- |
| CA     | 157.34% + 84.72% | 58     | 250.41%/s | 50           | 78 + 42      | 6            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Plunging Attack' />

| Damage Type     | Talent 9% | Poise Damage | Impulse Type |
| :-------------- | :-------- | :----------- | :----------- |
| Plunge DMG      | 137.03%   | 35           | 2            |
| Low Plunge DMG  | 274.01%   | 150          | 4            |
| High Plunge DMG | 342.25%   | 200          | 7            |

</div>

**Notes**

* MV/s are calculated using the shortest possible frames without any animation cancels, for different cancels see [below](#frames).

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute      | Skill DMG               | Four Winds' Ascension           |
| :------------- | :---------------------- | :------------------------------ |
| DMG \(T9%\)    | 473.28%                 | 298.79% + 160.89%               |
| Particles      | 6 \(-\)                 | -                               |
| GU             | 1U                      | 1U                              |
| ICD            | None                    | None                            |
| Damage Element | Anemo                   | Pyro/Hydro/Electro/Cryo + Anemo |
| Damage Type    | Skill                   | Skill                           |
| Duration       | Sturm und Drang: 12s    | -                               |
| CD             | Tap: 16s <br/> Hold: 8s | 11s, shared with Azure Devour   |
| Poise Damage   | 100                     | 65 + 35                         |
| Impulse Type   | 5                       | Air, 0, 600                     |

| Sturm und Drang | Talent 9%         | Frames | MV/s      | Damage Element                  | Poise Damage  | Impulse Type |
| :-------------- | :---------------- | :----- | :-------- | :------------------------------ | :------------ | :----------- |
| 1-Hit           | 150.33%           | 23     | 392.17%/s | Pyro/Hydro/Electro/Cryo         | 87.53         | 3            |
| 2-Hit           | 55.09% + 102.31%  | 29     | 325.66%/s | Anemo + Pyro/Hydro/Electro/Cryo | 32.08 + 59.57 | 2 + 3        |
| 3-Hit           | 74.49% + 138.34%  | 55     | 232.18%/s | Anemo + Pyro/Hydro/Electro/Cryo | 43.37 + 80.55 | 2 + 3        |
| 4-Hit           | 127.30% + 68.55%  | 40     | 293.77%/s | Pyro/Hydro/Electro/Cryo + Anemo | 74.12 + 39.91 | 2 + 3        |
| 5-Hit           | 160.18% + 86.25%  | 73     | 202.55%/s | Pyro/Hydro/Electro/Cryo + Anemo | 93.27 + 50.22 | 6            |
| CA              | 196.67% + 105.90% | 58     | 313.00%/s | Pyro/Hydro/Electro/Cryo + Anemo | 78 + 42       | 6            |

| Special CA   | Talent 9%              | Frames | MV/s      | Damage Element                  | Poise Damage  | Impulse Type                                 |
| :----------- | :--------------------- | :----- | :-------- | :------------------------------ | :------------ | :------------------------------------------- |
| Azure Devour | 159.12% ×2 + 85.68% ×2 | 64     | 459.00%/s | Pyro/Hydro/Electro/Cryo + Anemo | 39 ×2 + 21 ×2 | 1st slash: 7 <br/> 2nd slash: Air, 200, -600 |

| Attribute           | Normal Attacks                                           | Charged Attacks and Azure Devour                         |
| :------------------ | :------------------------------------------------------- | :------------------------------------------------------- |
| Sturm und Drang GU  | 1U                                                       | 1U                                                       |
| Sturm und Drang ICD | Standard, separate for Anemo and Pyro/Hydro/Electro/Cryo | Standard, separate for Anemo and Pyro/Hydro/Electro/Cryo |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | 1-Hit                                                            | 2-Hit   |
| :------------- | :--------------------------------------------------------------- | :------ |
| DMG \(T9%\)    | 572.83%                                                          | 308.45% |
| GU             | 1U                                                               | 1U      |
| ICD            | None                                                             | None    |
| Damage Element | Pyro/Hydro/Electro/Cryo \(Anemo if there are none in the party\) | Anemo   |
| Damage Type    | Burst                                                            | Burst   |
| Energy Cost    | 60                                                               | 60      |
| Cooldown       | 15s                                                              | 15s     |
| Poise Damage   | 130                                                              | 70      |
| Impulse Type   | Air, 0, 600                                                      | 4       |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Varka.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1UVYs8kvZzwubh1BhsWSd63uW7RJVh7jlbLU5FEFFTAA/edit" />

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

<Card item={require('../../evidence/characters/anemo/varka.md')} />
