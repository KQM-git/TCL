---
description: The Temple of Silence's heir. Burdened with secrets, he comes from the sands.
---

import char from '@site/src/data/characters/Sethos.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Sethos

import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Sethos.png')} alt="Sethos's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources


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
frames are from https://docs.google.com/spreadsheets/d/1Fxk8KZtVJjY2P9BX5IIy4oNHIcPqCTi6zqrdAn335dY/edit and https://github.com/KQM-git/kqmsim, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Royal_Reed_Archery
the wiki lists 150 poise damage for Plunge DMG instead of 10
-->

| String | Talent 9%       | Frames | MV/s      | Poise Damage | Impulse Type |
| :----- | :-------------- | :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 96.66%          | 17     | 341.15%/s | 18.88        | 1            |
| 2-Hit  | 43.72% + 48.89% | 32     | 173.64%/s | 8.79 ×2      | 1            |
| 3-Hit  | 135.93%         | 60     | 135.93%/s | 25.81        | 1            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| Type                                  | Talent 9%                | Frames | MV/s                         | GU  | ICD  | Poise Damage        | Impulse Type      |
| :------------------------------------ | :----------------------- | :----- | :--------------------------- | :-- | :--- | :------------------ | :---------------- |
| Aimed Shot \(0 Energy\)               | 80.58%                   | 26     | 185.95%/s                    | -   | -    | 10 \(Headshot: 30\) | 2 \(Headshot: 5\) |
| Fully-Charged Aimed Shot              | 210.80%                  | 83     | 152.39%/s                    | 1U  | None | 20 \(Headshot: 60\) | 2 \(Headshot: 5\) |
| Fully-Charged Aimed Shot \(A1\)       | 210.80%                  | 24     | 527.00%/s                    | 1U  | None | 20 \(Headshot: 60\) | 2 \(Headshot: 5\) |
| Shadowpiercing Shot                   | 238.00% ATK + 228.75% EM | 379    | 37.68%/s ATK + 36.21%/s EM   | 2U  | None | 150                 | 2                 |
| Shadowpiercing Shot \(A1, 20 Energy\) | 238.00% ATK + 228.75% EM | 37     | 385.95%/s ATK + 370.95%/s EM | 2U  | None | 150                 | 2                 |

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
* Sethos cannot ARCC with elemental Aimed Shots, even with the maximum charge time reduction from A1.
* Shadowpiercing Shots pierce through enemy weak points (such as Ruin Guard cores) without hitting them.
* Shadowpiercing Shots can pierce through water.

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute          | Skill                                   |
| :----------------- | :-------------------------------------- |
| DMG \(T9%\)        | 196.52%                                 |
| Particles          | 2 \(-\)                                 |
| Energy Regenerated | 12, if an Electro reaction is triggered |
| GU                 | 1U                                      |
| ICD                | None                                    |
| Damage Element     | Electro                                 |
| Damage Type        | Skill                                   |
| CD                 | 8s                                      |
| Poise Damage       | 50                                      |
| Impulse Type       | 4                                       |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

**Notes**

* Reactions triggered on objects do not restore Energy.

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Dusk Bolt                      |
| :------------- | :----------------------------- |
| DMG \(T9%\)    | Normal Attack DMG + 333.47% EM |
| GU             | 1U                             |
| ICD            | Standard                       |
| Snapshot       | Dynamic                        |
| Damage Element | Electro                        |
| Damage Type    | Charged                        |
| Energy Cost    | 60                             |
| Duration       | 8s                             |
| Cooldown       | 15s                            |
| Poise Damage   | Same as Normal Attacks         |
| Impulse Type   | 2                              |

</div>

**Notes**

* The EM bonus of Dusk Bolts does not snapshot.

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Sethos.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1Fxk8KZtVJjY2P9BX5IIy4oNHIcPqCTi6zqrdAn335dY/edit" />

## Ascension Passives

import Passive from '@site/src/components/char/Passive'

<Tabs queryString="passive">
<TabItem value='passive' label='Passive'>
<Passive char={char} passive={2} />
</TabItem>

<TabItem value='a1' label='Ascension 1'>
<Passive char={char} passive={0} />

**Notes**

* The charge time reduction is calculated when entering aim mode. Energy gained while already aiming does not reduce it.
* At least 4 Energy is needed for a fast Charge Level 1 shot.
* With a buffered dash and high enough ping, Sethos can use his Burst after a Shadowpiercing Shot without losing Energy to this passive.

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

<Card item={require('../../evidence/characters/electro/sethos.md')} />
