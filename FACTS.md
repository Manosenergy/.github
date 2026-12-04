# MANOS Energy: facts

Last verified: 2026-12-04. Single source of truth for public facts about MANOS Energy, generated from `tools/facts-source.json` by `tools/build-facts.mjs`. The facts come from the website's [llms.txt](https://www.manosenergy.com/llms.txt) and its [Business view](https://www.manosenergy.com/business/) (the four verbs and the device classes are from /business/; the company details are in the [Imprint](https://www.manosenergy.com/imprint-en.html)). Machine-readable copy: [facts.json](facts.json). When this file and the website differ, the website is correct and this file is out of date.

## Company

- Name: MANOS Energy (legal name: MANOS Energy GmbH)
- Location: Unterhaching near Munich, Germany
- What it does: Builds software that connects, monitors, optimises and maintains solar and storage assets.

## The four verbs

- **Connect:** Inverters, batteries, meters, chargers, heat pumps and loggers report into one data model.
- **Monitor:** Every site live, with real-time alarms and push notifications.
- **Optimise:** Generation, storage and load read together, so energy is used when it is cheapest and cleanest.
- **Maintain:** Work orders, materials and service history in the same place as the alarm.

Source: [Business view](https://www.manosenergy.com/business/)

## Device classes

Inverters, Batteries, Meters, EV chargers, Heat pumps, Data loggers. Device classes, not a brand list. Your specific models are checked in the first conversation.

Source: [Business view](https://www.manosenergy.com/business/)

## Who MANOS works with

- Installers and EPCs
- Device manufacturers (OEMs)
- Commercial and industrial owners and operators
- Distributors

Source: [llms.txt](https://www.manosenergy.com/llms.txt)

## Products

- **UniEnergy** (for energy businesses; iOS, available on the App Store): Monitoring of PV and storage sites and devices, O&M, material management, real-time alarms. [UniEnergy on the App Store](https://apps.apple.com/app/unienergy/id6749041620)
- **Energy Ease** (for homes; iOS, available on the App Store): Solar, battery and consumption in real time, smart control with dynamic electricity tariffs, reports. [Energy Ease on the App Store](https://apps.apple.com/app/energy-ease/id6456747792)

Source: [llms.txt](https://www.manosenergy.com/llms.txt)

## Not published

MANOS Energy does not publish prices, customer names or performance figures. Partnership terms are agreed in a conversation.

## Website language

English; a German version will follow.

## Official links

- [MANOS Energy website (Daybreak: one day over one rooftop, told as a scroll film)](https://www.manosenergy.com/)
- [Business view: what MANOS does, for whom, how a partnership starts](https://www.manosenergy.com/business/)
- [Playground: a simulated fleet of solar, storage and charging sites to run for one day in the browser](https://www.manosenergy.com/playground/)
- [Imprint (company details)](https://www.manosenergy.com/imprint-en.html)
- [llms.txt: short machine-readable summary of the website](https://www.manosenergy.com/llms.txt)
- [llms-full.txt: full text summary of the website](https://www.manosenergy.com/llms-full.txt)
- [MANOS Energy on GitHub](https://github.com/Manosenergy)

## How to update

Change the fact on the website first. Then edit `tools/facts-source.json`, set `last_verified`, run `node tools/build-facts.mjs` and commit all generated files in the same pull request. `node tools/build-facts.mjs --check` fails when they drift. Never add numbers, customer names, forecasts or anything about ownership.
