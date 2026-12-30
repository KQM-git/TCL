---
description: Head coach of the fitness club at the Collective of Plenty, and a renowned Natlanese nutritionist.
---

import char from '@site/src/data/characters/Iansan.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Iansan
import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Iansan.png')} alt="Iansan's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Iansan Mains Discord]()
* [Full Iansan Written Guide]()
* [Iansan Quick Guide]()
* [# Minute Video Guide to Iansan]()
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
frames are from https://docs.google.com/spreadsheets/d/14Cz9g01vOPr2_Zj-n2sjhLazUQgIiKiepfASyASwYks/edit and https://github.com/KQM-git/kqmsim, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Weighted_Spike
the Skill and Swift Stormflight ICDs are from the same sources, KQMsim has no ICD for both
-->

| String | Talent 9% | Frames | MV/s      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 86.30%    | 21     | 246.57%/s | 43.70        | 3            |
| 2-Hit  | 78.57%    | 25     | 188.57%/s | 39.78        | 3            |
| 3-Hit  | 118.29%   | 53     | 133.91%/s | 59.90        | 3            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String            | Talent 9% | Frames | MV/s      | Stamina Cost                       | GU  | ICD  | Poise Damage | Impulse Type |
| :---------------- | :-------- | :----- | :-------- | :--------------------------------- | :-- | :--- | :----------- | :----------- |
| CA                | 184.23%   | 52     | 212.57%/s | 25                                 | -   | -    | 120          | 5            |
| Swift Stormflight | 154.68%   | 32     | 290.03%/s | 25 \(0 for the first after Skill\) | 1U  | 0.5s | 120          | 3            |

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
* Iansan's 3rd Normal Attack and Swift Stormflight are blunt attacks.

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute      | Skill                       |
| :------------- | :-------------------------- |
| DMG \(T9%\)    | 486.88%                     |
| Particles      | 4 \(-\)                     |
| GU             | 1U                          |
| ICD            | Standard                    |
| Damage Element | Electro                     |
| Damage Type    | Skill \(Nightsoul-aligned\) |
| CD             | 16s                         |
| Poise Damage   | 120                         |
| Impulse Type   | 3                           |

| Attribute                   | Nightsoul's Blessing                                                                                         |
| :-------------------------- | :----------------------------------------------------------------------------------------------------------- |
| Nightsoul Points            | 54                                                                                                           |
| Nightsoul Point Consumption | 6/s, +10 per dash, +6 per running jump <br/> Rushing Thunderbolt: +14 per dash, +14 per leap, +20/s on water |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

**Notes**

* Iansan's Skill is not a blunt attack.

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute            | Burst                                                                                       |
| :------------------- | :------------------------------------------------------------------------------------------ |
| DMG \(T9%\)          | 731.68%                                                                                     |
| ATK Bonus            | ≥42 Nightsoul Points: 27% ATK <br/> Below 42 Nightsoul Points: 0.5% ATK per Nightsoul Point |
| Max ATK Bonus \(T9\) | 650                                                                                         |
| GU                   | 1U                                                                                          |
| ICD                  | None                                                                                        |
| Damage Element       | Electro                                                                                     |
| Damage Type          | Burst \(Nightsoul-aligned\)                                                                 |
| Energy Cost          | 70                                                                                          |
| Duration             | 12s                                                                                         |
| Cooldown             | 18s                                                                                         |
| Poise Damage         | 180                                                                                         |
| Impulse Type         | Air, 100, 700                                                                               |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

**Notes**

* The ATK Bonus is affected by Iansan's ATK% buffs, but not by Bennett's Burst.
* The ATK Bonus is removed as soon as the character goes off field.
* Iansan's Burst is not a blunt attack.

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Iansan.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/14Cz9g01vOPr2_Zj-n2sjhLazUQgIiKiepfASyASwYks/edit" />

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

<Card item={require('../../evidence/characters/electro/iansan.md')} />
