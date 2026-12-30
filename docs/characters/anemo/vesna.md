---
description: Commander of the Druzhna and the Tsaritsa's keen blade.
---

import char from '@site/src/data/characters/Vesna.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Vesna

<!-- 
Checklist for other pages:
Gauges: docs/resources/compendiums/elemental-gauges.md
Particles: docs/resources/compendiums/elemental-skill-particles.md
Flat damage buffs: docs/combat-mechanics/damage/damage-formula.md
Snapshot/Dynamic: docs/combat-mechanics/snapshot-and-dynamic.md
Proc damage: docs/combat=mechanics/damage/damage-formula#proc-damage-sources
-->
import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Vesna.png')} alt="Vesna's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Vesna Mains Discord]()
* [Full Vesna Written Guide]()
* [Vesna Quick Guide]()
* [# Minute Video Guide to Vesna]()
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
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/The_Art_of_Victory
Lv. 2 Spirit Blade poise damage and impulse type, and Stellar Swirl poise damage and impulse type for Spirit Blades from the Skill, are left out: the sources do not clearly say, needs in-game testing
-->

| String | Talent 9% | Poise Damage | Impulse Type |
| :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 74.26%    | 42.30        | 2            |
| 2-Hit  | 89.43%    | 51.00        | 3            |
| 3-Hit  | 51.59% ×2 | 29.40 ×2     | 2            |
| 4-Hit  | 108.70%   | 61.90        | 3            |
| 5-Hit  | 114.71%   | 65.30        | 3            |
| 6-Hit  | 132.72%   | 75.60        | 3            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9% | Stamina Cost | Poise Damage | Impulse Type |
| :----- | :-------- | :----------- | :----------- | :----------- |
| CA     | 244.43%   | 20           | 120          | 3            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Plunging Attack' />

| Damage Type     | Talent 9% | Poise Damage | Impulse Type |
| :-------------- | :-------- | :----------- | :----------- |
| Plunge DMG      | 117.46%   | 25           | 2            |
| Low Plunge DMG  | 234.86%   | 100          | 4            |
| High Plunge DMG | 293.36%   | 150          | 7            |

</div>

<!-- **Notes**

-->

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute      | Skill DMG                          | Windborne Sword Lv. 1              | Windborne Sword Lv. 2              | Wind Pinion                        |
| :------------- | :--------------------------------- | :--------------------------------- | :--------------------------------- | :--------------------------------- |
| DMG \(T9%\)    | 68.00%                             | 68.00%                             | 102.00%                            | 17.68%                             |
| Particles      | 1 \(-\) per Skill hit \(2.5s ICD\) | 1 \(-\) per Skill hit \(2.5s ICD\) | 1 \(-\) per Skill hit \(2.5s ICD\) | 1 \(-\) per Skill hit \(2.5s ICD\) |
| GU             | 1U                                 | 1U                                 | 1U                                 | 1U                                 |
| ICD            | Standard                           | 2s, shared                         | 2s, shared                         | 2s, shared                         |
| Damage Element | Anemo                              | Anemo                              | Anemo                              | Anemo                              |
| Damage Type    | Skill                              | Skill                              | Skill                              | Skill                              |
| Duration       | Armed for Action: 15s              | -                                  | -                                  | -                                  |
| CD             | 18s                                | -                                  | -                                  | -                                  |
| Poise Damage   | 50                                 | 50                                 | 30                                 | 20                                 |
| Impulse Type   | 3                                  | 3                                  | 3                                  | 2                                  |

| Attribute      | Lv. 2 Spirit Blade                                         | Lv. 3 Spirit Blade                                         | Lv. 3 Spirit Blade Final Hit                               |
| :------------- | :--------------------------------------------------------- | :--------------------------------------------------------- | :--------------------------------------------------------- |
| DMG \(T9%\)    | 190.40%                                                    | 76.16% ×4                                                  | 266.56%                                                    |
| GU             | 1U \(0U for Stellar Swirl\)                                | 1U \(0U for Stellar Swirl\)                                | 1U \(0U for Stellar Swirl\)                                |
| ICD            | 2s, shared with Windborne Sword \(None for Stellar Swirl\) | 2s, shared with Windborne Sword \(None for Stellar Swirl\) | 2s, shared with Windborne Sword \(None for Stellar Swirl\) |
| Damage Element | Anemo                                                      | Anemo                                                      | Anemo                                                      |
| Damage Type    | Skill or Stellar Swirl                                     | Skill or Stellar Swirl                                     | Skill or Stellar Swirl                                     |
| Poise Damage   | ?                                                          | 30 \(Stellar Swirl: ?\)                                    | 40 \(Stellar Swirl: ?\)                                    |
| Impulse Type   | ?                                                          | 1 \(Stellar Swirl: ?\)                                     | 3 \(Stellar Swirl: ?\)                                     |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

**Notes**

* The 3rd Skill hit can be jump cancelled.

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Spirit Blade  | Spirit Blade \(Stellar Swirl\) |
| :------------- | :------------ | :----------------------------- |
| DMG \(T9%\)    | 447.44%       | 447.44%                        |
| GU             | 1U            | 0U                             |
| ICD            | None          | None                           |
| Damage Element | Anemo         | Anemo                          |
| Damage Type    | Burst         | Stellar Swirl                  |
| Energy Cost    | 60            | 60                             |
| Cooldown       | 15s           | 15s                            |
| Poise Damage   | 125           | 150                            |
| Impulse Type   | Air, 250, 600 | Air, 250, 600                  |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

**Notes**

* The Burst can be walk cancelled.

</TabItem>
</Tabs>

## Frames

<!-- 
import charFrames from '@site/src/data/frames/Vesna.json'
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

**Notes**

* Disciplinary Action stacks are gained on cast but DMG is calculated on hit, so a stack from the next action can apply to the previous one if it is used quickly enough.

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

<Card item={require('../../evidence/characters/anemo/vesna.md')} />