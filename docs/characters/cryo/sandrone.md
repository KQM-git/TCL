---
description: The Seventh of the Fatui Harbingers, "Marionette." Interprets all phenomena through the prism of mathematics, and is an elegant lady who is never absent from a tea party.
---

import char from '@site/src/data/characters/Sandrone.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Sandrone

<!-- replace every instance of "Sandrone" with the character's full in-game name (underscores for spaces in links), for the evidence vault card on the bottom keep both the characterelement and Sandrone lowercase (hyphens for spaces here, not underscores). also to delete everything commented out like this when done with the page -->

<!-- 
Checklist for other pages:
Gauges: docs/resources/compendiums/elemental-gauges.md
Particles: docs/resources/compendiums/elemental-skill-particles.md
Flat damage buffs: docs/combat-mechanics/damage/damage-formula.md
Snapshot/Dynamic: docs/combat-mechanics/snapshot-and-dynamic.md
Proc damage: docs/combat=mechanics/damage/damage-formula#proc-damage-sources
-->
import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Sandrone.png')} alt="Sandrone's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Sandrone Mains Discord]()
* [Full Sandrone Written Guide]()
* [Sandrone Quick Guide]()
* [# Minute Video Guide to Sandrone]()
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
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Sandrone
Prism Shot ICD is standard in the datamine and on the wiki, KQMsim has none
Normal Attack poise damage is from KQMsim, the wiki has 102, 89.9 and 137.5
Prism Shot 2nd hit is the one that turns into Stellar-Conduct or Stellar Swirl
-->

| String | Talent 9% | Poise Damage | Impulse Type |
| :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 140.15%   | 93.33        | 3            |
| 2-Hit  | 123.45%   | 92.72        | 3            |
| 3-Hit  | 188.87%   | 143.17       | 3            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String                             | Talent 9% | GU  | ICD                               | Damage Type     | Poise Damage | Impulse Type |
| :--------------------------------- | :-------- | :-- | :-------------------------------- | :-------------- | :----------- | :----------- |
| Sweeping Fire                      | 79.00%    | 1U  | 1.4s, shared with Power Overdrive | Charged         | 10           | 1            |
| Condensed Beam                     | 225.15%   | 1U  | Standard                          | Charged         | 30           | 2            |
| Condensed Beam \(Stellar-Conduct\) | 150.10%   | 0U  | None                              | Stellar-Conduct | 45           | 2            |
| Condensed Beam \(Stellar Swirl\)   | 225.15%   | 0U  | None                              | Stellar Swirl   | 45           | 2            |
| Power Overdrive                    | 79.00%    | 1U  | 1.4s, shared with Sweeping Fire   | Charged         | 10           | 2            |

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

* The Charged Attack hits have a brief collision box, so moving the camera quickly can hit more enemies.

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute      | Prism Shot                                             | Prism Shot \(Stellar-Conduct\)                         | Prism Shot \(Stellar Swirl\)                           |
| :------------- | :----------------------------------------------------- | :----------------------------------------------------- | :----------------------------------------------------- |
| DMG \(T9%\)    | 55.08% ×2                                              | 36.72%                                                 | 55.08%                                                 |
| Particles      | 1 \(-\) from Prism Shot or Condensed Beam \(2.5s ICD\) | 1 \(-\) from Prism Shot or Condensed Beam \(2.5s ICD\) | 1 \(-\) from Prism Shot or Condensed Beam \(2.5s ICD\) |
| GU             | 1U                                                     | 0U                                                     | 0U                                                     |
| ICD            | Standard                                               | None                                                   | None                                                   |
| Damage Element | Cryo                                                   | Cryo                                                   | Cryo                                                   |
| Damage Type    | Skill                                                  | Stellar-Conduct                                        | Stellar Swirl                                          |
| CD             | 4s                                                     | 4s                                                     | 4s                                                     |
| Poise Damage   | 40 ×2                                                  | 60                                                     | 60                                                     |
| Impulse Type   | 2 + 3                                                  | 3                                                      | 3                                                      |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

**Notes**

* Cancelling the Skill too early does not use up all Decoding stacks.

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Bombardment      | Convective Inhibition Ray | Ray \(Stellar-Conduct\) | Ray \(Stellar Swirl\) |
| :------------- | :--------------- | :------------------------ | :---------------------- | :-------------------- |
| DMG \(T9%\)    | 149.97% ×3       | 562.36%                   | 374.91%                 | 562.36%               |
| GU             | 1U               | 1U                        | 0U                      | 0U                    |
| ICD            | Standard, shared | Standard, shared          | None                    | None                  |
| Damage Element | Cryo             | Cryo                      | Cryo                    | Cryo                  |
| Damage Type    | Burst            | Burst                     | Stellar-Conduct         | Stellar Swirl         |
| Energy Cost    | 60               | 60                        | 60                      | 60                    |
| Cooldown       | 15s              | 15s                       | 15s                     | 15s                   |
| Poise Damage   | 50               | 70                        | 100                     | 100                   |
| Impulse Type   | 3                | 3                         | 3                       | 3                     |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

<!-- 
import charFrames from '@site/src/data/frames/Sandrone.json'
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
</TabItem>

<TabItem value='c2' label='C2'>
<Constellation char={char} constellation={2} />

**Notes**

* The bonus applies as 60%-80%-100%-100%-100%-100%, not 40%-60%-80%-100%-100%-100%.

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

**Notes**

* This adds a total of 4 hits per Charged Attack, across its 3rd to 6th hits.

</TabItem>
</Tabs>

## Full Talent Values

import TalentsFull from '@site/src/components/char/TalentsFull'

<TalentsFull char={char}/>

## Evidence Vault

<Card item={require('../../evidence/characters/cryo/sandrone.md')} />
