---
description: The great shaman from the Masters of the Night-Wind, the universally-revered Granny Itztli.
---

import char from '@site/src/data/characters/Citlali.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Citlali

<!-- Remove this warning when adding the basic mechs ticket -->
:::caution
This character has not yet had their findings added to the TCL. Most information will be unavailable.
:::

import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Citlali.png')} alt="Citlali's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Citlali Mains Discord]()
* [Full Citlali Written Guide]()
* [Citlali Quick Guide]()
* [# Minute Video Guide to Citlali]()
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
frames are from https://docs.google.com/spreadsheets/d/1TmPZ9MxDZ9DJSr3MLkmO-ypbWmw-FlqSSpwlr_H6GPA/edit and https://github.com/KQM-git/kqmsim, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Shadow-Stealing_Spirit_Vessel
the wiki lists impulse type 4 for High Plunge DMG instead of 3
-->

| String | Talent 9% | Frames | MV/s      | GU  | ICD      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :-- | :------- | :----------- | :----------- |
| 1-Hit  | 73.79%    | 34     | 130.22%/s | 1U  | Standard | 8.2          | 2            |
| 2-Hit  | 65.98%    | 37     | 106.99%/s | 1U  | Standard | 7.3          | 2            |
| 3-Hit  | 91.41%    | 49     | 111.93%/s | 1U  | Standard | 10.1         | 2            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9% | Frames | MV/s      | Stamina Cost | GU  | ICD  | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :-- | :--- | :----------- | :----------- |
| CA     | 168.64%   | 49     | 206.50%/s | 50           | 1U  | None | 80           | 3            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Plunging Attack' />

| Damage Type     | Talent 9% | Poise Damage | Impulse Type |
| :-------------- | :-------- | :----------- | :----------- |
| Plunge DMG      | 104.41%   | 5            | 2            |
| Low Plunge DMG  | 208.77%   | 50           | 3            |
| High Plunge DMG | 260.76%   | 100          | 3            |

</div>

**Notes**

* MV/s are calculated using the shortest possible frames without any animation cancels, for different cancels see [below](#frames).

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute                 | Obsidian Tzitzimitl                    | Frostfall Storm             |
| :------------------------ | :------------------------------------- | :-------------------------- |
| DMG \(T9%\)               | 124.03%                                | 28.94%                      |
| Shield Absorption \(T9%\) | 979.2% EM + 2820 \(250% against Cryo\) | -                           |
| Particles                 | 5 \(-\)                                | -                           |
| GU                        | 1U                                     | 1U                          |
| ICD                       | None                                   | 1.5s                        |
| Damage Element            | Cryo                                   | Cryo                        |
| Damage Type               | Skill \(Nightsoul-aligned\)            | Skill \(Nightsoul-aligned\) |
| Interval                  | -                                      | 1s                          |
| Duration                  | Shield: 20s <br/> Itzpapa: 20s         | -                           |
| CD                        | 16s                                    | -                           |
| Poise Damage              | 75                                     | 35                          |
| Impulse Type              | 3                                      | 1                           |

| Attribute                   | Nightsoul's Blessing                                  |
| :-------------------------- | :---------------------------------------------------- |
| Nightsoul Points            | 100, gains 24 per Skill use                           |
| Nightsoul Point Consumption | 8/s in the Opal Fire state, which starts at 50 points |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute               | Ice Storm                   | Spiritvessel Skull          |
| :---------------------- | :-------------------------- | :-------------------------- |
| DMG \(T9%\)             | 913.92%                     | 228.48%                     |
| GU                      | 2U                          | 1U                          |
| ICD                     | None                        | Standard                    |
| Damage Element          | Cryo                        | Cryo                        |
| Damage Type             | Burst \(Nightsoul-aligned\) | Burst \(Nightsoul-aligned\) |
| Nightsoul Points Gained | 24                          | 3                           |
| Energy Cost             | 60                          | -                           |
| Cooldown                | 15s                         | -                           |
| Poise Damage            | 200                         | 50                          |
| Impulse Type            | 3                           | 2                           |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Citlali.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1TmPZ9MxDZ9DJSr3MLkmO-ypbWmw-FlqSSpwlr_H6GPA/edit" />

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

<Card item={require('../../evidence/characters/cryo/citlali.md')} />
