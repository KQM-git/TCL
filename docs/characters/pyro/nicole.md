---
description: The Silent "Mage," the Voiceless "Angel."
---

import char from '@site/src/data/characters/Nicole.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Nicole

<!-- 
Checklist for other pages:
Gauges: docs/resources/compendiums/elemental-gauges.md
Particles: docs/resources/compendiums/elemental-skill-particles.md
Flat damage buffs: docs/combat-mechanics/damage/damage-formula.md
Snapshot/Dynamic: docs/combat-mechanics/snapshot-and-dynamic.md
Proc damage: docs/combat=mechanics/damage/damage-formula#proc-damage-sources
-->
import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Nicole.png')} alt="Nicole's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Nicole Mains Discord]()
* [Full Nicole Written Guide]()
* [Nicole Quick Guide]()
* [# Minute Video Guide to Nicole]()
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
frames are from https://github.com/KQM-git/kqmsim, then https://docs.google.com/spreadsheets/d/1H2uTneGE3-4m8FZNwV_clkeH_LEY_FbSHn285f-uFqY/edit for what it does not have, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Allegoria
-->

| String | Talent 9% | Frames | MV/s      | GU  | ICD      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :-- | :------- | :----------- | :----------- |
| 1-Hit  | 59.80%    | 18     | 199.33%/s | 1U  | Standard | 6.60         | 2            |
| 2-Hit  | 50.38%    | 22     | 137.40%/s | 1U  | Standard | 5.60         | 2            |
| 3-Hit  | 78.52%    | 52     | 90.60%/s  | 1U  | Standard | 8.70         | 2            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9% | Frames | MV/s      | Stamina Cost | GU  | ICD  | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :-- | :--- | :----------- | :----------- |
| CA     | 190.94%   | 99     | 115.72%/s | 50           | 1U  | None | 100          | 2            |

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

| Attribute                 | Skill DMG                                |
| :------------------------ | :--------------------------------------- |
| DMG \(T9%\)               | 235.28%                                  |
| Shield Absorption \(T9%\) | 376.01% ATK + 2820 \(250% against Pyro\) |
| ATK Bonus \(T9%\)         | 14.25% of Nicole's ATK, up to 570        |
| Particles                 | 5 \(-\)                                  |
| GU                        | 1U                                       |
| ICD                       | None                                     |
| Snapshot                  | ATK Bonus: Snapshot                      |
| Damage Element            | Pyro                                     |
| Damage Type               | Skill                                    |
| Duration                  | Shield: 20s <br/> ATK Bonus: 20s         |
| CD                        | 16s                                      |
| Poise Damage              | 50                                       |
| Impulse Type              | 2                                        |

</div>

**Notes**

* The ATK Bonus calculation includes ATK% buffs and the ATK buff from Prune's C6, but not Nicole's own A1, C2 or Skill ATK buffs.
* The Skill snapshots before triggering Rising Winds, so the set has to be triggered beforehand \(such as with a Normal Attack\) for its ATK% to be included in the ATK Bonus.

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Skill DMG | Arcane Projection                     |
| :------------- | :-------- | :------------------------------------ |
| DMG \(T9%\)    | 538.56%   | 171.00% of the active character's ATK |
| GU             | 1U        | 0U                                    |
| ICD            | None      | None                                  |
| Damage Element | Pyro      | Active character's Element            |
| Damage Type    | Burst     | -                                     |
| Attack Count   | -         | 4                                     |
| Energy Cost    | 60        | -                                     |
| Duration       | -         | 20s                                   |
| Cooldown       | 15s       | -                                     |
| Poise Damage   | 100       | 50                                    |
| Impulse Type   | 2         | 2                                     |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

**Notes**

* The coordinated attack activates when an attack hits, not when it is used.

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Nicole.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1H2uTneGE3-4m8FZNwV_clkeH_LEY_FbSHn285f-uFqY/edit" />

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

<TabItem value="hexerei" label="Witch's Eve Rite" >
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

<TabItem value='c6' label='C6'>
<Constellation char={char} constellation={6} />
</TabItem>
</Tabs>

## Full Talent Values

import TalentsFull from '@site/src/components/char/TalentsFull'

<TalentsFull char={char}/>

## Evidence Vault

<Card item={require('../../evidence/characters/pyro/nicole.md')} />
