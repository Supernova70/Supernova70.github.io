---
title: "RideX: BLE Navigation App for Hero Bikes"
badge: Android · BLE
date: 2026-06-25
updated: 2026-11-22
tags: [android, react-native, ble, reverse-engineering, motorcycle]
description: I reverse-engineered the Bluetooth navigation protocol on my Hero Xtreme 125R and built an Android app that sends turn cues to the cluster, works with Google Maps, and records rides.
repo: https://github.com/Supernova70/Ridex-release
outline: [2, 3]
---

# RideX: BLE Navigation App for Hero Bikes

My Hero Xtreme 125R already had a turn-by-turn display built into the instrument cluster. I wanted to use it with navigation I could control. The first version of RideX was a Bluetooth experiment to see if I could put a single arrow on that display. I turned it into an Android app with its own route planner, a bridge for Google Maps, and a GPS ride logger.

I worked on the project end to end, from capturing traffic on my own bike to building the React Native app, integrating Android's notification and location services, and packaging the test APK.

[View the Android test build](https://github.com/Supernova70/Ridex-release/releases/latest)

## Connecting to the bike

The dashboard shows the connection state and gives me quick access to navigation and recent rides. The scan screen looks for the cluster over BLE. Once connected, RideX can start feeding navigation updates to the display. There's also a virtual bike mode that lets me check the app's screens and navigation state without powering up the motorcycle.

<div class="ridex-screens">
  <figure>
    <a href="/projects/ridex/dashboard.webp"><img src="/projects/ridex/dashboard.webp" alt="RideX dashboard showing the Xtreme 125R, bike connection shortcuts, and recent rides" width="695" height="1550" loading="lazy" decoding="async"></a>
    <figcaption>Dashboard and recent rides</figcaption>
  </figure>
  <figure>
    <a href="/projects/ridex/bluetooth.webp"><img src="/projects/ridex/bluetooth.webp" alt="Bluetooth scan screen searching for the instrument cluster" width="695" height="1550" loading="lazy" decoding="async"></a>
    <figcaption>BLE scan and connection setup</figcaption>
  </figure>
</div>

## Planning a route in RideX

I can search for a destination or drop a pin on the map, compare available routes, and preview the distance and ETA before starting. I use MapLibre for the map, Ola Maps for place search and directions, and Photon and OSRM as search and routing fallbacks.

During navigation the phone tracks where I am along the route and advances through its steps. The screen shows the route, upcoming maneuver, and remaining distance. The same maneuver state drives the arrow on the cluster. The captures below show the controls from a live phone session, with the map and destination hidden for privacy.

<div class="ridex-screens">
  <figure>
    <a href="/projects/ridex/search.webp"><img src="/projects/ridex/search.webp" alt="Empty destination search screen with saved place shortcuts and a drop-pin option" width="695" height="1550" loading="lazy" decoding="async"></a>
    <figcaption>Destination search and pin drop</figcaption>
  </figure>
  <figure>
    <a href="/projects/ridex/route-preview.webp"><img src="/projects/ridex/route-preview.webp" alt="Route options panel showing a 0.6 km route, estimated arrival, and the Start navigation button" width="695" height="1550" loading="lazy" decoding="async"></a>
    <figcaption>Route options and ETA</figcaption>
  </figure>
  <figure>
    <a href="/projects/ridex/navigation.webp"><img src="/projects/ridex/navigation.webp" alt="Active maneuver panel showing the next arrow, 24 m to the turn, and ETA" width="695" height="1550" loading="lazy" decoding="async"></a>
    <figcaption>Turn instructions and trip progress</figcaption>
  </figure>
</div>

## Using Google Maps on the same cluster

I also wanted to keep using Google Maps on routes I already had saved. On Android, RideX can read the active Google Maps navigation notification after I grant notification access. I start a bridge ride in RideX and navigate in Google Maps as usual. The bridge turns incoming notifications into the same kind of cue that in-app navigation sends to the bike.

I initially relied on notification text. That gets tricky when the language changes or a street name contains a word that looks like an instruction. The bridge now considers the maneuver icon along with the notification data. It parses distance and arrival time separately and uses text fallback when it can identify an explicit instruction. The UI distinguishes a bridge waiting for its first instruction from one receiving updates it can't decode.

When a maneuver expires, the bridge suspends its BLE updates so the last arrow doesn't keep being sent. GPS logging can continue while the bridge waits, and a fresh cue can resume cluster updates.

<div class="ridex-screens">
  <figure>
    <a href="/projects/ridex/bridge-access.webp"><img src="/projects/ridex/bridge-access.webp" alt="RideX confirms Android notification access is enabled" width="695" height="1550" loading="lazy" decoding="async"></a>
    <figcaption>Notification access setup</figcaption>
  </figure>
  <figure>
    <a href="/projects/ridex/bridge.webp"><img src="/projects/ridex/bridge.webp" alt="Google Maps bridge ready screen with start controls and permission checklist" width="695" height="1550" loading="lazy" decoding="async"></a>
    <figcaption>Google Maps bridge controls</figcaption>
  </figure>
  <figure>
    <a href="/projects/ridex/background.webp"><img src="/projects/ridex/background.webp" alt="RideX setup screen explaining Android battery settings for background activity" width="695" height="1550" loading="lazy" decoding="async"></a>
    <figcaption>Android background setup</figcaption>
  </figure>
</div>

## Recording and reviewing rides

On familiar roads I can pick Record Only and use RideX as a GPS logger. The Rides tab shows weekly distance and saved rides. Opening a ride brings up its route and trip stats, including duration, average speed, and top speed.

An early pocket test exposed a problem the map screen hid. A ride that lasted 3 minutes and 44 seconds saved just one GPS point. The recorder was using a foreground-only location watcher. I moved it into an Android foreground location service so it could get GPS updates with the screen locked.

The recorder filters poor fixes and keeps long gaps as breaks in the trace. As points arrive, it checkpoints new samples into SQLite. If the process dies, reopening the app can recover the committed points as an interrupted ride. The recovery test on my phone saved three points from a deliberately interrupted recording.

<div class="ridex-screens">
  <figure>
    <a href="/projects/ridex/ride-history.webp"><img src="/projects/ridex/ride-history.webp" alt="Rides overview with total distance, ride count, total time, and weekly distance chart" width="695" height="1550" loading="lazy" decoding="async"></a>
    <figcaption>Ride totals and weekly activity</figcaption>
  </figure>
  <figure>
    <a href="/projects/ridex/ride-list.webp"><img src="/projects/ridex/ride-list.webp" alt="List of saved and interrupted rides with duration and distance" width="695" height="1550" loading="lazy" decoding="async"></a>
    <figcaption>Saved rides and recovered recordings</figcaption>
  </figure>
  <figure>
    <a href="/projects/ridex/ride-detail.webp"><img src="/projects/ridex/ride-detail.webp" alt="Ride details showing distance, duration, average and maximum speed, navigation source, and GPS point count" width="695" height="1550" loading="lazy" decoding="async"></a>
    <figcaption>Ride detail and GPS point count</figcaption>
  </figure>
</div>

## Getting the cluster protocol right

I started with an Android Bluetooth HCI capture from a 22-minute commute. A bug in my parser sent me looking for a custom Classic Bluetooth channel. A second look at the raw traffic showed standard BLE GATT. I used nRF Connect to try the navigation payload directly on my own cluster and confirm the arrows on the display.

I also had the meaning of two fields wrong in my first notes. One looked like speed and the other looked like heading. A later test made the meaning clear when the cluster displayed a U-turn, 500 m to the maneuver, and an ETA of 6:24 p.m. That result is what I used for the distance and ETA encoder in RideX.

Both navigation sources feed the same TypeScript encoder. The BLE layer uses `react-native-ble-plx` and refreshes the active cue on a configurable interval, 800 ms by default. A new cue can trigger an immediate write, and a single in-flight write guard keeps bursts of notifications from forming a queue of old instructions.

[Read the original Bluetooth write-up](/blog/reverse-engineering-ble)

## Testing and Android distribution

I tested the protocol on my Xtreme 125R and used virtual bike mode to exercise the app on my phone independently of the cluster. I added regression tests for notification parsing, maneuver icons, bridge lifecycle, ride recording, and the updater. On my Android phone I checked that location updates could reach the foreground service with the screen off and that an interrupted ride could recover saved samples on reopen. Compatibility with other Hero clusters and sustained Google Maps bridge operation across Android devices remain open.

I built the app with React Native, Expo, and TypeScript, and wrote a Kotlin module to handle APK updates. It checks the release's SHA-256 digest and compares the APK's signing certificate with the installed app before handing it to Android's installer. The published release is a test-signed APK for ARM64 phones running Android 7 or later.

<div class="ridex-screens">
  <figure>
    <a href="/projects/ridex/updater.webp"><img src="/projects/ridex/updater.webp" alt="Settings screen showing the app update panel and its up-to-date status" width="695" height="1550" loading="lazy" decoding="async"></a>
    <figcaption>In-app APK update check</figcaption>
  </figure>
</div>

<style scoped>
.ridex-screens {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 155px), 1fr));
  gap: 16px;
  max-width: 640px;
  margin: 24px 0 32px;
}

.ridex-screens figure {
  margin: 0;
  width: 100%;
  max-width: 300px;
}

.ridex-screens img {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
}

.ridex-screens figcaption {
  margin-top: 8px;
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
  text-align: center;
}

@media (max-width: 419px) {
  .ridex-screens {
    grid-template-columns: minmax(0, 300px);
    justify-content: center;
    gap: 24px;
  }
}
</style>
