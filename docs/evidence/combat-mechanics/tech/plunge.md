---
search: false
---

# Plunge tech

**Main Page:**

<Card item={require('../../../combat-mechanics/tech/plunge-tech.md')} />

## Plunge Collisions

**By:** @cqlqrs  
**Added:** <Version date="2026-12-26" />  
**Last tested:** <VersionHl date="2024-05-22" />  
[Discussion](https://tickets.deeznuts.moe/transcripts/plunge-collisions)

**Finding:**  
Plunging actually has 2 separate instances of damage. One instance is from AOE damage after hitting the ground (labelled as "Low/High Plunge DMG" in game) and another instance from Collision damage (labelled as "Plunge DMG" in game). This ticket aims to go in-depth in exploring a few factors regarding collisions, namely:

1. Trigger Consistency
2. Which weapons can trigger collisions
3. Miscellaneous Factors that can affect consistency

Collisions are important as they add a significant bulk of damage to plunges, with their MVs being half of Low Plunge MVs and it being possible to trigger with every Plunge. Collisions unlike Plunges are by nature not AOE and are very restrictive, whereby they are only triggered every 0.3s in a 1m radius (1.5m radius for Catalysts only) around the Character executing the Plunge, making them more valuable and consistent in Single Target scenarios as opposed to Multi Target Scenarios.

**Trigger Consistency**

The basic principles of triggering collision is as the name suggests: collide with the enemy model while plunging. What this means is from the moment the controlled character starts plunging to the end of the animation, the character model needs to come into contact with the enemy model. This means that trigger consistency is directly affected by enemy model size as bigger models have a bigger area to collide with.

The simplest way to achieve a single Plunge Collision is to make contact with the enemy model before jumping. For the case of Plunge Spamming which has become more accessible with Xianyun, players will need to use Plunge cancels. These cancels allow the player to trigger a subsequent plunge immediately after the initial plunge. They are done by dash jumping in the direction of the enemy model, which minimizes any distance that previous inputs might have created between the Character and Enemy, in turn maximizing the number of Collisions.

**Weapons that can trigger Collisions**

All Weapon types are all capable of causing Collisions.

Claymores have the best control when executing Plunge Spams as their successive plunges are not too fast, which is a problem that Swords can face and not too slow either, which is a problem that Polearms face as they have a Plunge end lag animation that cannot be cancelled out of.

**Miscellaneous Factors that can affect consistency**

1. Enemy Size

As mentioned previously the size of the Enemy model directly affects Collision consistency as the larger the model is, the easier it becomes to make contact with it while plunging.

It is possible to trigger Collisions on all Enemies but bigger models such as Ruin Guards and Bosses have much better trigger consistency.

2. Enemy Movement

Some Enemies with more agile attack patterns such as the Consecrated Beasts and Cicin Mages can move out of the radius required to trigger Collision.

3. Movement Speed Buffs

Movement Speed buffs can be obtained from Characters' Talents, Constellations, Anemo Resonance and Weapons. Multiple sources of movement buffs can stack e.g C2 Jean with Anemo Resonance. Movement buffs affect the jump speed of Characters, specifically how long it takes for them to lift off before they plunge. This means that theoretically, Plunge Spamming can be more easily executed.

However, this may not always be good as Movement Speed Buffs also affect the dash jump used to cancel Plunges to enable Plunge Spamming. Players will reach the peak jump height much faster and when combined with a dash cancel, they will have much more forward momentum. The distance in the plunge cancels increase as a result. This increases the chances of Characters using the Enemy model as a footstool, causing them to jump over the enemy model and subsequently Plunging in the wrong direction, missing the Collision entirely.

**Evidence:**

Weapons that can cause Collision  
[YouTube](https://youtu.be/96BVAJsGO54)

Enemy Movement affects Collision (Cicin Mage TPed out of Collision Radius resulting in only Plunge damage being recorded)  
[YouTube](https://youtu.be/q5JYCYc9cNw)

Movement Speed Buffs affect Collision (15% from C2 Jean and 10% from Anemo resonance)  
[YouTube](https://youtu.be/ED0N6hvLhvQ)

**Significance:**  
Better understanding of collisions. Helpful for plunge playstyle accessible through Xianyun.

## Dash-Jump-Plunge

**By:** Hatsuharufag#4291  
**Added:** <Version date="2021-02-04" />  
**Last tested:** <VersionHl date="2021-02-04" />

**Finding:**  
If you dash into enemy and jump at the same time, you can perform a plunging attack. This doesn't work against all enemies. Not all body types of player characters can do it.

**Evidence:**  
[Video](https://www.youtube.com/watch?v=jmRe7FS_T0Q)

**Significance:**  
The only practical significance on this is yet another way to break Fatui Geo Chanter Energy armour without claymore, Geo damage, or Overload reactions;
since plunges do damage to it. Hard staggering an Abyss mage might be another use for this. This move also looks really cool to execute.

## No Dash Dragonstrike

**By:** BowTae#0141 and GottaGoFast#7876  
**Added:** <Version date="2021-10-25" />  
**Last tested:** <VersionHl date="2021-10-25" />  
[Discussion](https://tickets.deeznuts.moe/ticket-archive/attachments_896163835248001034_902207648726908938_transcript-no-dash-dragonstrike.html)

**Finding:**  
You can jump right before the hitlag occurs on certain moves, giving you enough height to plunge. This is similar to Dragonstrike, but does not require dashing first. This is frame rate dependent as for some of the moves listed below, we were only able to do the tech at 30 FPS and not 60 FPS. The list is also not exhaustive and there may have been some that we missed out on.

**Evidence:**  
Qiqi Skill

* [30 FPS](https://youtu.be/zumumTW6Yqc)
* [60 FPS](https://youtu.be/Um1oXMVAAXg)

Beidou Skill

* [30 FPS](https://youtu.be/td9VQrouKh4)
* [60 FPS](https://youtu.be/DiFl5ZQ_rUw)

Raxor Skill

* [30 FPS only](https://youtu.be/OxBj-1oa2SQ)

Keqing Tap Skill Teleport

* [30 FPS](https://youtu.be/SaA45XhNypU)
* [60 FPS with caveats](https://youtu.be/VPZlo9sSqGc)
* [Keqing stays on the ground](https://youtu.be/UPlyT5bJiro)

From many attempts with Keqing at 60fps, the stiletto must be placed ABOVE the ground in order for her to do No Dash DS. Regardless of Stiletto height, Keqing will teleport on the ground with Tap Skill, but the higher Stiletto placement lets Keqing gain height during her jump a couple frames earlier, which is just enough to get a plunge. Keqing can No Dash DS at 30 FPS at any Stiletto height.

**Significance:**  
You are able to do the equivalent of Dragonstrike without needing to spend stamina for these moves. This may also provide better positioning in situations where doing a dash jump would move you too far away from the enemy for the plunge to hit.

## Standing Plunge

**By:** BowTae#0141  
**Added:** <Version date="2021-10-26" />  
**Last tested:** <VersionHl date="2021-10-26" />  
[Discussion](https://tickets.deeznuts.moe/ticket-archive/attachments_886080851354480651_896124791394820106_transcript-standing-plunge.html)

**Finding:**  
Occasionally, tall characters are able to jump high enough on flat ground to plunge or glide. This can be done with all current tall characters (patch 2.1) and does not require any movement speed buffs. Works while in landing, idle, and jogging animation, with no specific frames that guarantee a plunge. Does not work while canceling an attack with jump, as the jump height is lower.

**Evidence:**  
Here's a video of all tall characters as of patch 2.1 doing a flat ground plunge: [YouTube](https://youtu.be/ZuXTD-lDX5M)

Idle plunge: [Imgur](https://imgur.com/JzwCHFt)

Jogging plunge: [YouTube](https://youtu.be/bwq6XVIYKw0)

The exact frames that this works on are either ping related, or outside the player's control.

Here is a video of raiden jumping and eventually plunging: [YouTube](https://youtu.be/33fDqBo-I7U)  
Starting at 0:47, I counted the number of frames Raiden takes between landing and jumping. The plunge happens when Raiden lands for 7 frames before jumping. However, in this clip, I also land for 7 frames and jump four other times, without getting a plunge, so even being frame-perfect does not guarantee a plunge.

Video of variable jump height: [YouTube](https://youtu.be/LglDsm3mX0U)  
Higher jumps happen at 0:11, 1:12, 1:21, 1:35, and 1:50  
I include frame counts for the first few jumps, and then the jumps after the last high jump at 1:50. The high jump happens after 6 frames of landing. I jump 6 frames after landing several times at the beginning of the video, without getting a high jump.  
My ping doesn't seem to fluctuate greatly at the moments these jumps occur.  
While I was unable to get consistent plunes on the same frame, it is possible that this is due to using a Wi-fi connection, resulting in unstable ping.

Possible evidence of consistency with stable ping:  
This is two consecutive plunges done (ignoring the first jump after the plunge, as that is a jump that occurs during an attack animation) with a macro by Reens: [Imgur](https://imgur.com/CaJbT7m)  
They stated that their macro works consistently below 20ms ping, but barely works at all at 30-40ms.  
Unfortunately I wasn't able to get a longer video from them.

**Significance:**  
Theoretical way to get a plunge attack with zero setup required, but most likely too unreliable to have practical uses.

## Switching Plunge

**By:** BowTae#0141  
**Added:** <Version date="2021-10-26" />  
**Last tested:** <VersionHl date="2021-10-26" />  
[Discussion](https://tickets.deeznuts.moe/ticket-archive/attachments_886679130878390322_896124748726149130_transcript-switch-plunge.html)

**Finding:**  
It is possible to jump in the window that occurs before a character switches. Depending on the ping, this window is large enough to gain enough height for the entering character to then jump again and plunge. Confirmed doable at 28ms to 130ms ping so far, but should be possible at higher pings too. Works on PC, console, and mobile.

**Evidence:**  
There are two basic methods to performing a switch plunge:

1/ Press switch, then jump as soon as possible, ideally 1ms later. Jump again immediately when the new character enters the field, and plunge.  
Example: [Imgur](https://imgur.com/aUpxPk0)

2/ Do an action that lets you buffer a switch. Examples include jump, skill, plunge attack, and character switch cooldown. Buffering a switch means inputting the switch before the character finishes their action. The switch does not occur immediately, but instead happens sometime after the character finishes their action. It is possible to jump right before the switch occurs, gaining enough height for the entering character to jump again and plunge.

Empty jump: [Imgur](https://imgur.com/l4CxYj8)  
Plunge attack: [Imgur](https://imgur.com/uoVg569)  
Switch cooldown: [Imgur](https://imgur.com/arv4hoG)

Various Skills:  
[Imgur 1](https://imgur.com/lzqfuLG)  
[Imgur 2](https://imgur.com/b0Kb9Kw)  
[Imgur 3](https://imgur.com/UwWgrFH)  
[Imgur 4](https://imgur.com/xzRsK8E)

Keqing Switch Plunge:  
Keqing's hold Skill allows her to teleport above the ground. If cast slightly above the ground, it is possible to switch characters in midair, allowing for the entering character to jump and plunge.  
[Imgur](https://imgur.com/fpnIttx)

Evidence of 30ms ping switch plunge, courtesy of deaf#0246:
[Imgur](https://imgur.com/TLat2We)

**Significance:**  
Although difficult and network dependent, it makes it possible to do flat ground plunges without needing to attack first, such as with dragonstrike, which can hinder reactions.
