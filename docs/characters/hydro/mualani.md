---
description: A well-known guide in Natlan who owns a watersports shop, and expert in all forms of wave-chasing.
---

import char from '@site/src/data/characters/Mualani.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Mualani

import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Mualani.png')} alt="Mualani's gacha art" />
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
frames are from https://docs.google.com/spreadsheets/d/1jFoJ_Xyz5iidLfE4RnGotElXWZc8HivfQkYO3Na6RSM/edit and https://github.com/KQM-git/kqmsim, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data, checked against https://genshin-impact.fandom.com/wiki/Cooling_Treatment
-->

| String | Talent 9% | Frames | MV/s      | GU | ICD      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :- | :------- | :----------- | :----------- |
| 1-Hit  | 87.37%    | 23     | 227.93%/s | 1U | Standard | 9.6          | 1            |
| 2-Hit  | 75.86%    | 22     | 206.90%/s | 1U | Standard | 8.4          | 1            |
| 3-Hit  | 119.06%   | 54     | 132.29%/s | 1U | Standard | 13.1         | 1            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9% | Frames | MV/s      | Stamina Cost | GU | ICD  | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :- | :--- | :----------- | :----------- |
| CA     | 242.90%   | 73     | 199.64%/s | 50           | 1U | None | 50           | Air, 0, 600  |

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

| Attribute      | Sharky's Bite                                  | Sharky's Surging Bite        | Shark Missile                | Surfing Collision |
| :------------- | :--------------------------------------------- | :--------------------------- | :--------------------------- | :---------------- |
| DMG \(T9%\)    | 14.76% Max HP + 7.38% Max HP per Wave Momentum | 73.78% Max HP                | Equal to the triggering Bite | No DMG            |
| Particles      | 4~5 \(1:1\), once per Skill use                | Shared with Bite             | -                            | -                 |
| GU             | 1U                                             | 1U                           | 1U                           | -                 |
| ICD            | None                                           | None                         | None                         | None              |
| Snapshot       | -                                              | -                            | Snapshot                     | -                 |
| Damage Element | Hydro                                          | Hydro                        | Hydro                        | -                 |
| Damage Type    | Normal \(Nightsoul-aligned\)                   | Normal \(Nightsoul-aligned\) | Normal \(Nightsoul-aligned\) | -                 |
| CD             | 1.8s                                           | 1.8s                         | -                            | 0.7s per enemy    |
| Poise Damage   | 80                                             | 150                          | 80 / 150 \(Surging\)         | 25                |
| Impulse Type   | 2                                              | 2                            | 2                            | 3                 |

| Attribute                   | Nightsoul's Blessing                                                           |
| :-------------------------- | :----------------------------------------------------------------------------- |
| Nightsoul Points            | 60                                                                             |
| Nightsoul Point Consumption | 10/s, +10 per dash, +16/s while holding sprint, +2 per jump, +24 per dash jump |
| CD                          | 6s, starts when Nightsoul's Blessing ends                                      |

<!-- Snapshot of Sharky's Bite and Sharky's Surging Bite is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

**Notes**

* Mualani's Shark Missiles snapshot.
* Mualani's Skill Cooldown Starts When Her Nightsoul Blessing Ends
* Mualani's Nightsoul Transmission has either no time limit or a pretty high time limit to refill her Nightsoul points with a Skill use.
* Mualani's Shark's Surging Bite locks onto a target on Skill use, but will impact the first enemy it hits.
* Shark Missiles will fire even if Sharky's Bite (or Sharky's Surging Bite) does not hit an opponent who is Marked as Prey.
* Mualani must be moving in order to apply "Marked as Prey" and gain Wave Momentum stacks.
* If Mualani is in her Skill state and in the air, when teleporting, but only if teleporting close enough to not cause a loading screen, she stays in her Nightsoul Blessing. This works both in and outside of Natlan.
* When jumping using a Jet-Set Eddy, Mualani does not cover as much horizontal distance as an indwelled Koholasaur.

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Burst                       |
| :------------- | :-------------------------- |
| DMG \(T9%\)    | 99.35% Max HP               |
| GU             | 1U                          |
| ICD            | None                        |
| Snapshot       | Snapshot                    |
| Damage Element | Hydro                       |
| Damage Type    | Burst \(Nightsoul-aligned\) |
| Energy Cost    | 60                          |
| Cooldown       | 15s                         |
| Poise Damage   | 200                         |
| Impulse Type   | 7                           |

</div>

**Notes**

* Mualani's Burst snapshots.

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Mualani.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1jFoJ_Xyz5iidLfE4RnGotElXWZc8HivfQkYO3Na6RSM/edit" />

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

<Card item={require('../../evidence/characters/hydro/mualani.md')} />
