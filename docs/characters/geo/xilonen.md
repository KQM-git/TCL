---
description: A Name Engraver of the Nanatzcayan, she is especially skilled at finding a good balance between the heavy responsibilities of her job and living well.
---

import char from '@site/src/data/characters/Xilonen.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Xilonen

<!-- Remove this warning when adding the basic mechs ticket -->
:::caution
This character has not yet had their findings added to the TCL. Most information will be unavailable.
:::

import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Xilonen.png')} alt="Xilonen's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Xilonen Mains Discord]()
* [Full Xilonen Written Guide]()
* [Xilonen Quick Guide]()
* [# Minute Video Guide to Xilonen]()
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
frames are from https://docs.google.com/spreadsheets/d/18E4Aa-DlVSUdM_B8LQOsIDraX_ghxuNaM59zpAo1mLc/edit and https://github.com/KQM-git/kqmsim, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Ehecatl%27s_Roar
the wiki lists 52 poise damage for Blade Roller 2-Hit and impulse type 3 for both Follow-Up Beats
-->

| String | Talent 9% | Frames | MV/s      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 95.15%    | 20     | 285.45%/s | 62.5         | 3            |
| 2-Hit  | 50.29% ×2 | 46     | 131.19%/s | 31.9 ×2      | 3            |
| 3-Hit  | 134.02%   | 57     | 141.07%/s | 86.7         | 3            |

| Blade Roller | Talent 9%   | Frames | MV/s      | GU  | ICD      | Poise Damage | Impulse Type |
| :----------- | :---------- | :----- | :-------- | :-- | :------- | :----------- | :----------- |
| 1-Hit        | 102.92% DEF | 20     | 308.76%/s | 1U  | Standard | 52.8         | 2            |
| 2-Hit        | 101.13% DEF | 28     | 216.71%/s | 1U  | Standard | 51.9         | 2            |
| 3-Hit        | 120.92% DEF | 30     | 241.84%/s | 1U  | Standard | 62.1         | 2            |
| 4-Hit        | 158.05% DEF | 68     | 139.46%/s | 1U  | Standard | 81.1         | 5            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9% | Frames | MV/s      | Stamina Cost | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- | :----------- |
| CA     | 167.80%   | 41     | 245.56%/s | 20           | 120          | 3            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Plunging Attack' />

| Damage Type     | Talent 9%   | Poise Damage | Impulse Type |
| :-------------- | :---------- | :----------- | :----------- |
| Plunge DMG      | 117.46% DEF | 25           | 2            |
| Low Plunge DMG  | 234.86% DEF | 100          | 4            |
| High Plunge DMG | 293.36% DEF | 150          | 7            |

</div>

**Notes**

* MV/s are calculated using the shortest possible frames without any animation cancels, for different cancels see [below](#frames).

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute              | Rush                        |
| :--------------------- | :-------------------------- |
| DMG \(T9%\)            | 304.64% DEF                 |
| Elemental RES Decrease | 33%                         |
| Particles              | 4 \(-\)                     |
| GU                     | 1U                          |
| ICD                    | Standard                    |
| Damage Element         | Geo                         |
| Damage Type            | Skill \(Nightsoul-aligned\) |
| Source Sample Duration | 15s                         |
| Poise Damage           | 100                         |
| Impulse Type           | 3                           |

| Attribute                   | Nightsoul's Blessing                                                                                         |
| :-------------------------- | :----------------------------------------------------------------------------------------------------------- |
| Nightsoul Points            | 90, starts with 45                                                                                           |
| Nightsoul Point Consumption | 5/s, +5 per dash, +17.5/s while sprinting, +20 per sprint jump, +7.5/s while climbing, +10 per climbing jump |
| Duration                    | 9s                                                                                                           |
| CD                          | 7s, starts when Nightsoul's Blessing ends                                                                    |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

**Notes**

* Using Nightsoul transmission on Xilonen and entering dialogue puts her Elemental Skill cooldown when it shouldn't.  

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute             | Skill DMG                   | Follow-Up Beat                        | Ebullient Rhythm                    |
| :-------------------- | :-------------------------- | :------------------------------------ | :---------------------------------- |
| Condition             | -                           | Fewer than 2 converted Source Samples | At least 2 converted Source Samples |
| DMG / Healing \(T9%\) | 478.18% DEF                 | 478.18% DEF ×2                        | 176.8% DEF + 1018 per tick          |
| GU                    | 1U                          | 1U                                    | -                                   |
| ICD                   | Standard                    | Standard, shared with Skill DMG       | -                                   |
| Damage Element        | Geo                         | Geo                                   | -                                   |
| Damage Type           | Burst \(Nightsoul-aligned\) | Burst \(Nightsoul-aligned\)           | -                                   |
| Interval              | -                           | -                                     | 1.5s                                |
| Energy Cost           | 60                          | -                                     | -                                   |
| Duration              | -                           | -                                     | 12s                                 |
| Cooldown              | 15s                         | -                                     | -                                   |
| Poise Damage          | 75                          | 75 ×2                                 | -                                   |
| Impulse Type          | 3                           | 3, 4                                  | -                                   |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Xilonen.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/18E4Aa-DlVSUdM_B8LQOsIDraX_ghxuNaM59zpAo1mLc/edit" />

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

* Plunge collisions proc Xilonen's A1 passive, enabling her to get her RES Shred from just one Plunge if the collision is spaced out enough.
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

<Card item={require('../../evidence/characters/geo/xilonen.md')} />
