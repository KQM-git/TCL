---
description: The Peacemaker of the Tlalocan, the ender of all disputes.
---

import char from '@site/src/data/characters/Chasca.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Chasca

import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Chasca.png')} alt="Chasca's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

<!-- 
* [Chasca Mains Discord]()
* [Full Chasca Written Guide]()
* [Chasca Quick Guide]()
* [# Minute Video Guide to Chasca]()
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
frames are from https://docs.google.com/spreadsheets/d/1B8aZztSooNweTLe5VXG9KALMEGRn_xJHhAmRoC1v4pc/edit and https://github.com/KQM-git/kqmsim, mv/s is Talent 9% * 60 / frames
poise damage and impulse type are from datamined ability data and https://genshin-impact.fandom.com/wiki/Phantom_Feather_Flurry
-->

| String | Talent 9% | Frames | MV/s      | Poise Damage | Impulse Type |
| :----- | :-------- | :----- | :-------- | :----------- | :----------- |
| 1-Hit  | 88.20%    | 17     | 311.29%/s | 16.7         | 1            |
| 2-Hit  | 81.92%    | 19     | 258.69%/s | 15.6         | 1            |
| 3-Hit  | 54.56% ×2 | 36     | 181.87%/s | 10.35 ×2     | 1            |
| 4-Hit  | 46.79% ×3 | 73     | 115.37%/s | 8.9 ×3       | 1            |

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />

<!-- Aimed Shot frames are Aimed Shot -> Walk, Aimed Shot -> N1 is not in the sheet -->

| Type                     | Talent 9% | Frames | MV/s      | GU  | ICD  | Poise Damage        | Impulse Type      |
| :----------------------- | :-------- | :----- | :-------- | :-- | :--- | :------------------ | :---------------- |
| Aimed Shot               | 80.58%    | 26     | 185.95%/s | -   | -    | 10 \(Headshot: 30\) | 2 \(Headshot: 5\) |
| Fully-Charged Aimed Shot | 210.80%   | 96     | 131.75%/s | 1U  | None | 20 \(Headshot: 60\) | 2 \(Headshot: 5\) |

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

| Attribute      | Resonance                   | Multitarget Fire \(Tap\)     | Shadowhunt Shell              | Shining Shadowhunt Shell               |
| :------------- | :-------------------------- | :--------------------------- | :---------------------------- | :------------------------------------- |
| DMG \(T9%\)    | 102.00%                     | 61.20%                       | 82.96%                        | 283.17%                                |
| Particles      | -                           | -                            | -                             | 5 \(-\), once per Nightsoul's Blessing |
| GU             | 1U                          | 1U                           | 1U                            | 1U                                     |
| ICD            | None                        | Standard                     | 1.5s                          | 1.5s/2 Hits                            |
| Snapshot       | -                           | -                            | Dynamic                       | Dynamic                                |
| Damage Element | Anemo                       | Anemo                        | Anemo                         | Pyro/Hydro/Cryo/Electro                |
| Damage Type    | Skill \(Nightsoul-aligned\) | Normal \(Nightsoul-aligned\) | Charged \(Nightsoul-aligned\) | Charged \(Nightsoul-aligned\)          |
| Poise Damage   | 50                          | 20                           | 20                            | 20                                     |
| Impulse Type   | 2                           | 2                            | 2                             | 2                                      |

| Attribute                   | Nightsoul's Blessing                                                                                                                            |
| :-------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------- |
| Nightsoul Points            | 80                                                                                                                                              |
| Nightsoul Point Consumption | 8/s, +13.3 per dash, 19.2/s while holding sprint, 21/s while ascending vertically, 35/s \(full\) or 15.75/s \(half\) while ascending diagonally |
| CD                          | 6.5s, starts when Nightsoul's Blessing ends                                                                                                     |

</div>

**Notes**

* Multitarget Fire is hitscan, so effects based on projectile flight time \(such as Amos' Bow\) do not work with it.
* Shells do not snapshot when they are loaded. They use Chasca's stats at the moment of firing.
* Shells lock onto enemies when loaded and are spread evenly among the enemies in the targeting circle. Locked enemies do not need to stay in view, and Shells on defeated enemies are lost.
* Firing the charged Multitarget Fire with no Shells loaded uses the Tap multiplier, but deals Charged Attack DMG.
* Chasca is immune to Freeze and Struggle during the Skill.

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

| Attribute      | Galesplitting Soulseeker Shell | Soulseeker Shell            | Radiant Soulseeker Shell    |
| :------------- | :----------------------------- | :-------------------------- | :-------------------------- |
| DMG \(T9%\)    | 149.60%                        | 175.78%                     | 351.56%                     |
| GU             | 1U                             | 1U                          | 1U                          |
| ICD            | None                           | 1.5s/2 Hits                 | 1.5s/2 Hits                 |
| Damage Element | Anemo                          | Anemo                       | Pyro/Hydro/Cryo/Electro     |
| Damage Type    | Burst \(Nightsoul-aligned\)    | Burst \(Nightsoul-aligned\) | Burst \(Nightsoul-aligned\) |
| Energy Cost    | 60                             | -                           | -                           |
| Cooldown       | 15s                            | -                           | -                           |
| Poise Damage   | 100                            | 30                          | 30                          |
| Impulse Type   | Air, 0, 500                    | 2                           | 2                           |

<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->

</div>

**Notes**

* The Galesplitting Soulseeker Shell hits first, directly followed by 1 Radiant Soulseeker Shell. The other Radiant Soulseeker Shells hit after a short delay, then the Soulseeker Shells.
* The other shells target random enemies near the target of the Galesplitting Soulseeker Shell. The same enemy can be targeted multiple times.

</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Chasca.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1B8aZztSooNweTLe5VXG9KALMEGRn_xJHhAmRoC1v4pc/edit" />

## Ascension Passives

import Passive from '@site/src/components/char/Passive'

<Tabs queryString="passive">
<TabItem value='passive' label="Passive">
<Passive char={char} passive={3} />
</TabItem>

<TabItem value='nightsoul' label="Night Realm's Gift">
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

<Card item={require('../../evidence/characters/anemo/chasca.md')} />
