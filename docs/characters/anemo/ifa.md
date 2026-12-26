---
description: A vet from the Flower-Feather Clan who cherishes the life he leads alongside all manner of living things — people, animals, you name it.
---


import char from '@site/src/data/characters/Ifa.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Ifa

<!-- Remove this warning when adding the basic mechs ticket -->
:::caution
This character has not yet had their findings added to the TCL. Most information will be unavailable.
:::

import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Ifa.png')} alt="Ifa's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Ifa Mains Discord]()
* [Full Ifa Written Guide]()
* [Ifa Quick Guide]()
* [# Minute Video Guide to Ifa]()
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
frames are from https://docs.google.com/spreadsheets/d/1QeJgGKy5CKKUbmP93USDLnjYQQSVOZjPDGRHFajU9sQ/edit and https://github.com/KQM-git/kqmsim, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Rite_of_Dispelling_Winds
-->

| String | Talent 9% | Frames | MV/s      | GU  | ICD      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :-- | :------- | :----------- | :----------- |
| 1-Hit  | 91.13%    | 15     | 364.52%/s | 1U  | Standard | 10.1         | 2            |
| 2-Hit  | 80.69%    | 20     | 242.07%/s | 1U  | Standard | 8.9          | 2            |
| 3-Hit  | 127.09%   | 89     | 85.68%/s  | 1U  | Standard | 14           | 2            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9% | Frames | MV/s      | Stamina Cost | GU  | ICD  | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :-- | :--- | :----------- | :----------- |
| CA     | 249.97%   | 64     | 234.35%/s | 50           | 1U  | None | 80           | 5            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Plunging Attack' />

| Damage Type     | Talent 9% | Poise Damage | Impulse Type |
| :-------------- | :-------- | :----------- | :----------- |
| Plunge DMG      | 104.41%   | 5            | 2            |
| Low Plunge DMG  | 208.77%   | 50           | 3            |
| High Plunge DMG | 260.76%   | 100          | 4            |

</div>

**Notes**

* MV/s are calculated using the shortest possible frames without any animation cancels, for different cancels see [below](#frames).

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute       | Tonicshot                                  |
| :-------------- | :----------------------------------------- |
| DMG \(T9%\)     | 226.71%                                    |
| Healing \(T9%\) | 34.27% EM + 97.91 per hit                  |
| Particles       | 4~5 \(7:3\), once per Nightsoul's Blessing |
| GU              | 1U                                         |
| ICD             | 12s/2 Hits                                 |
| Damage Element  | Anemo                                      |
| Damage Type     | Normal \(Nightsoul-aligned\)               |
| Poise Damage    | 40                                         |
| Impulse Type    | 2                                          |

| Attribute                   | Nightsoul's Blessing                                                                                                                            |
| :-------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------- |
| Nightsoul Points            | 80                                                                                                                                              |
| Nightsoul Point Consumption | 8/s, +13.3 per dash, 19.2/s while holding sprint, 21/s while ascending vertically, 35/s \(full\) or 15.75/s \(half\) while ascending diagonally |
| CD                          | 7.5s, starts when Nightsoul's Blessing ends                                                                                                     |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Skill DMG                   | Sedation Mark           |
| :------------- | :-------------------------- | :---------------------- |
| DMG \(T9%\)    | 864.42%                     | 185.23%                 |
| GU             | 1U                          | 1U                      |
| ICD            | None                        | 2s                      |
| Damage Element | Anemo                       | Pyro/Hydro/Cryo/Electro |
| Damage Type    | Burst \(Nightsoul-aligned\) | Burst                   |
| Energy Cost    | 60                          | -                       |
| Cooldown       | 15s                         | -                       |
| Poise Damage   | 120                         | 120                     |
| Impulse Type   | 3                           | 2                       |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Ifa.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1QeJgGKy5CKKUbmP93USDLnjYQQSVOZjPDGRHFajU9sQ/edit" />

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

<Card item={require('../../evidence/characters/anemo/ifa.md')} />
