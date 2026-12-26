---
description: A young warrior of the Nanatzcayan, given the Ancient Name of "Uthabiti." Kind-hearted and insatiably persistent, she grows stronger and more capable with each setback she faces.
---

import char from '@site/src/data/characters/Kachina.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Kachina

<!-- Remove this warning when adding the basic mechs ticket -->
:::caution
This character has not yet had their findings added to the TCL. Most information will be unavailable.
:::

import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Kachina.png')} alt="Kachina's gacha art" />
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
frames and mv/s are left out: there is no frame sheet and KQMsim does not have this character yet
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Cragbiter
the wiki lists 100 poise damage / Air, 20, 600 for Mounted and 75 / Air, 100, 600 for Independent
-->

| String | Talent 9%       | Poise Damage  | Impulse Type |
| :----- | :-------------- | :------------ | :----------- |
| 1-Hit  | 90.76%          | 45.95         | 3            |
| 2-Hit  | 50.65% + 56.28% | 25.64 + 28.49 | 3            |
| 3-Hit  | 129.39%         | 65.51         | 3            |
| 4-Hit  | 142.27%         | 72.03         | 4            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9% | Stamina Cost | Poise Damage | Impulse Type |
| :----- | :-------- | :----------- | :----------- | :----------- |
| CA     | 206.98%   | 25           | 120          | 5            |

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

* MV/s are calculated using the shortest possible frames without any animation cancels, for different cancels see [below](#frames). -->

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute      | Turbo Twirly \(Mounted\)             | Turbo Twirly \(Independent\)  |
| :------------- | :----------------------------------- | :---------------------------- |
| DMG \(T9%\)    | 149.19% DEF                          | 108.39% DEF                   |
| Particles      | 0.67 on average per hit \(0.2s ICD\) | Shared with Mounted           |
| GU             | 1U                                   | 1U                            |
| ICD            | Standard                             | Standard, shared with Mounted |
| Damage Element | Geo                                  | Geo                           |
| Damage Type    | Skill \(Nightsoul-aligned\)          | Skill \(Nightsoul-aligned\)   |
| Interval       | 0.5s                                 | 2s                            |
| CD             | 20s                                  | -                             |
| Poise Damage   | 75                                   | 50                            |
| Impulse Type   | 3                                    | 3                             |

| Attribute                   | Nightsoul's Blessing                                                                                            |
| :-------------------------- | :-------------------------------------------------------------------------------------------------------------- |
| Nightsoul Points            | 60                                                                                                              |
| Nightsoul Point Consumption | 10 per hit \(both modes\) <br/> Mounted: 0.923/s, 1.2/s while climbing, +3.6 per climbing jump, +2 per dismount |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Burst         |
| :------------- | :------------ |
| DMG \(T9%\)    | 654.16% DEF   |
| GU             | 1U            |
| ICD            | None          |
| Damage Element | Geo           |
| Damage Type    | Burst         |
| Energy Cost    | 70            |
| Duration       | 12s           |
| Cooldown       | 18s           |
| Poise Damage   | 150           |
| Impulse Type   | Air, 100, 700 |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

<!-- 
import charFrames from '@site/src/data/frames/Kachina.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} />
-->

## Ascension Passives

import Passive from '@site/src/components/char/Passive'

<Tabs queryString="passive">
<TabItem value='passive' label="Passive">
<Passive char={char} passive={3} />
</TabItem>

<TabItem value='nightsoul' label="Night Realm's Gift">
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

<Card item={require('../../evidence/characters/geo/kachina.md')} />
