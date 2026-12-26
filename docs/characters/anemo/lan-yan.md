---
description: A rattan weaver from Chenyu Vale. Clear-minded and well-tempered, she is as lively as a mountain spring.
---

import char from '@site/src/data/characters/Lan_Yan.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Lan Yan

<!-- Remove this warning when adding the basic mechs ticket -->
:::caution
This character has not yet had their findings added to the TCL. Most information will be unavailable.
:::

import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Lan_Yan.png')} alt="Lan Yan's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Lan Yan Mains Discord]()
* [Full Lan Yan Written Guide]()
* [Lan Yan Quick Guide]()
* [# Minute Video Guide to Lan Yan]()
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
frames are from https://docs.google.com/spreadsheets/d/1JsbMbqBgV9vva05OGsY9-Wem_Y6_sbyKZZDd1IFpAIU/edit and https://github.com/KQM-git/kqmsim, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Black_Pheasant_Strides_on_Water
-->

| String | Talent 9%       | Frames | MV/s      | GU  | ICD      | Poise Damage | Impulse Type |
| :----- | :-------------- | :----- | :-------- | :-- | :------- | :----------- | :----------- |
| 1-Hit  | 70.45%          | 20     | 211.35%/s | 1U  | Standard | 46.66        | 3            |
| 2-Hit  | 34.70% + 42.41% | 46     | 100.58%/s | 1U  | Standard | 25.54 ×2     | 3            |
| 3-Hit  | 45.76% ×2       | 53     | 103.61%/s | 1U  | Standard | 30.27 ×2     | 3            |
| 4-Hit  | 109.75%         | 63     | 104.52%/s | 1U  | Standard | 72.59        | 5            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9% | Frames | MV/s      | Stamina Cost | GU  | ICD      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :-- | :------- | :----------- | :----------- |
| CA     | 64.33% ×3 | 41     | 282.42%/s | 50           | 1U  | Standard | 40 ×3        | 3 + 3 + 4    |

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

| Attribute                 | Feathermoon Rings                         |
| :------------------------ | :---------------------------------------- |
| DMG \(T9%\)               | 163.64% ×3                                |
| Shield Absorption \(T9%\) | 470.02% ATK + 2350 \(250% against Anemo\) |
| Particles                 | 3 \(-\)                                   |
| GU                        | 1U                                        |
| ICD                       | Standard                                  |
| Damage Element            | Anemo                                     |
| Damage Type               | Skill                                     |
| Duration                  | Shield: 12.5s                             |
| CD                        | 16s                                       |
| Poise Damage              | 50                                        |
| Impulse Type              | 3                                         |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Burst                               |
| :------------- | :---------------------------------- |
| DMG \(T9%\)    | 409.81% ×3                          |
| GU             | 2U                                  |
| ICD            | Standard                            |
| Damage Element | Anemo                               |
| Damage Type    | Burst                               |
| Energy Cost    | 60                                  |
| Cooldown       | 15s                                 |
| Poise Damage   | 70                                  |
| Impulse Type   | 1st hit: 7 <br/> 2nd and 3rd hit: 0 |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Lan_Yan.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1JsbMbqBgV9vva05OGsY9-Wem_Y6_sbyKZZDd1IFpAIU/edit" />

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

<Card item={require('../../evidence/characters/anemo/lan-yan.md')} />
