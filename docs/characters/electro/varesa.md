---
description: A laid-back orchard manager and warrior of the Collective of Plenty. An aspiring hero who hungers for justice... and lots and lots of food!
---

import char from '@site/src/data/characters/Varesa.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Varesa

import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Varesa.png')} alt="Varesa's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Varesa Mains Discord]()
* [Full Varesa Written Guide]()
* [Varesa Quick Guide]()
* [# Minute Video Guide to Varesa]()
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
frames are from https://docs.google.com/spreadsheets/d/1YoeMaH7WsfKJJLBGiKhaV4-oz18qj3g--CawoXePGWk/edit and https://github.com/KQM-git/kqmsim, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/By_the_Horns
-->

| String                  | Talent 9% | Frames | MV/s      | GU  | ICD      | Poise Damage | Impulse Type |
| :---------------------- | :-------- | :----- | :-------- | :-- | :------- | :----------- | :----------- |
| 1-Hit                   | 79.52%    | 33     | 144.58%/s | 1U  | Standard | 8.8          | 3            |
| 2-Hit                   | 68.05%    | 30     | 136.10%/s | 1U  | Standard | 7.5          | 3            |
| 3-Hit                   | 95.73%    | 45     | 127.64%/s | 1U  | Standard | 10.6         | 4            |
| 1-Hit \(Fiery Passion\) | 92.49%    | 29     | 191.36%/s | 1U  | Standard | 10.2         | 3            |
| 2-Hit \(Fiery Passion\) | 88.45%    | 39     | 136.08%/s | 1U  | Standard | 9.8          | 3            |
| 3-Hit \(Fiery Passion\) | 125.10%   | 63     | 119.14%/s | 1U  | Standard | 13.8         | 4            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String               | Talent 9% | Frames | MV/s     | Stamina Cost         | GU  | ICD                                            | Poise Damage | Impulse Type |
| :------------------- | :-------- | :----- | :------- | :------------------- | :-- | :--------------------------------------------- | :----------- | :----------- |
| CA                   | 151.78%   | 142    | 64.13%/s | 50 \(0 after Skill\) | 1U  | Standard, shared with Skill and Volcano Kablam | 80           | Air, 50, 200 |
| CA \(Fiery Passion\) | 157.49%   | 142    | 66.55%/s | 50 \(0 after Skill\) | 1U  | Standard, shared with Skill and Volcano Kablam | 120          | Air, 50, 200 |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Plunging Attack' />

| Damage Type                       | Talent 9% | Poise Damage | Impulse Type |
| :-------------------------------- | :-------- | :----------- | :----------- |
| Plunge DMG                        | 137.03%   | 5            | 2            |
| Low Plunge DMG                    | 274.01%   | 50           | Air, 0, 200  |
| High Plunge DMG                   | 342.25%   | 100          | Air, 0, 600  |
| Plunge DMG \(Fiery Passion\)      | 137.03%   | 5            | 2            |
| Low Plunge DMG \(Fiery Passion\)  | 411.01%   | 50           | Air, 0, 200  |
| High Plunge DMG \(Fiery Passion\) | 513.38%   | 100          | Air, 0, 600  |

</div>

**Notes**

* MV/s are calculated using the shortest possible frames without any animation cancels, for different cancels see [below](#frames).
* Varesa's Charged and Plunging Attacks are blunt attacks. Her Normal Attacks are non-blunt melee attacks.

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute      | Rush                                        | Rush \(Fiery Passion\)                       |
| :------------- | :------------------------------------------ | :------------------------------------------- |
| DMG \(T9%\)    | 126.62%                                     | 180.88%                                      |
| Particles      | 2~3 \(1:1\)                                 | 2~3 \(1:1\), none from the additional charge |
| GU             | 1U                                          | 1U                                           |
| ICD            | Standard, shared with CA and Volcano Kablam | Standard, shared with CA and Volcano Kablam  |
| Damage Element | Electro                                     | Electro                                      |
| Damage Type    | Skill \(Nightsoul-aligned\)                 | Skill \(Nightsoul-aligned\)                  |
| CD             | 9s, 2 charges                               | 9s, 2 charges + 1 additional charge          |
| Poise Damage   | 50                                          | 75                                           |
| Impulse Type   | 3                                           | 3                                            |

| Attribute                 | Nightsoul's Blessing                                                    |
| :------------------------ | :---------------------------------------------------------------------- |
| Nightsoul Points          | 40, +20 per Skill use, +25 per Plunging Attack outside of Fiery Passion |
| Fiery Passion Duration    | 15s                                                                     |
| Follow-Up Strike Duration | 5s                                                                      |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

**Notes**

* Varesa's Skill is a non-blunt melee attack.

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Flying Kick                 | Flying Kick \(Fiery Passion\) | Volcano Kablam                     |
| :------------- | :-------------------------- | :---------------------------- | :--------------------------------- |
| DMG \(T9%\)    | 586.70%                     | 977.84%                       | 684.49%                            |
| GU             | 1U                          | 1U                            | 1U                                 |
| ICD            | None                        | None                          | Standard, shared with CA and Skill |
| Damage Element | Electro                     | Electro                       | Electro                            |
| Damage Type    | Burst \(Nightsoul-aligned\) | Burst \(Nightsoul-aligned\)   | Plunging \(Nightsoul-aligned\)     |
| Energy Cost    | 70                          | 70                            | 30                                 |
| Cooldown       | 18s                         | 18s                           | Ignores the CD                     |
| Poise Damage   | 100                         | 150                           | 75                                 |
| Impulse Type   | Air, 0, 500                 | Air, 0, 500                   | Air, 0, 500                        |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

**Notes**

* Varesa's Burst is a blunt attack, including Volcano Kablam. The Fiery Passion version of Flying Kick was not tested.

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Varesa.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1YoeMaH7WsfKJJLBGiKhaV4-oz18qj3g--CawoXePGWk/edit" />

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

<Card item={require('../../evidence/characters/electro/varesa.md')} />
