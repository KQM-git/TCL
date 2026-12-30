---
description: A Lightkeeper of Nod-Krai, guardian of a lighthouse and graveyard on a northern isle. An enigmatic gentleman, cultured and courtly.
---

import char from '@site/src/data/characters/Flins.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Flins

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

<Image img={require('/img/characters/gacha/Flins.png')} alt="Flins's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Flins Mains Discord]()
* [Full Flins Written Guide]()
* [Flins Quick Guide]()
* [# Minute Video Guide to Flins]()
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
frames are from https://github.com/KQM-git/kqmsim, then https://docs.google.com/spreadsheets/d/1OME_OLISjpiGhp2e2O-YpkGDyQT7amWxXA8V0LqOAY4/edit for what it does not have, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Pocztowy_Demonspear
Final Phase and Thunderous Symphony impulse type is Air, 0, 600 in the datamine, 7 and 4 on the wiki
N5 to N1 is 68f and N5 to walk is 58f in KQMsim, the frame sheet has 58f and 68f
KQMsim lists N4 to N5 as both 39f and 40f and has no CA, by the frame sheet 39f is N5 and 40f is CA
-->

| String | Talent 9% | Frames | MV/s      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 82.17%    | 14     | 352.16%/s | 46.00        | 3            |
| 2-Hit  | 82.95%    | 16     | 311.06%/s | 45.00        | 3            |
| 3-Hit  | 102.74%   | 23     | 268.02%/s | 55.60        | 3            |
| 4-Hit  | 58.86% ×2 | 39     | 181.11%/s | 33.30 ×2     | 2            |
| 5-Hit  | 141.09%   | 68     | 124.49%/s | 76.60        | 6            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9% | Frames | MV/s      | Stamina Cost | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- | :----------- |
| CA     | 189.28%   | 60     | 189.28%/s | 25           | 120          | 6            |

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

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute      | Arcane Light                                            | Northland Spearstorm |
| :------------- | :------------------------------------------------------ | :------------------- |
| DMG \(T9%\)    | -                                                       | 303.28%              |
| Particles      | 1 \(-\) per Manifest Flame Normal Attack hit \(2s ICD\) | -                    |
| GU             | 0U                                                      | 1U                   |
| ICD            | None                                                    | None                 |
| Damage Element | Electro                                                 | Electro              |
| Damage Type    | -                                                       | Skill                |
| Duration       | Manifest Flame: 10s                                     | -                    |
| CD             | 16s                                                     | 6s                   |
| Poise Damage   | 120                                                     | 75                   |
| Impulse Type   | 3                                                       | 3                    |

| Manifest Flame | Talent 9% | Frames | MV/s      | GU  | ICD      | Poise Damage | Impulse Type |
| :------------- | :-------- | :----- | :-------- | :-- | :------- | :----------- | :----------- |
| 1-Hit          | 99.02%    | 14     | 424.37%/s | 1U  | Standard | 46.00        | 3            |
| 2-Hit          | 99.96%    | 16     | 374.85%/s | 1U  | Standard | 45.00        | 3            |
| 3-Hit          | 123.80%   | 23     | 322.96%/s | 1U  | Standard | 55.60        | 3            |
| 4-Hit          | 70.93% ×2 | 39     | 218.25%/s | 1U  | Standard | 33.30 ×2     | 2            |
| 5-Hit          | 170.02%   | 68     | 150.02%/s | 1U  | Standard | 76.60        | 6            |
| CA             | 195.43%   | 60     | 195.43%/s | 1U  | None     | 120          | 6            |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Initial Skill DMG | Middle Phase                                                            | Final Phase   |
| :------------- | :---------------- | :---------------------------------------------------------------------- | :------------ |
| DMG \(T9%\)    | 441.73%           | 27.61% ×2 \(×4 at Moonsign: Ascendant Gleam with thunderclouds nearby\) | 198.78%       |
| GU             | 1U                | 0U                                                                      | 0U            |
| ICD            | None              | None                                                                    | None          |
| Damage Element | Electro           | Electro                                                                 | Electro       |
| Damage Type    | Burst             | Lunar-Charged                                                           | Lunar-Charged |
| Energy Cost    | 80                | -                                                                       | -             |
| Cooldown       | 20s               | -                                                                       | -             |
| Poise Damage   | 75                | 25                                                                      | 100           |
| Impulse Type   | 2                 | 2                                                                       | Air, 0, 600   |

| Attribute      | Thunderous Symphony | Thunderous Symphony Additional DMG                                 |
| :------------- | :------------------ | :----------------------------------------------------------------- |
| DMG \(T9%\)    | 121.48%             | 176.69% \(at Moonsign: Ascendant Gleam with thunderclouds nearby\) |
| GU             | 0U                  | 0U                                                                 |
| ICD            | None                | None                                                               |
| Damage Element | Electro             | Electro                                                            |
| Damage Type    | Lunar-Charged       | Lunar-Charged                                                      |
| Energy Cost    | 30                  | -                                                                  |
| Poise Damage   | 50                  | 50                                                                 |
| Impulse Type   | Air, 0, 600         | Air, 0, 600                                                        |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Flins.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1OME_OLISjpiGhp2e2O-YpkGDyQT7amWxXA8V0LqOAY4/edit" />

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

<Card item={require('../../evidence/characters/electro/flins.md')} />
