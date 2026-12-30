---
description: Member of the investigation squad, the Nightmare Orioles. The youngest squad leader among the Lightkeepers.
---

import char from '@site/src/data/characters/Illuga.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Illuga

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

<Image img={require('/img/characters/gacha/Illuga.png')} alt="Illuga's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Illuga Mains Discord]()
* [Full Illuga Written Guide]()
* [Illuga Quick Guide]()
* [# Minute Video Guide to Illuga]()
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
frames are from https://github.com/KQM-git/kqmsim, then https://docs.google.com/spreadsheets/d/1OmeqZLmcbfahfX2Q2BL-V722uSVJ2SNpLlMBIsKvzBQ/edit for what it does not have, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Oathkeeper's_Spear
-->

| String | Talent 9% | Frames | MV/s      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 87.02%    | 14     | 372.94%/s | 44.10        | 3            |
| 2-Hit  | 89.15%    | 21     | 254.71%/s | 45.10        | 3            |
| 3-Hit  | 57.75% ×2 | 45     | 154.00%/s | 29.25 ×2     | 3            |
| 4-Hit  | 140.14%   | 66     | 127.40%/s | 71.00        | 4            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9% | Frames | MV/s      | Stamina Cost | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- | :----------- |
| CA     | 203.98%   | 63     | 194.27%/s | 25           | 120          | 5            |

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

| Attribute      | Tap                      | Hold                      |
| :------------- | :----------------------- | :------------------------ |
| DMG \(T9%\)    | 820.35% EM + 410.18% DEF | 1025.44% EM + 512.72% DEF |
| Particles      | 4~5 \(1:1\)              | 4~5 \(1:1\)               |
| GU             | 1U                       | 1U                        |
| ICD            | None                     | None                      |
| Damage Element | Geo                      | Geo                       |
| Damage Type    | Skill                    | Skill                     |
| CD             | 15s                      | 15s                       |
| Poise Damage   | 75                       | 100                       |
| Impulse Type   | 3                        | 3                         |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute                           | Burst                     |
| :---------------------------------- | :------------------------ |
| DMG \(T9%\)                         | 1406.24% EM + 703.12% DEF |
| Geo DMG Bonus \(T9%\)               | 57.12% EM                 |
| Lunar-Crystallize DMG Bonus \(T9%\) | 384.06% EM                |
| Nightingale's Song Stacks           | 21, +5 per Geo Construct  |
| GU                                  | 1U                        |
| ICD                                 | None                      |
| Damage Element                      | Geo                       |
| Damage Type                         | Burst                     |
| Energy Cost                         | 60                        |
| Duration                            | 20s                       |
| Cooldown                            | 15s                       |
| Poise Damage                        | 150                       |
| Impulse Type                        | 4                         |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Illuga.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1OmeqZLmcbfahfX2Q2BL-V722uSVJ2SNpLlMBIsKvzBQ/edit" />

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

<Card item={require('../../evidence/characters/geo/illuga.md')} />
