# Pint Patrol

Pint Patrol is a polished React Native brewery discovery app built with Expo. It uses live data from Open Brewery DB and lets users browse breweries by country, region/state/province, and city or discover a random brewery.

## Phase 2 status

Pint Patrol currently includes the complete Search, Results, and Details flow:

- Linked Country, State/Province/Region, and City selectors
- Open Brewery DB search results
- Closed-brewery filtering
- Horizontal brewery `FlatList`
- Previous/next brewery controls and result counter
- Brewery details with address, phone, brewery type, and website
- Random brewery discovery
- Loading, validation, empty, and connection error states
- Expo Vector Icons and responsive Flexbox layouts
- React Navigation stack navigation
- Axios with `async/await`
- Reusable components and a custom API hook

## Project proposal

See [PintPatrolProposal.md](PintPatrolProposal.md) for the Phase 1 proposal, including objectives, target users, user stories, planned screens, technical plan, and development timeline.

## API

[Open Brewery DB](https://www.openbrewerydb.org/) provides the live brewery data. The planned app will let users search by country, state/province/region, and city, browse matching breweries, and view a brewery's details. A "Random Brewery" button will skip the search and open a surprise brewery's details directly.

- [API documentation](https://www.openbrewerydb.org/documentation)
- Base URL: `https://api.openbrewerydb.org/v1`
- Example search: [Breweries in Vancouver, Canada](https://api.openbrewerydb.org/v1/breweries?by_city=vancouver&by_country=canada)

API coverage varies by location. Some region and city combinations may contain no breweries.

## Features

### Brewery Search

Users select a country, then a state/province/region, and finally a city. The app requests live location-specific breweries from Open Brewery DB.

### Brewery Results

The Results screen uses a horizontal `FlatList` to display brewery cards. Users can swipe or use previous/next controls, and open a brewery's full details.

### Brewery Details

The Details screen displays the brewery name, type, address, and phone number. Missing phones are shown as `Unavailable`. If a brewery has a valid website URL, the Website button opens it with React Native `Linking`.

## Contributions

This is a solo project, not a group project.

Jordan Champagne is responsible for the project proposal, design decisions, wireframes, app development, API integration, testing, documentation, repository management, and presentation.

GitHub Copilot and Microsoft Copilot were used as development and drafting assistants. The project author reviewed, directed, tested, and approved the final design, source code, proposal, documentation, and feature scope.

## Screenshots and wireframes

### Search screen design iterations

These are phone-width web captures of the Search screen, not screenshots from Expo Go:

| Dark | Light | Classic |
| --- | --- | --- |
| ![Dark Search screen with centered theme selector](docs/search-dark-centered-controls.png) | ![Light Search screen with centered theme selector](docs/search-light-centered-controls.png) | ![Classic Search screen with centered theme selector](docs/search-classic-centered-controls.png) |

More captures: [Classic with foamy beer icons](docs/search-classic-foamy-mugs.png), [Classic with tulip and stange glasses](docs/search-classic-tulip-stange.png), [Classic with a keg and pint glass](docs/search-classic-keg.png), [earlier Classic](docs/search-classic-earthy.png), [Dark with shaded disabled fields](docs/search-dark-disabled-fields.png), [earlier Dark with contrasting buttons](docs/search-dark-contrasting-buttons.png), [Dark with purple buttons](docs/search-dark-green-lavender.png), [Light with black selector text](docs/search-light-black-select.png), [wireframe-inspired Light](docs/search-light-wireframe.png), and [sky-blue Light](docs/search-light-blue.png).

Design notes:

- The Phase 1 wireframe used "Discover Delightful Draught." The current Search screen uses the clearer "Discover Your Next Brewery" and places the larger Pint Patrol name above the logo.
- Dark originally used green and raspberry buttons. A lavender-button experiment with dark text was rejected after feedback; a later version used two purple buttons. The current version pairs green and purple buttons with white text and a green title.
- Light evolved from a craft-paper look to sky blue and white. After feedback that it lacked contrast, a more vivid sky-blue version was tried. The current Light palette instead draws from the wireframe-inspired design, while Classic uses beer-inspired cream, amber, and brown.
- Light uses black selector values and chevrons for more definition; shaded backgrounds still distinguish unavailable fields.
- Dark uses white selector values and chevrons, with lighter boxes for available fields and darker boxes for unavailable fields instead of fading their text.
- The main header uses a sharp foamy beer icon, while the Classic theme selector uses an outlined variant.
- The app name and tagline use different colors for visual hierarchy. The random action uses a globe and question mark, and the Search footer moves toward the bottom when extra screen space is available.
- The theme selector is centered, with its selected option matching the enlarged Search beer icon. Additional space above the fields and larger action icons improve the Search layout.
- These are ongoing visual experiments, not final approved designs.

### Phase 1 wireframes

The following are design wireframes, not screenshots of implemented screens.

Wireframes created using [Whimsical](https://whimsical.com/).

Planned screen flow: **Brewery Search > Brewery Results > Brewery Details**.

![Pint Patrol wireframes showing the Search, Results, and Details screens with user-flow notes](Wireframes/PintPatrolWireframes.png)

- [Wireframe overview (PDF)](Wireframes/PintPatrolWireframes.pdf)
- [Brewery Search](Wireframes/PintPatrolBrewerySearch.png)
- [Brewery Results](Wireframes/PintPatrolBreweryResults.png)
- [Brewery Details](Wireframes/PintPatrolBreweryDetails.png)

## Project structure

- `App.js` - application root and React Navigation stack
- `index.js` - Expo registration entry point
- `src/screens/` - Search, Results, and Details screens
- `src/components/` - reusable header, selector, card, and navigation controls
- `src/hooks/useApiData.js` - reusable API loading/error state hook
- `src/api/breweryApi.js` - Axios API client and brewery requests

## Technical implementation

- React Native and Expo SDK 58
- React 19
- React Navigation native stack
- Axios with `async/await`
- Open Brewery DB REST API
- `useState`, `useReducer`, and `useEffect`
- Custom `useApiData` hook
- `FlatList`, `Modal`, `Pressable`, and `StyleSheet`
- Expo Vector Icons
- React Native `Linking`
- Flexbox and max-width layouts for responsive presentation

## Visual design

Pint Patrol offers Dark, Light, and Classic theme choices: charcoal with green and purple, wireframe-inspired teal and purple, and beer-inspired cream and amber. Country selector options use bundled flag images for supported countries.

## Testing checklist

Before the final submission, verify the following on Expo Go and the web build:

- Country, region, and city selections load correctly
- Search results and random brewery requests work
- Closed breweries are excluded
- The brewery counter tracks swipes and arrow controls
- View Details navigates to the selected brewery
- Missing phone numbers show `Unavailable`
- Website URLs open correctly
- Missing websites disable the Website button
- Offline and service-error states are understandable
- Back navigation returns to the previous screen
- The app remains usable on small and large phone sizes

## Post-submission portfolio: UNO Q kiosk

After the course submission, Pint Patrol can become a touchscreen brewery-discovery kiosk.

Potential kiosk enhancements include:

- Export the Expo web build and serve it locally on an UNO Q single-board computer
- Launch Chromium in kiosk mode with a 3D-printed touchscreen enclosure
- Add a full-screen attract or idle screen
- Add an inactivity timeout that returns from Details or Results to Search
- Increase button and touch target sizes for kiosk use
- Add a dedicated "Surprise Me" random-brewery mode
- Generate and display a QR code for the selected brewery website

The kiosk expansion will remain separate from the Phase 2 course deadline. Course grade verification and final submission remain the priority.

## Run the app

Open a terminal (such as PowerShell). Navigate to the Pint Patrol project folder, then run these commands to start the app in Expo Go:

```
npm install
npx expo start
```

When the QR code appears, open the project in Expo Go. Keep your phone and computer on the same Wi-Fi network.

## Troubleshooting

If `npm` or `npx` is not recognized, install Node.js LTS, close and reopen the terminal, then try again.

If Expo Go cannot connect, confirm your phone and computer are on the same Wi-Fi network. Expo normally selects the local network automatically; if needed, stop the server with `Ctrl+C` and force LAN mode:

```
npx expo start --lan
```

For an Android phone, USB can be another option if Wi-Fi is unreliable. This requires USB debugging and Android Platform-Tools (`adb`). Connect the phone, approve the USB debugging prompt, stop the Expo server with `Ctrl+C`, then run:

```
adb devices
adb reverse tcp:8081 tcp:8081
npx expo start --localhost
```

On some Samsung Galaxy phones, Auto Blocker can block USB commands. If ADB cannot connect, open **Settings > Security and privacy > Auto Blocker** and long-press Auto Blocker to open its settings. Enable **Turn on automatically** if you want it to turn back on 30 minutes after you turn it off; otherwise, it stays off.

Press `a` in the Expo terminal to open the app on the connected phone. Optionally, run `scrcpy` in another terminal to mirror and control the phone while testing; it does not replace Expo or `adb`.

If Expo Go shows stale code or the bundle seems stuck, stop the server with `Ctrl+C`, then restart Expo and clear Metro's cache:

```
npx expo start --clear
```

This rebuilds the cache; it does not delete project files or phone data.

If Expo says the port is already in use, another development server may still be running. Stop it with `Ctrl+C` in its terminal if you no longer need it, or start Expo on a different port:

```
npx expo start --port 8082
```

Expo normally uses port `8081`. You can also choose another available port, such as `8002`. Scan the new QR code after restarting, since the connection address has changed.

For Android USB testing, the forwarded port must match Expo's port. For example, with port `8082`, run `adb reverse tcp:8082 tcp:8082` before starting `npx expo start --localhost --port 8082`.

## More help

If the steps above do not resolve the issue, see:

- [Expo Go setup](https://docs.expo.dev/get-started/start-developing/)
- [Expo troubleshooting](https://docs.expo.dev/troubleshooting/overview/)
- [Android Platform-Tools installation (`adb`)](https://developer.android.com/tools/releases/platform-tools)

## Optional: Record an Android demo

With scrcpy installed and your Android phone connected through USB debugging, run this in another terminal to mirror and record the phone:

```
scrcpy --record=pint-patrol-demo.mp4
```

Press `Ctrl+C` in that terminal to stop recording. The MP4 is saved in the terminal's current folder. This does not record your computer's microphone; record presentation narration separately.

- [Official scrcpy setup and usage](https://github.com/Genymobile/scrcpy)
- [scrcpy recording options](https://github.com/Genymobile/scrcpy/blob/master/doc/recording.md)

### Alternative: Record with Microsoft Teams

For a demo with microphone narration:

1. In Teams, open **Calendar**, select **Meet now**, and join the meeting by yourself. The button's location may vary by Teams version.
2. Open the app on your phone and mirror it with scrcpy.
3. Share the scrcpy window in the meeting and turn on your microphone.
4. Start the Teams recording, then demonstrate and explain the app.
5. Stop recording when finished. Once Teams finishes processing it, check playback and download the recording if your account permits it.

Recording availability and download permissions depend on your account and meeting policy. Make a short test recording first to confirm the app screen and narration are captured. Share only the app window and hide phone notifications to avoid recording unrelated information.
