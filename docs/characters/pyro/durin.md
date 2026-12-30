---
description: A dragon born from M's pen, who came to alight in the human world. His "story" continues to unfold.
---

import char from '@site/src/data/characters/Durin.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Durin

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

<Image img={require('/img/characters/gacha/Durin.png')} alt="Durin's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Durin Mains Discord]()
* [Full Durin Written Guide]()
* [Durin Quick Guide]()
* [# Minute Video Guide to Durin]()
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
frames are from https://github.com/KQM-git/kqmsim, then https://docs.google.com/spreadsheets/d/1iOPmOa6RcDB2yTt4lP2phoZ4gCHe0x217bP427Fl3vY/edit for what it does not have, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Radiant_Wingslash
Denial of Darkness ICD is 0.3s in KQMsim, standard in the datamine and on the wiki, the result is the same for one Skill use
-->

| String | Talent 9% | Frames | MV/s      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 83.87%    | 19     | 264.85%/s | 47.80        | 3            |
| 2-Hit  | 75.33%    | 14     | 322.84%/s | 42.90        | 3            |
| 3-Hit  | 53.58% ×2 | 48     | 133.95%/s | 30.50 ×2     | 3            |
| 4-Hit  | 130.72%   | 66     | 118.84%/s | 74.50        | 3            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9% | Frames | MV/s      | Stamina Cost | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- | :----------- |
| CA     | 208.40%   | 53     | 235.92%/s | 20           | 120          | 6            |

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

| Attribute          | Confirmation of Purity | Denial of Darkness         |
| :----------------- | :--------------------- | :------------------------- |
| DMG \(T9%\)        | 179.52%                | 122.81% + 90.44% + 109.89% |
| Particles          | 4 \(-\)                | 4 \(-\)                    |
| GU                 | 1U                     | 1U                         |
| ICD                | None                   | Standard                   |
| Damage Element     | Pyro                   | Pyro                       |
| Damage Type        | Skill                  | Skill                      |
| Energy Regenerated | 30 \(6s CD\)           | 30 \(6s CD\)               |
| Duration           | 30s                    | 30s                        |
| CD                 | 12s                    | 12s                        |
| Poise Damage       | 100                    | 40 + 30 + 30               |
| Impulse Type       | Air, 0, 600            | 3                          |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Principle of Purity         | Dragon of White Flame | Principle of Darkness                         | Dragon of Dark Decay |
| :------------- | :-------------------------- | :-------------------- | :-------------------------------------------- | :------------------- |
| DMG \(T9%\)    | 202.23% + 163.88% + 190.13% | 160.89%               | 213.25% + 172.99% + 190.13%                   | 220.73%              |
| GU             | 1U                          | 1U                    | 1U                                            | 1U                   |
| ICD            | Standard                    | 1.5s                  | Standard                                      | 2s                   |
| Damage Element | Pyro                        | Pyro                  | Pyro                                          | Pyro                 |
| Damage Type    | Burst                       | Burst                 | Burst                                         | Burst                |
| Interval       | -                           | 0.98s                 | -                                             | 1.23s                |
| Energy Cost    | 70                          | -                     | 70                                            | -                    |
| Duration       | -                           | 20s                   | -                                             | 20s                  |
| Cooldown       | 18s                         | -                     | 18s                                           | -                    |
| Poise Damage   | 30 + 20 + 20                | 20                    | 30 + 20 + 20                                  | 20                   |
| Impulse Type   | 3                           | 3                     | 1st hit: Air, 0, 600 <br/> 2nd and 3rd hit: 3 | 3                    |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Durin.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1iOPmOa6RcDB2yTt4lP2phoZ4gCHe0x217bP427Fl3vY/edit" />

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

<Card item={require('../../evidence/characters/pyro/durin.md')} />
