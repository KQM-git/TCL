---
description: The Moon Maiden born in Nod-Krai, and also the welkin moon returning home.
---

import char from '@site/src/data/characters/Columbina.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Columbina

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

<Image img={require('/img/characters/gacha/Columbina.png')} alt="Columbina's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Columbina Mains Discord]()
* [Full Columbina Written Guide]()
* [Columbina Quick Guide]()
* [# Minute Video Guide to Columbina]()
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
frames are from https://github.com/KQM-git/kqmsim, then https://docs.google.com/spreadsheets/d/1dS2l7jwSQYMs6U9D8fBrq-foG2k3s1QV0fIC16uYJU4/edit for what it does not have, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Moondew_Cascade
-->

| String | Talent 9% | Frames | MV/s      | GU  | ICD      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :-- | :------- | :----------- | :----------- |
| 1-Hit  | 79.55%    | 26     | 183.58%/s | 1U  | Standard | 8.80         | 2            |
| 2-Hit  | 62.26%    | 20     | 186.78%/s | 1U  | Standard | 6.90         | 2            |
| 3-Hit  | 99.42%    | 74     | 80.61%/s  | 1U  | Standard | 11.00        | 3            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String          | Talent 9%       | Frames | MV/s           | Stamina Cost        | GU  | ICD  | Damage Type | Poise Damage | Impulse Type |
| :-------------- | :-------------- | :----- | :------------- | :------------------ | :-- | :--- | :---------- | :----------- | :----------- |
| CA              | 197.34%         | 94     | 125.96%/s      | 50                  | 1U  | None | Charged     | 100          | 3            |
| Moondew Cleanse | 2.57% Max HP ×3 | 82     | 5.64%/s Max HP | 0 \(1 Verdant Dew\) | 0U  | None | Lunar-Bloom | 20           | 3            |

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

| Attribute      | Skill DMG     | Gravity Ripple                 |
| :------------- | :------------ | :----------------------------- |
| DMG \(T9%\)    | 28.42% Max HP | 15.91% Max HP                  |
| Particles      | -             | 1~2 \(2:1\) per hit \(3s ICD\) |
| GU             | 1U            | 1U                             |
| ICD            | None          | None                           |
| Damage Element | Hydro         | Hydro                          |
| Damage Type    | Skill         | Skill                          |
| Interval       | -             | 1.95s                          |
| Duration       | -             | 25s                            |
| CD             | 17s           | -                              |
| Poise Damage   | 50            | 30                             |
| Impulse Type   | 3             | 2                              |

| Attribute                        | Lunar-Charged                               | Lunar-Bloom                                 | Lunar-Crystallize                           |
| :------------------------------- | :------------------------------------------ | :------------------------------------------ | :------------------------------------------ |
| Gravity Interference DMG \(T9%\) | 8.00% Max HP                                | 2.39% Max HP ×5                             | 15.00% Max HP                               |
| Trigger                          | Every 60 Gravity, up to 20 Gravity every 2s | Every 60 Gravity, up to 20 Gravity every 2s | Every 60 Gravity, up to 20 Gravity every 2s |
| GU                               | 0U                                          | 0U                                          | 0U                                          |
| ICD                              | None                                        | None                                        | None                                        |
| Damage Element                   | Electro                                     | Dendro                                      | Geo                                         |
| Damage Type                      | Lunar-Charged                               | Lunar-Bloom                                 | Lunar-Crystallize                           |
| Poise Damage                     | 50                                          | 10                                          | 50                                          |
| Impulse Type                     | 3                                           | 2                                           | 3                                           |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute                        | Burst         |
| :------------------------------- | :------------ |
| DMG \(T9%\)                      | 54.81% Max HP |
| Lunar Reaction DMG Bonus \(T9%\) | 37%           |
| GU                               | 2U            |
| ICD                              | None          |
| Damage Element                   | Hydro         |
| Damage Type                      | Burst         |
| Energy Cost                      | 60            |
| Duration                         | 20s           |
| Cooldown                         | 15s           |
| Poise Damage                     | 100           |
| Impulse Type                     | 4             |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Columbina.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1dS2l7jwSQYMs6U9D8fBrq-foG2k3s1QV0fIC16uYJU4/edit" />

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

<Card item={require('../../evidence/characters/hydro/columbina.md')} />
