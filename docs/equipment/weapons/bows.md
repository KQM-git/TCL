import Weapon from '@site/src/components/weapon/Weapon'
import bows from '@site/src/data/weapons/Bow.json'

# Bows

## 5 Stars

### Amos' Bow

<Weapon weapon="Amos' Bow" weapons={bows} />

### Aqua Simulacra

<Weapon weapon="Aqua Simulacra" weapons={bows}>

- The Cleansing Form does not seem to have a vertical range limit.

</Weapon>

### Astral Vulture's Crimson Plumage

<Weapon weapon="Astral Vulture's Crimson Plumage" weapons={bows} />

### Elegy for the End

<Weapon weapon="Elegy for the End" weapons={bows}>

import MillennialMovementSeries from './\_common/millennial_movement.md';

<MillennialMovementSeries/>

- Stacking is inconsistent depending on ping, FPS, and the specific character. - [Wüolf\#3334](../../evidence/equipment/weapons.md#elegy-stack-inconsistencies)

</Weapon>

### Golden Frostbound Oath

<Weapon weapon="Golden Frostbound Oath" weapons={bows} />

### Hunter's Path

<Weapon weapon="Hunter's Path" weapons={bows}>

- **Hunter's Path** passive benefits from percentage-based EM buffs.  

</Weapon>

### Polar Star

<Weapon weapon="Polar Star" weapons={bows}>

- **Polar Star** has no ICD for gaining independent stacks.

</Weapon>

### Silverdawn

<Weapon weapon="Silverdawn" weapons={bows} />

### Silvershower Heartstrings

<Weapon weapon="Silvershower Heartstrings" weapons={bows} />

### Skyward Harp

<Weapon weapon="Skyward Harp" weapons={bows} />

### The Daybreak Chronicles

<Weapon weapon="The Daybreak Chronicles" weapons={bows} />

### The First Great Magic

<Weapon weapon="The First Great Magic" weapons={bows} />

### Thundering Pulse

<Weapon weapon="Thundering Pulse" weapons={bows} />

## 4 Stars

### Alley Hunter

<Weapon weapon="Alley Hunter" weapons={bows} />

### Blackcliff Warbow

<Weapon weapon="Blackcliff Warbow" weapons={bows}>

import BlackcliffSeries from './\_common/blackcliff_series.md';

<BlackcliffSeries/>

</Weapon>

### Chain Breaker

<Weapon weapon="Chain Breaker" weapons={bows} />

### Cloudforged

<Weapon weapon="Cloudforged" weapons={bows}>

- Gaining a stack of Cloudforged's passive refreshes both stacks.

</Weapon>

### Breezeborne Refrain

<Weapon weapon="Breezeborne Refrain" weapons={bows} />

### Compound Bow

<Weapon weapon="Compound Bow" weapons={bows} />

### Covenant of Frost and Snow

<Weapon weapon="Covenant of Frost and Snow" weapons={bows} />

### End of the Line

<Weapon weapon="End of the Line" weapons={bows} />

### Fading Twilight

<Weapon weapon="Fading Twilight" weapons={bows}>

- Fading Twilight does not snapshot - [TheFirstRapher#9207](../../evidence/equipment/weapons.md#fading-twilight-does-not-snapshot)

</Weapon>

### Favonius Warbow

<Weapon weapon="Favonius Warbow" weapons={bows}>

import FavSeries from './\_common/fav_series.md';

<FavSeries/>

</Weapon>

### Flower-Wreathed Feathers

<Weapon weapon="Flower-Wreathed Feathers" weapons={bows} />

### Hamayumi

<Weapon weapon="Hamayumi" weapons={bows} />

### Ibis Piercer

<Weapon weapon="Ibis Piercer" weapons={bows} />

### Jade Vista

<Weapon weapon="Jade Vista" weapons={bows} />

### King's Squire

<Weapon weapon="King's Squire" weapons={bows} />

### Mitternachts Waltz

<Weapon weapon="Mitternachts Waltz" weapons={bows} />

### Mouun's Moon

<Weapon weapon="Mouun's Moon" weapons={bows} />

### Predator

<Weapon weapon="Predator" weapons={bows} />

### Prototype Crescent

<Weapon weapon="Prototype Crescent" weapons={bows} />

### Rainbow Serpent's Rain Bow

<Weapon weapon="Rainbow Serpent's Rain Bow" weapons={bows} />

### Range Gauge

<Weapon weapon="Range Gauge" weapons={bows} />

### Royal Bow

<Weapon weapon="Royal Bow" weapons={bows}>

import RoyalSeries from './\_common/royal_series.md';

<RoyalSeries/>

</Weapon>

### Rust

<Weapon weapon="Rust" weapons={bows}>

- Rust damage reduction is additive and is considered DMG% in calculations

</Weapon>

### Sacrificial Bow

<Weapon weapon="Sacrificial Bow" weapons={bows}>

import SacSeries from './\_common/sac_series.md';

<SacSeries/>

</Weapon>

### Scion of the Blazing Sun

<Weapon weapon="Scion of the Blazing Sun" weapons={bows}>

- Scion of the Blazing Sun does AoE physical damage, and the effect is applied to all enemies hit.

</Weapon>

### Snare Hook

<Weapon weapon="Snare Hook" weapons={bows} />

### Song of Stillness

<Weapon weapon="Song of Stillness" weapons={bows}>

- Song of Stillness passive triggers on overheals.
- The DMG% does not show up in the stats page but it can be snapshotted.

</Weapon>

### Sequence of Solitude
<Weapon weapon="Sequence of Solitude" weapons={bows} />

### The Stringless

<Weapon weapon="The Stringless" weapons={bows} />

### The Viridescent Hunt

<Weapon weapon="The Viridescent Hunt" weapons={bows} />

### Windblume Ode

<Weapon weapon="Windblume Ode" weapons={bows} />

## 3 Stars

### Messenger

<Weapon weapon="Messenger" weapons={bows} />

### Raven Bow

<Weapon weapon="Raven Bow" weapons={bows}>

import BaneSeries from './\_common/bane_series.md';

<BaneSeries/>

</Weapon>

### Recurve Bow

<Weapon weapon="Recurve Bow" weapons={bows}>

- HP restored is affected by Healing Bonus and Incoming Healing Bonus - [Daibangden#8410](/evidence/equipment/weapons.md#weapons-and-heals)

</Weapon>

### Sharpshooter's Oath

<Weapon weapon="Sharpshooter's Oath" weapons={bows} />

### Slingshot

<Weapon weapon="Slingshot" weapons={bows}>

- There is a medium zone where neither buff nor debuff applies. The buff applies until roughly the same distance as it takes for **Amos' Bow** to move from 3 stack to 4 stack passive for charged shots. - [jamberry\#7142, ItzSomebody\#0029](../../evidence/equipment/weapons.md#slingshot-passive-mechanics)

</Weapon>

## 2 Stars

### Seasoned Hunter's Bow

<Weapon weapon="Seasoned Hunter's Bow" weapons={bows} />

## 1 Stars

### Hunter's Bow

<Weapon weapon="Hunter's Bow" weapons={bows} />

## Range Cap for Arrows

**By:** Poyo\#6921

**Finding**:

There is a cap range for an arrow - damage just falls off after a certain range.

- [Amos Test](https://streamable.com/pnfumf)
- Sacrificial Bow Test: _Streamable link lost to the sands of time_

## External Links

- [Genshin Impact Fandom](https://genshin-impact.fandom.com/wiki/Bows)

## Evidence Vault

<Card item={require('../../evidence/equipment/weapons.md')} />
