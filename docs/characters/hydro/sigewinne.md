---
description: A Melusine and the Fortress of Meropide's head nurse. She cares equally for every convict locked in the undersea prison.
---

import char from '@site/src/data/characters/Sigewinne.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Sigewinne

import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Sigewinne.png')} alt="Sigewinne's gacha art" />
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
frames are from https://docs.google.com/spreadsheets/d/1JeEGa_nOSXkMwiL0iV1v7TnCERZ-361SUEDxTwVN1MY/edit and https://github.com/KQM-git/kqmsim, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Targeted_Treatment
the wiki lists 20 poise damage for the Mini-Stration Bubble instead of 10
-->

| String | Talent 9% | Frames | MV/s      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 96.66%    | 20     | 289.98%/s | 18.35        | 1            |
| 2-Hit  | 93.83%    | 36     | 156.38%/s | 17.82        | 1            |
| 3-Hit  | 143.84%   | 82     | 105.25%/s | 27.31        | 1            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| Type                                            | Talent 9%        | Frames | MV/s      | GU  | ICD        | Poise Damage             | Impulse Type          |
| :---------------------------------------------- | :--------------- | :----- | :-------- | :-- | :--------- | :----------------------- | :-------------------- |
| Aimed Shot                                      | 80.58%           | 23     | 210.21%/s | -   | 2s         | 10 \(Headshot: 30\)      | 2 \(Headshot: 5\)     |
| Fully-Charged Aimed Shot                        | 210.80%          | 94     | 134.55%/s | 1U  | 2s         | 20 \(Headshot: 60\)      | 2 \(Headshot: 5\)     |
| Fully-Charged Aimed Shot + Mini-Stration Bubble | 210.80% + 42.16% | 112    | 135.51%/s | 1U  | 2s, shared | 20 \(Headshot: 60\) + 10 | 2 \(Headshot: 5\) + 2 |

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

- MV/s are calculated using the shortest possible frames without any animation cancels, for different cancels see [below](#frames).
- Sigewinne's physical CA shares ICD with the fully charged Hydro CA. If you accidentally shoot a physical CA you might miss a Hydro application on the next full CA.

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />

| Attribute       | Bolstering Bubblebalm                                                           | Surging Blade |
| :-------------- | :------------------------------------------------------------------------------ | :------------ |
| DMG \(T9%\)     | 3.88% Max HP                                                                    | 1.16% Max HP  |
| Healing \(T9%\) | 4.76% Max HP + 548 per bounce <br/> Final bounce: 50% Max HP \(Sigewinne only\) | -             |
| Particles       | 4 \(-\), once per Skill use                                                     | -             |
| GU              | 1U                                                                              | 0U            |
| ICD             | 2s                                                                              | None          |
| Snapshot        | Snapshot \(healing doesn't snapshot\)                                           | -             |
| Damage Element  | Hydro                                                                           | Hydro         |
| Damage Type     | Skill                                                                           | Skill         |
| Interval        | 1.8s                                                                            | 10s           |
| Duration        | 5 bounces \(8 at C1\)                                                           | -             |
| CD              | 18s                                                                             | -             |
| Poise Damage    | Large: 200 <br/> Medium: 150 <br/> Small: 100                                   | 50            |
| Impulse Type    | 1                                                                               | 2             |

</div>

**Notes**

- Sigewinne's C0 Skill hits 5 times, for both Tap and Hold versions.
- Sigewinne's Skill can hit weak spots.
- Sigewinne's Skill healing range is determined by the character's position, not the bubble. The vertical range seems to be really large or unlimited, while the horizontal range is between 39m to 40m.
- Sigewinne's Skill can clip upwards to hit enemies.
- Clearing Bond of Life gives Energy.

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Burst                         |
| :------------- | :---------------------------- |
| DMG \(T9%\)    | 20.01% Max HP per hit         |
| GU             | 1U                            |
| ICD            | 1.9s                          |
| Snapshot       | Snapshot                      |
| Damage Element | Hydro                         |
| Damage Type    | Burst                         |
| Interval       | 0.4s                          |
| Energy Cost    | 70                            |
| Duration       | 2.5s                          |
| Cooldown       | 18s                           |
| Poise Damage   | 100 \(50 on hits within ICD\) |
| Impulse Type   | 2                             |

</div>

**Notes**

- C0 Sigewinne Burst hits 6 times, roughly every 26 frames @60fps.

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Sigewinne.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1JeEGa_nOSXkMwiL0iV1v7TnCERZ-361SUEDxTwVN1MY/edit" />

## Ascension Passives

import Passive from '@site/src/components/char/Passive'

<Tabs queryString="passive">
<TabItem value='passive' label='Passive'>
<Passive char={char} passive={2} />
</TabItem>

<TabItem value='a1' label='Ascension 1'>
<Passive char={char} passive={0} />

**Notes**

- Sigewinne's A1 doesn't snapshot.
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

- Sigewinne's C1 extends the number of hits of her Skill to 8, for both Tap and Hold.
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

<Card item={require('../../evidence/characters/hydro/sigewinne.md')} />