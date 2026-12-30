---
description: A traveler from another world who had their only kin taken away, forcing them to embark on a journey to find The Seven.
---

import char from '@site/src/data/characters/Aether_(Cryo).json'
import lumine from '@site/src/data/characters/Lumine_(Cryo).json'
import { getSkillName } from '@site/src/utils/skill'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Traveler (Cryo)

<!-- ![](/img/traveler/Cryo-traveler.png) -->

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
frames are from https://github.com/KQM-git/kqmsim, then https://docs.google.com/spreadsheets/d/1AiGd5rDlKE22InFTKiRyqAKXMDg4qfvginvzWf_BwnA/edit for what it does not have
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Ice_Fog_Piercer
-->

| Attribute      | Skill DMG | Ice Crystal                                                                        |
| :------------- | :-------- | :--------------------------------------------------------------------------------- |
| DMG \(T9%\)    | 155.86%   | 36.37%                                                                             |
| Particles      | 3 \(-\)   | -                                                                                  |
| GU             | 1U        | 1U                                                                                 |
| ICD            | Standard  | 2.5s                                                                               |
| Damage Element | Cryo      | Cryo                                                                               |
| Damage Type    | Skill     | Skill                                                                              |
| Interval       | -         | 2 hits every 2.9s <br/> Stellar-Conduct: 0.2s, triggered by the Traveler's attacks |
| Duration       | -         | 12s                                                                                |
| CD             | 15s       | -                                                                                  |
| Poise Damage   | 25        | 15                                                                                 |
| Impulse Type   | 4         | 0                                                                                  |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute                             | Ice Javelin                   | Ice Javelin \(Stellar-Conduct\) | Ice Javelin \(Stellar Swirl\) |
| :------------------------------------ | :---------------------------- | :------------------------------ | :---------------------------- |
| DMG \(T9%\)                           | 93.72% per hit                | 62.48% per hit                  | 93.72% per hit                |
| DMG Bonus per Frostglow Stack \(T9%\) | 4.69%                         | 3.12%                           | 4.69%                         |
| Hits                                  | 3 \(5 at 8 Frostglow stacks\) | 3 \(5 at 8 Frostglow stacks\)   | 3 \(5 at 8 Frostglow stacks\) |
| GU                                    | 1U                            | 0U                              | 0U                            |
| ICD                                   | Standard                      | None                            | None                          |
| Damage Element                        | Cryo                          | Cryo                            | Cryo                          |
| Damage Type                           | Burst                         | Stellar-Conduct                 | Stellar Swirl                 |
| Energy Cost                           | 60                            | 60                              | 60                            |
| Cooldown                              | 15s                           | 15s                             | 15s                           |
| Poise Damage                          | 20                            | 20                              | 20                            |
| Impulse Type                          | 4                             | 4                               | 4                             |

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

### Cryo

import cryoFrames from '@site/src/data/frames/Traveler_(Cryo).json'

<Frames data={cryoFrames} source="https://docs.google.com/spreadsheets/d/1AiGd5rDlKE22InFTKiRyqAKXMDg4qfvginvzWf_BwnA/edit" />

## Ascension Passives

import Passive from '@site/src/components/char/Passive'

<Tabs queryString="passive">
<TabItem value='a1' label='Ascension 1'>
<Passive char={char} passive={0} />
</TabItem>

<TabItem value="a4" label="Ascension 4">
<Passive char={char} passive={1} />
</TabItem>

<TabItem value="stellar" label="Stellar Jubilee">
<Passive char={char} passive={2} />
</TabItem>

<TabItem value="passive" label="Additional Talent">
<Passive char={char} passive={3} />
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

<Card item={require('../../evidence/characters/cryo/traveler-cryo.md')} />
