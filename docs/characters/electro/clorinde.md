---
description: An undefeated Champion Duelist. Sword in hand, she defends justice in the Court of Fontaine.
---

import char from '@site/src/data/characters/Clorinde.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Clorinde


import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Clorinde.png')} alt="Clorinde's gacha art" />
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
frames are from https://docs.google.com/spreadsheets/d/1phqJvYI0JrhBQ5NHPftz4RkhNQ1M798a-zfZb25wl9A/edit and https://github.com/KQM-git/kqmsim, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Oath_of_Hunting_Shadows
-->

| String | Talent 9% | Frames | MV/s      | Poise Damage | Impulse Type  |
| :----- | :-------- | :----- | :-------- | :----------- | :------------ |
| 1-Hit  | 99.32%    | 19     | 313.64%/s | 56.6         | 3             |
| 2-Hit  | 94.85%    | 12     | 474.25%/s | 54           | 3             |
| 3-Hit  | 62.80% ×2 | 40     | 188.40%/s | 35.8 ×2      | Heavy, 300, 0 |
| 4-Hit  | 42.50% ×3 | 32     | 239.06%/s | 24.23 ×3     | 2, 3, 3       |
| 5-Hit  | 165.37%   | 60     | 165.37%/s | 94.2         | 5             |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

| String | Talent 9% | Frames | MV/s      | Stamina Cost | Poise Damage | Impulse Type  |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- | :------------ |
| CA     | 235.42%   | 66     | 214.02%/s | 20           | 120          | Air, 250, 650 |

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

| Attribute      | Swift Hunt \(Below 100% BoL\)      | Swift Hunt \(≥100% BoL\) | Impale the Night \(0% BoL\) | Impale the Night \(Below 100% BoL\) | Impale the Night: Pact \(≥100% BoL\) | Surging Blade |
| :------------- | :--------------------------------- | :----------------------- | :-------------------------- | :---------------------------------- | :----------------------------------- | :------------ |
| DMG \(T9%\)    | 71.26%                             | 49.17%                   | 60.58%                      | 80.77%                              | 46.14% ×3                            | 73.44%        |
| Healing        | -                                  | -                        | -                           | 104% BoL                            | 110% BoL                             | -             |
| BoL Gained     | 35% Max HP                         | -                        | -                           | -                                   | -                                    | -             |
| Particles      | 1 \(-\) per hit \(2s ICD, shared\) | Shared                   | Shared                      | Shared                              | Shared                               | -             |
| GU             | 1U                                 | 1U                       | 1U                          | 1U                                  | 1U                                   | 0U            |
| ICD            | Standard, shared                   | Standard, shared         | Standard, shared            | Standard, shared                    | Standard, shared                     | None          |
| Damage Element | Electro                            | Electro                  | Electro                     | Electro                             | Electro                              | Electro       |
| Damage Type    | Normal                             | Normal                   | Normal                      | Normal                              | Normal                               | Skill         |
| Interval       | -                                  | -                        | -                           | -                                   | -                                    | 10s           |
| Poise Damage   | 35                                 | 25                       | 25                          | 25                                  | 25 ×3                                | 20            |
| Impulse Type   | 2                                  | 2                        | 3                           | Heavy, 300, 0                       | 2, 2, Heavy, 300, 0                  | 2             |

| Attribute | Night Vigil |
| :-------- | :---------- |
| Duration  | 7.5s        |
| CD        | 16s         |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

**Notes**

* Impale the Night: Pact may not come out if the Skill is pressed too quickly after the attack that brings Bond of Life to 100% or more.
* Impale the Night deals Normal Attack DMG but does not count as a Normal Attack animation. It can trigger Beidou's Burst, but not the Bursts of Xingqiu, Yelan or Thoma.
* The pistolet shots that do not pierce are projectiles and can miss.

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Burst       |
| :------------- | :---------- |
| DMG \(T9%\)    | 215.70% ×5  |
| BoL Gained     | 114% Max HP |
| GU             | 1U          |
| ICD            | Standard    |
| Snapshot       | Dynamic     |
| Damage Element | Electro     |
| Damage Type    | Burst       |
| Energy Cost    | 60          |
| Cooldown       | 15s         |
| Poise Damage   | 50 ×5       |
| Impulse Type   | 3           |

</div>

**Notes**


</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Clorinde.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1phqJvYI0JrhBQ5NHPftz4RkhNQ1M798a-zfZb25wl9A/edit" />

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

* The hitbox starts from where the Nightvigil Shade appears and can miss.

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

<Card item={require('../../evidence/characters/electro/clorinde.md')} />
