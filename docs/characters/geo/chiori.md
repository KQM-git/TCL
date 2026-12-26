---
description: The owner of Chioriya Boutique. A tailor renowned throughout Fontaine.
---

import char from '@site/src/data/characters/Chiori.json'
import SkillIcon from '@site/src/components/char/SkillIcon'

# Chiori

import Image from '@theme/IdealImage'

<Image img={require('/img/characters/gacha/Chiori.png')} alt="Chiori's gacha art" />
<blockquote>{frontMatter.description}</blockquote>

## Resources

* [Chiori Quick Guide](https://keqingmains.com/q/chiori-quickguide/)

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

</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Charged Attack' />


</div>
<div class='talent-columns'>
<Skill char={char} skill='na' sectionFilter='Plunging Attack' />


</div>

<!--
**Notes**

* MV/s are calculated using the shortest possible frames without any animation cancels, for different cancels see [below](#frames).

-->

</TabItem>

<TabItem value='e' label='Skill'>
<SkillIcon char={char} skill='e' />
<div class='talent-columns'>
<Skill char={char} skill='e' />


</div>

**Notes**
* Chiori Skill allows swapping in mid-air
* Each Chiori can have 2 of their own Tamoto dolls in co-op
* Tamato dolls can be repositioned with abilities like Kazuha skill
* Constructs that are instantly destroyed are counted for Chiori's additional Tamoto

</TabItem>

<TabItem value='q' label='Burst'>
<SkillIcon char={char} skill='q' />
<div class='talent-columns'>
<Skill char={char} skill='q'/>

</div>

**Notes**


</TabItem>
</Tabs>

## Frames

import charFrames from '@site/src/data/frames/Chiori.json'
import Frames from '@site/src/components/char/Frames'

<Frames data={charFrames} source="https://docs.google.com/spreadsheets/d/1XHPuw9CDIFaeiJ1xQAH7VOPqKAIqipyL62RHxp9hbNg/edit" />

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
* Chiori C1 does not trigger with multiple Chioris in co-op

</TabItem>

<TabItem value='c2' label='C2'>
<Constellation char={char} constellation={2} />

**Notes**
* Chiori C2 spawns 3 "Kinu" automatons per burst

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

<Card item={require('../../evidence/characters/geo/chiori.md')} />
