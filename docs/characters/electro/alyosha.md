---
description: A "professional hunter" and master of the Snezhnayan snowfields. A fierce, distinct "idealism" burns beneath his calm demeanor.
---

import char from '@site/src/data/characters/Alyosha.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Alyosha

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

<Image img={require('/img/characters/gacha/Alyosha.png')} alt="Alyosha's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Alyosha Mains Discord]()
* [Full Alyosha Written Guide]()
* [Alyosha Quick Guide]()
* [# Minute Video Guide to Alyosha]()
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
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Skirmishing_Spear
-->

| String | Talent 9%       | Poise Damage | Impulse Type |
| :----- | :-------------- | :----------- | :----------- |
| 1-Hit  | 87.85%          | 44.40        | 3            |
| 2-Hit  | 88.48%          | 44.80        | 3            |
| 3-Hit  | 62.88% + 58.46% | 30.70 ×2     | 2 + 3        |
| 4-Hit  | 139.36%         | 70.60        | 5            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9% | Stamina Cost | Poise Damage | Impulse Type |
| :----- | :-------- | :----------- | :----------- | :----------- |
| CA     | 203.98%   | 25           | 120          | 5            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Plunging Attack' />

| Damage Type     | Talent 9% | Poise Damage | Impulse Type |
| :-------------- | :-------- | :----------- | :----------- |
| Plunge DMG      | 117.46%   | 25           | 2            |
| Low Plunge DMG  | 234.86%   | 100          | 4            |
| High Plunge DMG | 293.36%   | 150          | 7            |

</div>

<!-- **Notes**

-->

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute                            | Tap                                              | Hold                                             |
| :----------------------------------- | :----------------------------------------------- | :----------------------------------------------- |
| DMG \(T9%\)                          | 487.42%                                          | 609.28%                                          |
| Particles                            | 5 \(-\)                                          | 5 \(-\)                                          |
| GU                                   | 1U                                               | 1U                                               |
| ICD                                  | None                                             | None                                             |
| Damage Element                       | Electro                                          | Electro                                          |
| Damage Type                          | Skill                                            | Skill                                            |
| Hunter's Precision ATK Bonus \(T9%\) | 20.14%                                           | 20.14%                                           |
| Duration                             | Hunter's Mark: 15s <br/> Hunter's Precision: 15s | Hunter's Mark: 15s <br/> Hunter's Precision: 15s |
| CD                                   | 15s                                              | 15s                                              |
| Poise Damage                         | 125                                              | 125                                              |
| Impulse Type                         | 3                                                | 4                                                |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Fulgurite Hunting Field | Tugarin      |
| :------------- | :---------------------- | :----------- |
| DMG \(T9%\)    | 127.43%                 | 85.38%       |
| GU             | 1U                      | 1U           |
| ICD            | 1.6s, shared            | 1.6s, shared |
| Damage Element | Electro                 | Electro      |
| Damage Type    | Burst                   | Burst        |
| Interval       | 2s                      | 2s           |
| Energy Cost    | 70                      | 70           |
| Duration       | 14s                     | 14s          |
| Cooldown       | 18s                     | 18s          |
| Poise Damage   | 25                      | 35           |
| Impulse Type   | 2                       | 3            |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

<!-- 
import charFrames from '@site/src/data/frames/Alyosha.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} />
-->

## Ascension Passives

import Passive from '@site/src/components/char/Passive'


<Tabs queryString="passive">
<TabItem value='passive' label='Passive'>
<Passive char={char} passive={3} />
</TabItem>

<TabItem value='a1' label='Ascension 1'>
<Passive char={char} passive={0} />
</TabItem>

<TabItem value="a4" label="Ascension 4">
<Passive char={char} passive={1} />
</TabItem>

<TabItem value='stellar' label='Stellar Jubilee'>
<Passive char={char} passive={2} />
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

<Card item={require('../../evidence/characters/electro/alyosha.md')} />
