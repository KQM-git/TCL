---
description: A young man from the Masters of the Night-Wind who instead lives in the wild alongside all manner of life.
---

import char from '@site/src/data/characters/Ororon.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Ororon

import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Ororon.png')} alt="Ororon's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Ororon Mains Discord]()
* [Full Ororon Written Guide]()
* [Ororon Quick Guide]()
* [# Minute Video Guide to Ororon]()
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
frames are from https://docs.google.com/spreadsheets/d/1TUoz-kPRTnH2ShCxijokC46CBMjtYj5qRztgsd_QZR0/edit and https://github.com/KQM-git/kqmsim, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Spiritvessel_Snapshot
-->

| String | Talent 9% | Frames | MV/s      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 93.04%    | 24     | 232.60%/s | 17.6         | 1            |
| 2-Hit  | 81.52%    | 27     | 181.16%/s | 15.48        | 1            |
| 3-Hit  | 128.28%   | 70     | 109.95%/s | 24.35        | 1            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

<!-- Aimed Shot frames are left out: the sheet does not have them, needs in-game testing -->

| Type                     | Talent 9% | Frames | MV/s      | GU  | ICD  | Poise Damage        | Impulse Type      |
| :----------------------- | :-------- | :----- | :-------- | :-- | :--- | :------------------ | :---------------- |
| Aimed Shot               | 80.58%    | -      | -         | -   | -    | 10 \(Headshot: 30\) | 2 \(Headshot: 5\) |
| Fully-Charged Aimed Shot | 210.80%   | 85     | 148.80%/s | 1U  | None | 20 \(Headshot: 60\) | 2 \(Headshot: 5\) |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Plunging Attack' />

| Damage Type     | Talent 9% | Poise Damage | Impulse Type |
| :-------------- | :-------- | :----------- | :----------- |
| Plunge DMG      | 104.41%   | 10           | 2            |
| Low Plunge DMG  | 208.77%   | 50           | 2            |
| High Plunge DMG | 260.76%   | 100          | 3            |

</div>

**Notes**

* MV/s are calculated using the shortest possible frames without any animation cancels, for different cancels see [below](#frames).
* The Charged Attack can interact with Iktomisaur buff items and several Phlogiston-related objects to increase Ororon's jump height.

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute      | Spirit Orb                  |
| :------------- | :-------------------------- |
| DMG \(T9%\)    | 335.92%                     |
| Particles      | 3 \(-\), once per Skill use |
| GU             | 1U                          |
| ICD            | Standard                    |
| Snapshot       | Snapshot                    |
| Damage Element | Electro                     |
| Damage Type    | Skill \(Nightsoul-aligned\) |
| CD             | 15s                         |
| Poise Damage   | 30                          |
| Impulse Type   | 2                           |

</div>

**Notes**

* The Skill has a very long range and homes in on enemies.

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Ritual                      | Soundwave Collision         |
| :------------- | :-------------------------- | :-------------------------- |
| DMG \(T9%\)    | 296.45%                     | 56.44%                      |
| GU             | 1U                          | 1U                          |
| ICD            | None                        | 3s                          |
| Snapshot       | -                           | Dynamic                     |
| Damage Element | Electro                     | Electro                     |
| Damage Type    | Burst \(Nightsoul-aligned\) | Burst \(Nightsoul-aligned\) |
| Energy Cost    | 60                          | -                           |
| Duration       | -                           | 9s                          |
| Cooldown       | 15s                         | -                           |
| Poise Damage   | 100                         | 10                          |
| Impulse Type   | 2                           | 2                           |

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Ororon.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1TUoz-kPRTnH2ShCxijokC46CBMjtYj5qRztgsd_QZR0/edit" />

## Ascension Passives

import Passive from '@site/src/components/char/Passive'

<Tabs queryString="passive">
<TabItem value='passive' label="Passive">
<Passive char={char} passive={3} />
</TabItem>

<TabItem value='nightsoul' label="Night Realm's Gift">
<Passive char={char} passive={2} />

**Notes**

* The hold jump makes Ororon enter his Nightsoul's Blessing state.
* Outside of Natlan, the hold jump only needs more than 0 Stamina, not the full 75.
* Stamina does not regenerate after a hold jump until Ororon lands or plunges.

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

<Card item={require('../../evidence/characters/electro/ororon.md')} />
