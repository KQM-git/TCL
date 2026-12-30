---
description: A traveler from another world who had their only kin taken away, forcing them to embark on a journey to find The Seven.
---

import char from '@site/src/data/characters/Aether_(Pyro).json'
import lumine from '@site/src/data/characters/Lumine_(Pyro).json'
import { getSkillName } from '@site/src/utils/skill'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Traveler (Pyro)

<!-- ![](/img/traveler/pyro-traveler.png) -->

<blockquote>{frontMatter.description}</blockquote>

<!-- ## Resources -->

## Base Stats

import CharStatsTable from '@site/src/components/char/CharStatsTable'

<CharStatsTable char={char} />

import TravelerStats from '../\_common/traveler_stats.md'

<TravelerStats />

## Attacks

import Skill from '@site/src/components/char/Skill'

<Tabs queryString="ability">
<TabItem value='na-aether' label='Aether Normal Attacks'>
<SkillIcon char={char} skill='na' />
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Normal Attack' />

import AetherNA from '../_common/aether_na.md'

<AetherNA />

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

import AetherCA from '../_common/aether_ca.md'

<AetherCA />

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Plunging Attack' />

| Type            | Talent 9% | Poise Damage | Impulse Type |
| :-------------- | :-------- | :----------- | :----------- |
| Plunge DMG      | 117.46%   | 25           | 2            |
| Low Plunge DMG  | 234.86%   | 100          | 4            |
| High Plunge DMG | 293.36%   | 150          | 7            |

</div>

**Notes**

* Aether is the male Traveler.
* MV/s are calculated using the shortest possible frames without any animation cancels, for different cancels see [below](#frames).

</TabItem>

<TabItem value='na' label='Lumine Normal Attacks'>
<SkillIcon char={lumine} skill='na' />
<div class='talent-columns'>
<Skill char={lumine} skill='na' sectionFilter='Normal Attack' />

import LumineNA from '../_common/lumine_na.md'

<LumineNA />

</div>
<div class='talent-columns'>
<Skill char={lumine} skill='na' sectionFilter='Charged Attack' />

import LumineCA from '../_common/lumine_ca.md'

<LumineCA />

</div>
<div class='talent-columns'>
<Skill char={lumine} skill='na' sectionFilter='Plunging Attack' />

| Type            | Talent 9% | Poise Damage | Impulse Type |
| :-------------- | :-------- | :----------- | :----------- |
| Plunge DMG      | 117.46%   | 25           | 2            |
| Low Plunge DMG  | 234.86%   | 100          | 4            |
| High Plunge DMG | 293.36%   | 150          | 7            |

</div>

**Notes**

* Lumine is the female Traveler.
* MV/s are calculated using the shortest possible frames without any animation cancels, for different cancels see [below](#frames).

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

<!--
frames are from https://docs.google.com/spreadsheets/d/1H-AkUNbvgXf4gkk6vUGZXieEVNV72mvmBnDAkFyEbhI/edit and https://github.com/KQM-git/kqmsim
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Flowfire_Blade
Nightsoul Point Consumption is 7/s in the datamine and KQMsim, 7.5/s on the wiki, needs in-game testing
-->

| Attribute      | Blazing Threshold \(Tap\)   | Hold DMG                    | Scorching Threshold \(Hold\) |
| :------------- | :-------------------------- | :-------------------------- | :--------------------------- |
| DMG \(T9%\)    | 47.74%                      | 167.96%                     | 138.45%                      |
| Particles      | 1 \(-\) \(2.9s ICD\)        | -                           | 1 \(-\) \(2.9s ICD\)         |
| GU             | 1U                          | 1U                          | 1U                           |
| ICD            | Standard                    | Standard                    | Standard                     |
| Snapshot       | Dynamic                     | -                           | ?                            |
| Damage Element | Pyro                        | Pyro                        | Pyro                         |
| Damage Type    | Skill \(Nightsoul-aligned\) | Skill \(Nightsoul-aligned\) | Skill \(Nightsoul-aligned\)  |
| Interval       | 1.1s                        | -                           | 3s                           |
| Duration       | 12s \(maximum\)             | -                           | 12s \(maximum\)              |
| CD             | 18s                         | 18s                         | -                            |
| Poise Damage   | 25                          | 60                          | 40                           |
| Impulse Type   | 2                           | 2                           | 2                            |

| Attribute                   | Nightsoul's Blessing       |
| :-------------------------- | :------------------------- |
| Nightsoul Points            | 42 per Skill use, up to 80 |
| Nightsoul Point Consumption | 7/s                        |

<!-- Scorching Threshold snapshot is left out: it is not confirmed yet -->

</div>

**Notes**

* Resetting the Skill \(such as with Sacrificial Sword\) does not reset its ICD.
* Traveler does not count as a Natlan character for triggering Nightsoul Bursts or reducing their cooldown.

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute               | Burst                       |
| :---------------------- | :-------------------------- |
| DMG \(T9%\)             | 726.24%                     |
| GU                      | 1U                          |
| ICD                     | None                        |
| Damage Element          | Pyro                        |
| Damage Type             | Burst \(Nightsoul-aligned\) |
| Nightsoul Points Gained | 7/s for 4s                  |
| Energy Cost             | 70                          |
| Cooldown                | 18s                         |
| Poise Damage            | 100                         |
| Impulse Type            | 3                           |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

import Frames from '@site/src/components/char/Frames'

### Common

import commonFrames from '@site/src/data/frames/Traveler_(Common).json'

<Frames data={commonFrames} />

### Pyro

import pyroFrames from '@site/src/data/frames/Traveler_(Pyro).json'

<Frames data={pyroFrames} source="https://docs.google.com/spreadsheets/d/1H-AkUNbvgXf4gkk6vUGZXieEVNV72mvmBnDAkFyEbhI/edit" />

## Ascension Passives

import Passive from '@site/src/components/char/Passive'

<Tabs queryString="passive">
<TabItem value='a1' label='Ascension 1'>
<Passive char={char} passive={0} />
</TabItem>

<TabItem value="a4" label="Ascension 4">
<Passive char={char} passive={1} />
</TabItem>

<TabItem value="passive" label="Additional Talent">
<Passive char={char} passive={2} />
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

<TabItem value="c6" label="C6">
<Constellation char={char} constellation={6} />
</TabItem>
</Tabs>

## Full Talent Values

import Talent from '@site/src/components/char/Talent'

<Tabs queryString="talent">
<TabItem value='na-lumine' label={'Lumine: ' + getSkillName(lumine, 'na')}>
<Talent char={lumine} skill='na' />
</TabItem>

<TabItem value='na-aether' label={'Aether: ' + getSkillName(char, 'na')}>
<Talent char={char} skill='na' />
</TabItem>

<TabItem value='e' label={getSkillName(char, 'e')}>
<Talent char={char} skill='e' />
</TabItem>

<TabItem value='q' label={getSkillName(char, 'q')}>
<Talent char={char} skill='q' />
</TabItem>
</Tabs>

## Evidence Vault

<Card item={require('../../evidence/characters/pyro/traveler-pyro.md')} />
