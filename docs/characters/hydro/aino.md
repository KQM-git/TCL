---
description: A genius mechanic and inventor from Nod-Krai who loves interesting machines and sweet treats.
---

import char from '@site/src/data/characters/Aino.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Aino

<!-- replace every instance of "Aino" with the character's full in-game name (underscores for spaces in links), for the evidence vault card on the bottom keep both the characterelement and Aino lowercase (hyphens for spaces here, not underscores). also to delete everything commented out like this when done with the page -->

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

<Image img={require('/img/characters/gacha/Aino.png')} alt="Aino's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Aino Mains Discord]()
* [Full Aino Written Guide]()
* [Aino Quick Guide]()
* [# Minute Video Guide to Aino]()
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
frames are from https://github.com/KQM-git/kqmsim, then https://docs.google.com/spreadsheets/d/1vxUU9xUugiqNoZAF3YQe2gg7tqscHfAsPkHl2M3OuRA/edit for what it does not have, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Bish-Bash-Bosh_Repair
-->

| String | Talent 9% | Frames | MV/s      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 122.17%   | 32     | 229.07%/s | 88.92        | 3            |
| 2-Hit  | 121.61%   | 43     | 169.69%/s | 88.51        | 3            |
| 3-Hit  | 90.42% ×2 | 62     | 175.01%/s | 48.30 ×2     | 3 + 4        |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String       | Talent 9% | Stamina Cost | Poise Damage | Impulse Type |
| :----------- | :-------- | :----------- | :----------- | :----------- |
| Spinning DMG | 114.87%   | 40/s         | 60           | 2            |
| Final DMG    | 207.77%   | -            | 120          | 5            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Plunging Attack' />

| Damage Type     | Talent 9% | Poise Damage | Impulse Type |
| :-------------- | :-------- | :----------- | :----------- |
| Plunge DMG      | 137.03%   | 35           | 2            |
| Low Plunge DMG  | 274.01%   | 150          | 4            |
| High Plunge DMG | 342.25%   | 200          | 7            |

</div>

**Notes**

* MV/s are calculated using the shortest possible frames without any animation cancels, for different cancels see [below](#frames).

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute      | Stage 1          | Stage 2          |
| :------------- | :--------------- | :--------------- |
| DMG \(T9%\)    | 111.52%          | 320.96%          |
| Particles      | 3 \(-\)          | 3 \(-\)          |
| GU             | 1U               | 1U               |
| ICD            | Standard, shared | Standard, shared |
| Damage Element | Hydro            | Hydro            |
| Damage Type    | Skill            | Skill            |
| CD             | 10s              | 10s              |
| Poise Damage   | 30               | 60               |
| Impulse Type   | 2                | Air, 100, 600    |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Water Ball | Water Ball \(Moonsign: Ascendant Gleam\) |
| :------------- | :--------- | :--------------------------------------- |
| DMG \(T9%\)    | 34.19%     | 34.19%                                   |
| GU             | 1U         | 1U                                       |
| ICD            | Standard   | 1.8s                                     |
| Damage Element | Hydro      | Hydro                                    |
| Damage Type    | Burst      | Burst                                    |
| Interval       | 1.5s       | 0.7s                                     |
| Energy Cost    | 50         | 50                                       |
| Duration       | 14s        | 14s                                      |
| Cooldown       | 13.5s      | 13.5s                                    |
| Poise Damage   | 25         | 25                                       |
| Impulse Type   | 2          | 2                                        |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Aino.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1vxUU9xUugiqNoZAF3YQe2gg7tqscHfAsPkHl2M3OuRA/edit" />

## Ascension Passives

import Passive from '@site/src/components/char/Passive'

<Tabs queryString="passive">
<TabItem value='passive' label='Passive'>
<Passive char={char} passive={3} />
</TabItem>

<TabItem value='moonsign' label='Moonsign Benediction'>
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

<Card item={require('../../evidence/characters/hydro/aino.md')} />
