---
description: The remarkably resourceful owner of the Curatorium of Secrets.
---

import char from '@site/src/data/characters/Nefer.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Nefer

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

<Image img={require('/img/characters/gacha/Nefer.png')} alt="Nefer's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Nefer Mains Discord]()
* [Full Nefer Written Guide]()
* [Nefer Quick Guide]()
* [# Minute Video Guide to Nefer]()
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
frames and mv/s are left out: KQMsim does not have this character yet
everything else is from https://genshin-impact.fandom.com/wiki/Nefer and datamined ability data
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Striking_Serpent
-->

| String | Talent 9% | GU  | ICD      | Poise Damage | Impulse Type |
| :----- | :-------- | :-- | :------- | :----------- | :----------- |
| 1-Hit  | 64.72%    | 1U  | Standard | 39.40        | 3            |
| 2-Hit  | 63.86%    | 1U  | Standard | 40.90        | 3            |
| 3-Hit  | 42.91% ×2 | 1U  | Standard | 26.35 ×2     | 3            |
| 4-Hit  | 103.69%   | 1U  | Standard | 63.40        | 4            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9% | Stamina Cost                                      | GU  | ICD  | Poise Damage | Impulse Type |
| :----- | :-------- | :------------------------------------------------ | :-- | :--- | :----------- | :----------- |
| CA     | 222.50%   | 50 \(25 in Shadow Dance\), 18.15/s while charging | 1U  | None | 100          | 7            |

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

* Nefer's NAs have an abnormally long amount of time for when you can input the next NA in the sequence, much more than the typical character.
* Dash cancelling the CA stops the 2nd Nefer hit of the CA from connecting, while all shade hits, including C6, still hit.
* At C6, the CA has a unique end animation, with an extra chess piece due to the extra Shade.

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute      | Skill DMG                |
| :------------- | :----------------------- |
| DMG \(T9%\)    | 129.85% ATK + 259.71% EM |
| Particles      | 2~3 \(1:2\)              |
| GU             | 1U                       |
| ICD            | Standard                 |
| Damage Element | Dendro                   |
| Damage Type    | Skill                    |
| Duration       | Shadow Dance: 9s         |
| CD             | 9s \(2 charges\)         |
| Poise Damage   | 50                       |
| Impulse Type   | 3                        |

| Phantasm Performance | Talent 9%               | GU  | ICD              | Damage Type | Poise Damage | Impulse Type  |
| :------------------- | :---------------------- | :-- | :--------------- | :---------- | :----------- | :------------ |
| Nefer 1-Hit          | 41.89% ATK + 83.78% EM  | 1U  | Standard, shared | Charged     | 20           | 2             |
| Nefer 2-Hit          | 54.45% ATK + 108.91% EM | 1U  | Standard, shared | Charged     | 30           | Heavy, 240, 0 |
| Shades 1-Hit         | 163.20% EM              | 0U  | None             | Lunar-Bloom | 20           | Heavy, 140, 0 |
| Shades 2-Hit         | 163.20% EM              | 0U  | None             | Lunar-Bloom | 20           | Heavy, 140, 0 |
| Shades 3-Hit         | 217.60% EM              | 0U  | None             | Lunar-Bloom | 30           | Heavy, 240, 0 |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

**Notes**

* Nefer's Skill has standard ICD.

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute                                     | 1-Hit                    | 2-Hit                     |
| :-------------------------------------------- | :----------------------- | :------------------------ |
| DMG \(T9%\)                                   | 381.89% ATK + 763.78% EM | 572.83% ATK + 1145.66% EM |
| DMG Bonus per Veil of Falsehood Stack \(T9%\) | 37%                      | 37%                       |
| GU                                            | 1U                       | 1U                        |
| ICD                                           | Standard, shared         | Standard, shared          |
| Damage Element                                | Dendro                   | Dendro                    |
| Damage Type                                   | Burst                    | Burst                     |
| Energy Cost                                   | 60                       | 60                        |
| Cooldown                                      | 15s                      | 15s                       |
| Poise Damage                                  | 50                       | 100                       |
| Impulse Type                                  | Heavy, 400, 0            | Air, 100, 700             |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

**Notes**

* Nefer's Burst has likely standard ICD.

</TabItem>
</Tabs>

## Frames

<!-- 
import charFrames from '@site/src/data/frames/Nefer.json'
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

<Card item={require('../../evidence/characters/dendro/nefer.md')} />
