---
description: Naturalist and Advisor to the Nod-Krai Branch of the Adventurers' Guild.
---

import char from '@site/src/data/characters/Linnea.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Linnea

<!-- 
Checklist for other pages:
Gauges: docs/resources/compendiums/elemental-gauges.md
Particles: docs/resources/compendiums/elemental-skill-particles.md
Flat damage buffs: docs/combat-mechanics/damage/damage-formula.md
Snapshot/Dynamic: docs/combat-mechanics/snapshot-and-dynamic.md
Proc damage: docs/combat=mechanics/damage/damage-formula#proc-damage-sources
-->
import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Linnea.png')} alt="Linnea's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Linnea Mains Discord]()
* [Full Linnea Written Guide]()
* [Linnea Quick Guide]()
* [# Minute Video Guide to Linnea]()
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
frames and mv/s are left out: KQMsim does not have a published frame source yet
everything else is from https://github.com/KQM-git/kqmsim
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Capture_Protocol
Normal Attack poise damage and impulse type are not in any of these sources
-->

| String | Talent 9% | Poise Damage | Impulse Type |
| :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 108.39%   | ?            | ?            |
| 2-Hit  | 93.98%    | ?            | ?            |
| 3-Hit  | 149.97%   | ?            | ?            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| Type                     | Talent 9% | GU  | ICD  | Poise Damage        | Impulse Type      |
| :----------------------- | :-------- | :-- | :--- | :------------------ | :---------------- |
| Aimed Shot               | 80.58%    | -   | -    | 10 \(Headshot: 30\) | 2 \(Headshot: 5\) |
| Fully-Charged Aimed Shot | 210.80%   | 1U  | None | 20 \(Headshot: 60\) | 2 \(Headshot: 5\) |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Plunging Attack' />

| Damage Type     | Talent 9% | Poise Damage | Impulse Type |
| :-------------- | :-------- | :----------- | :----------- |
| Plunge DMG      | 104.41%   | 10           | 2            |
| Low Plunge DMG  | 208.77%   | 50           | 2            |
| High Plunge DMG | 260.76%   | 100          | 3            |

</div>

<!-- **Notes**

-->

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute      | Pound-Pound Pummeler | Heavy Overdrive Hammer | Million Ton Crush  |
| :------------- | :------------------- | :--------------------- | :----------------- |
| DMG \(T9%\)    | 163.20% DEF ×2       | 170.00% DEF            | 680.00% DEF        |
| Particles      | 3 \(-\) \(9s ICD\)   | 3 \(-\) \(9s ICD\)     | 3 \(-\) \(9s ICD\) |
| GU             | 1U                   | 0U                     | 0U                 |
| ICD            | Standard             | None                   | None               |
| Snapshot       | Dynamic              | Dynamic                | -                  |
| Damage Element | Geo                  | Geo                    | Geo                |
| Damage Type    | Skill                | Lunar-Crystallize      | Lunar-Crystallize  |
| Duration       | Lumi: 25s            | Lumi: 25s              | Lumi: 25s          |
| CD             | 18s                  | 18s                    | 18s                |
| Poise Damage   | 35                   | 70                     | 150                |
| Impulse Type   | 3                    | 3                      | Air, 125, 700      |

</div>

**Notes**

* Lumi's maximum distance for mining ores is shorter than the distance Linnea can mark them from.

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute       | Initial            | Continuous       |
| :-------------- | :----------------- | :--------------- |
| Healing \(T9%\) | 272.00% DEF + 1567 | 54.40% DEF + 313 |
| Snapshot        | -                  | Dynamic          |
| Energy Cost     | 60                 | 60               |
| Duration        | -                  | 12s              |
| Cooldown        | 15s                | 15s              |

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

<!-- 
import charFrames from '@site/src/data/frames/Linnea.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} />
-->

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

**Notes**

* The DMG increase is Additive Base DMG Bonus.
* For Million Ton Crush, the 150% multiplier per stack replaces the 75% multiplier, it is not added to it.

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

<Card item={require('../../evidence/characters/geo/linnea.md')} />
