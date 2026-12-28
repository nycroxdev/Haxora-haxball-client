<div align="center">

<img src="docs/site/icon-192.png" width="88" height="88" alt="Haxora logo" />

# Haxora

**A free HaxBall client for Windows.**<br />
HaxBall in its own window, with an adjustable frame rate, automatic match recording, clips, a leaderboard and bot training.

**English** · [Türkçe](README.tr.md)

[![Latest release](https://img.shields.io/github/v/release/nycroxdev/Haxora-haxball-client?label=release&style=flat-square&labelColor=173247&color=4f8fbd)](https://github.com/nycroxdev/Haxora-haxball-client/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/nycroxdev/Haxora-haxball-client/total?label=downloads&style=flat-square&labelColor=173247&color=4f8fbd)](https://github.com/nycroxdev/Haxora-haxball-client/releases)
[![Windows 10 and 11, 64-bit](https://img.shields.io/badge/Windows-10%20%2F%2011%20x64-4f8fbd?style=flat-square&labelColor=173247)](#install)

**[Download for Windows](https://github.com/nycroxdev/Haxora-haxball-client/releases/latest/download/Haxora-Setup.exe)** · [Portable ZIP](https://github.com/nycroxdev/Haxora-haxball-client/releases/latest/download/Haxora.zip) · [Website](https://nycroxdev.github.io/Haxora-haxball-client/en/) · [Report a problem](https://github.com/nycroxdev/Haxora-haxball-client/issues)

<img src="docs/site/shots/rooms-en.webp" width="900" alt="Haxora room list with search, occupancy, distance, favourites and a performance summary" />

</div>

## What is it?

Haxora opens [HaxBall](https://www.haxball.com/play) in its own window instead of a browser tab. You join the same rooms and play the same people. It’s free, has no ads, and you don’t need an account to play.

## Features

| | |
| :--- | :--- |
| **Frame rate** | Match your display or remove the limit. The game doesn’t slow down when the window is in the background. |
| **Room list** | Search by name or paste a room link into the same box. Favourites, your last room, and auto-join for full rooms. |
| **Match Center** | Records your matches and keeps the last 5 by default. Jump to goals, then check possession, shots, xG, passes and saves. Opens any `.hbr2` file. |
| **Clips** | Press `R` in a match to keep the last 15 seconds. Trim it, share it with a code or download it as a WebM video. |
| **Training** | Keeper and press bots, a tactics board, a scenario studio, your own `.hbs` maps, and co-op sessions. |
| **Pitch styling** | 18 scoreboards, 8 stadiums, 8 ball skins, a minimap, team colours, goal effects, dark and light themes. |
| **Leaderboard** | Weekly, monthly and all-time rankings, player profiles, levels and 37 achievements. |
| **Friends** | See who is online and in which room, join them, and message them without leaving the match. |
| **Local mute** | Hides a player’s messages on your screen only, even in rooms that relay chat through a bot. |
| **Integrations** | Spotify controls and Discord Rich Presence. |

Every feature is explained with screenshots on the [features page](https://nycroxdev.github.io/Haxora-haxball-client/en/features/).

## Screenshots

| Match Center | In-room lobby |
| :---: | :---: |
| <img src="docs/site/shots/match-center-en.webp" alt="HaxBall replay playing in Haxora Match Center with goal markers" /> | <img src="docs/site/shots/lobby-en.webp" alt="Haxora in-room lobby with teams, match settings and pitch styling" /> |
| **Training** | **Leaderboard** |
| <img src="docs/site/shots/training-en.webp" alt="Haxora training against the keeper bot" /> | <img src="docs/site/shots/leaderboard-en.webp" alt="Haxora player leaderboard" /> |

## Install

You need 64-bit **Windows 10 or 11**.

1. Download [`Haxora-Setup.exe`](https://github.com/nycroxdev/Haxora-haxball-client/releases/latest/download/Haxora-Setup.exe) and run it. If you’d rather not install, extract [`Haxora.zip`](https://github.com/nycroxdev/Haxora-haxball-client/releases/latest/download/Haxora.zip) and run `Haxora.exe`.
2. Pick your language and player name.
3. Join a room from the list.

> [!NOTE]
> If Windows says it “protected your PC”, click **More info**, then **Run anyway**. The warning appears because Haxora has no paid code-signing certificate. Only download it from this repository’s [Releases](https://github.com/nycroxdev/Haxora-haxball-client/releases) page.

<details>
<summary>Verify your download</summary>
<br />

Each release lists the SHA-256 hash of both files. Calculate yours in PowerShell and compare:

```powershell
Get-FileHash .\Haxora-Setup.exe -Algorithm SHA256
```

</details>

## Shortcuts

| Where | Key | Action |
| :--- | :--- | :--- |
| Match | `R` | Save the last 15 seconds as a clip (key and length can be changed) |
| Match | `F8` | Frame time and network measurements |
| Anywhere | `F11` | Full screen |
| Training | `F` / `G` / `R` | Centre the ball / bring it to you / reset positions |
| Clips | `Space` / `Z` / `←` `→` | Play or pause / slow motion / skip 2 seconds |

## Guides

- [How to get more FPS in HaxBall](https://nycroxdev.github.io/Haxora-haxball-client/en/haxball-fps-boost/)
- [How to watch HaxBall replays (.hbr2) and make clips](https://nycroxdev.github.io/Haxora-haxball-client/en/haxball-replays/)

## Questions

**Can I play with people who use the browser version?**<br />
Yes. Haxora connects to the same HaxBall rooms.

**What is the account for?**<br />
Friends, private messages, settings sync and publishing clips. You don’t need one to play.

**What data does it send?**<br />
After a match it sends an anonymous smoothness summary: stutter count, frame rate mode and hardware class, with no name, account or room. Turn it off under *Settings › Performance*. Recordings stay on your computer unless you share them.

**Is there a Mac or Linux version?**<br />
Not at the moment.

## Feedback

[Open an issue](https://github.com/nycroxdev/Haxora-haxball-client/issues) with your Haxora version, the steps that cause the problem, and a screenshot or recording if you have one.

---

<sub>Haxora is an independent project with no official affiliation with HaxBall. Built on [node-haxball](https://github.com/wxyz-abcd/node-haxball). Made by [nycrox](https://github.com/nycroxdev).</sub>
