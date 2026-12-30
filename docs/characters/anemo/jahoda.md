---
description: The Curatorium of Secrets' extremely reliable, do-it-all super employee (or so she claims).
---

import char from '@site/src/data/characters/Jahoda.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Jahoda

<!-- replace every instance of "Jahoda" with the character's full in-game name (underscores for spaces in links), for the evidence vault card on the bottom keep both the characterelement and Jahoda lowercase (hyphens for spaces here, not underscores). also to delete everything commented out like this when done with the page -->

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

<Image img={require('/img/characters/gacha/Jahoda.png')} alt="Jahoda's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Jahoda Mains Discord]()
* [Full Jahoda Written Guide]()
* [Jahoda Quick Guide]()
* [# Minute Video Guide to Jahoda]()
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
frames are from https://docs.google.com/spreadsheets/d/18YvIoV1Ym1jDhlcTK_DOnKoKFRjkCyElpFCD8p8jncY/edit and https://github.com/KQM-git/kqmsim, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Strike_While_the_Arrow's_Hot
Coordinated Assistance Robot impulse type is 2 in the datamine and 3 on the wiki, needs in-game testing
-->

| String | Talent 9% | Frames | MV/s      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 76.56%    | 30     | 153.12%/s | 14.50        | 1            |
| 2-Hit  | 35.33% ×2 | 48     | 88.32%/s  | 6.70 ×2      | 1            |
| 3-Hit  | 94.06%    | 88     | 64.13%/s  | 17.90        | 1            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

<!-- Aimed Shot frames are not in the sheet -->

| Type                     | Talent 9% | Frames | MV/s      | GU  | ICD  | Poise Damage        | Impulse Type      |
| :----------------------- | :-------- | :----- | :-------- | :-- | :--- | :------------------ | :---------------- |
| Aimed Shot               | 80.58%    | -      | -         | -   | -    | 10 \(Headshot: 30\) | 2 \(Headshot: 5\) |
| Fully-Charged Aimed Shot | 210.80%   | 85     | 148.80%/s | 1U  | None | 20 \(Headshot: 60\) | 2 \(Headshot: 5\) |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Plunging Attack' />

| Damage Type     | Talent 9% | Poise Damage | Impulse Type |
| :-------------- | :-------- | :----------- | :----------- |
| Plunge DMG      | 104.41%   | 10           | 2            |
| Low Plunge DMG  | 208.77%   | 50           | 2            |
| High Plunge DMG | 260.76%   | 100          | 3            |

</div>

**Notes**

* MV/s are calculated using the shortest possible frames without any animation cancels, for different cancels see [below](#frames).

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute      | Smoke Bomb | Unfilled Flask | Filled Flask | Meowball                |
| :------------- | :--------- | :------------- | :----------- | :---------------------- |
| DMG \(T9%\)    | 270.30%    | 324.36%        | 360.40%      | 217.60%                 |
| Particles      | -          | 4 \(-\)        | 4 \(-\)      | -                       |
| GU             | 1U         | 1U             | 1U           | 1U                      |
| ICD            | None       | None           | None         | None                    |
| Damage Element | Anemo      | Anemo          | Anemo        | Pyro/Hydro/Electro/Cryo |
| Damage Type    | Skill      | Skill          | Skill        | Skill                   |
| Interval       | -          | -              | -            | 1.93s                   |
| Duration       | -          | -              | -            | 20s                     |
| CD             | 15s        | -              | -            | -                       |
| Poise Damage   | 80         | 80             | 120          | 35                      |
| Impulse Type   | 3          | 3              | 3            | 2                       |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute       | Skill DMG | Coordinated Assistance Robot                                   |
| :-------------- | :-------- | :------------------------------------------------------------- |
| DMG \(T9%\)     | 352.24%   | 29.35%                                                         |
| Healing \(T9%\) | -         | 135.78% ATK + 1018 <br/> Lowest HP character: 52.22% ATK + 392 |
| GU              | 1U        | 1U                                                             |
| ICD             | None      | 15s/4 Hits                                                     |
| Damage Element  | Anemo     | Pyro/Hydro/Electro/Cryo                                        |
| Damage Type     | Burst     | Burst                                                          |
| Energy Cost     | 70        | -                                                              |
| Duration        | -         | 12s                                                            |
| Cooldown        | 18s       | -                                                              |
| Poise Damage    | 120       | 30                                                             |
| Impulse Type    | 2         | 2                                                              |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

<!-- **Notes**

*  -->

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Jahoda.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/18YvIoV1Ym1jDhlcTK_DOnKoKFRjkCyElpFCD8p8jncY/edit" />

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

<Card item={require('../../evidence/characters/anemo/jahoda.md')} />
