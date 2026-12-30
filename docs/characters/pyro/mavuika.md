---
description: The leader of Natlan who inherited the Ancient Name of "Kiongozi." She made a vow to illuminate the future of the nation of war with the Sacred Flame.
---

import char from '@site/src/data/characters/Mavuika.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Mavuika

import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Mavuika.png')} alt="Mavuika's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Mavuika Mains Discord]()
* [Full Mavuika Written Guide]()
* [Mavuika Quick Guide]()
* [# Minute Video Guide to Mavuika]()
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
Normal, Charged and Flamestrider attack frames are from https://github.com/KQM-git/kqmsim (those tabs are empty in the sheet), all others are also from https://docs.google.com/spreadsheets/d/1HmsTvcv127qYflBtgjV8-4-ldteXGcDFdUv9JnyFz2o/edit, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Flames_Weave_Life
-->

| String | Talent 9% | Frames | MV/s      | Poise Damage | Impulse Type  |
| :----- | :-------- | :----- | :-------- | :----------- | :------------ |
| 1-Hit  | 147.04%   | 31     | 284.59%/s | 107          | 3             |
| 2-Hit  | 67.02% ×2 | 42     | 191.49%/s | 48.8 ×2      | 3             |
| 3-Hit  | 61.04% ×3 | 46     | 238.85%/s | 44.43 ×3     | 4             |
| 4-Hit  | 213.47%   | 60     | 213.47%/s | 155.4        | Air, 400, 800 |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9% | Frames | MV/s      | Stamina Cost | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- | :----------- |
| CA     | 356.13%   | 98     | 218.04%/s | 50           | 120          | 6            |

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

| Attribute      | Skill DMG \(Tap\)           | Skill DMG \(Hold\)          | Ring of Searing Radiance    |
| :------------- | :-------------------------- | :-------------------------- | :-------------------------- |
| DMG \(T9%\)    | 126.48%                     | 126.48%                     | 217.60%                     |
| Particles      | 5 \(-\)                     | 5 \(-\)                     | -                           |
| GU             | 1U                          | 1U                          | 1U                          |
| ICD            | None                        | None                        | None                        |
| Snapshot       | -                           | -                           | Dynamic                     |
| Damage Element | Pyro                        | Pyro                        | Pyro                        |
| Damage Type    | Skill \(Nightsoul-aligned\) | Skill \(Nightsoul-aligned\) | Skill \(Nightsoul-aligned\) |
| Interval       | -                           | -                           | 2s                          |
| CD             | 15s                         | 15s                         | -                           |
| Poise Damage   | 75                          | 75                          | 50                          |
| Impulse Type   | 3                           | Air, 200, 700               | 3                           |

| Flamestrider  | Talent 9% | Frames | MV/s      | GU  | ICD              | Damage Type \(Nightsoul-aligned\) | Poise Damage | Impulse Type  |
| :------------ | :-------- | :----- | :-------- | :-- | :--------------- | :-------------------------------- | :----------- | :------------ |
| 1-Hit         | 105.21%   | 23     | 274.46%/s | 1U  | Standard, shared | Normal                            | 76.6         | 3             |
| 2-Hit         | 108.64%   | 32     | 203.70%/s | 1U  | Standard, shared | Normal                            | 79.1         | 3             |
| 3-Hit         | 128.58%   | 35     | 220.42%/s | 1U  | Standard, shared | Normal                            | 93.6         | 3             |
| 4-Hit         | 128.06%   | 27     | 284.58%/s | 1U  | Standard, shared | Normal                            | 93.2         | 3             |
| 5-Hit         | 167.19%   | 68     | 147.52%/s | 1U  | Standard, shared | Normal                            | 121.7        | Air, 100, 800 |
| Sprint        | 148.52%   | -      | -         | 1U  | Standard, shared | None                              | 75           | Air, 200, 700 |
| CA \(Cyclic\) | 181.70%   | 45     | 242.27%/s | 1U  | Standard, shared | Charged                           | 60           | Air, 5, 600   |
| CA \(Final\)  | 252.80%   | -      | -         | 1U  | Standard, shared | Charged                           | 120          | Air, 20, 800  |
| Plunge        | 293.88%   | -      | -         | 1U  | Standard, shared | Plunging                          | 150          | 7             |

| Attribute                   | Nightsoul's Blessing | Ring of Searing Radiance | Flamestrider                                                                                                                                             |
| :-------------------------- | :------------------- | :----------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nightsoul Points            | 80                   | -                        | -                                                                                                                                                        |
| Nightsoul Point Consumption | -                    | 5/s, +3 per attack       | 9/s, +2/s during Charged Attack, +1 per Normal Attack hit, +10 per dash, +20/s while sprinting, +8/s while climbing, +5/s over water, +3/s while gliding |

</div>

**Notes**

* During the Flamestrider Charged Attack, Mavuika's position is at the center of the circle she drives in, which matters for circle-based buffs.
* The Flamestrider Charged Attack can be extended up to about 21 spins by releasing the attack button during its startup and tapping it. The hitbox disappears after the 14th hit.
* The startup of the Flamestrider Charged Attack can trigger the Bursts of Yelan and Xingqiu.
* The Normal Attack string continues when the Flamestrider ends \(N4 is followed by another N4\).
* Dashing during a Flamestrider Normal Attack does not reset the Normal Attack string, but dashing during the transition between Normal Attacks does.

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute                                     | Burst                         |
| :-------------------------------------------- | :---------------------------- |
| DMG \(T9%\)                                   | 756.16%                       |
| Sunfell Slice DMG Bonus \(T9%\)               | 2.72% ATK per Fighting Spirit |
| Flamestrider Normal Attack DMG Bonus \(T9%\)  | 0.47% ATK per Fighting Spirit |
| Flamestrider Charged Attack DMG Bonus \(T9%\) | 0.95% ATK per Fighting Spirit |
| GU                                            | 1U                            |
| ICD                                           | None                          |
| Damage Element                                | Pyro                          |
| Damage Type                                   | Burst \(Nightsoul-aligned\)   |
| Energy Cost                                   | 100~200 Fighting Spirit       |
| Duration                                      | 7s                            |
| Cooldown                                      | 18s                           |
| Poise Damage                                  | 150                           |
| Impulse Type                                  | Air, 100, 600                 |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

**Notes**

* The Burst consumes Nightsoul points before the consumption is paused, even without using the Skill first.
* The Burst does not give Resolve stacks to Raiden, and is not buffed by her Skill.

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Mavuika.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1HmsTvcv127qYflBtgjV8-4-ldteXGcDFdUv9JnyFz2o/edit" />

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

**Notes**

* The duration is extended by Mavuika's own hitlag.

</TabItem>

<TabItem value="a4" label="Ascension 4">
<Passive char={char} passive={1} />

**Notes**

* The DMG bonus is updated once per second, and its duration is extended by Mavuika's own hitlag.
* This does not affect other players' characters in Co-Op.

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

**Notes**

* The range of the DEF decrease is shorter than the damage range.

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

<Card item={require('../../evidence/characters/pyro/mavuika.md')} />
