# Eco-Tech – Code for a Greener Future

A small website about cars, transport and CO2, with a calculator that estimates your yearly travel emissions and gives you three ideas to reduce them.

School project for our English class, unit "Eco-guilt". Made by **Mendim and Leart** (Pair 4, topic: cars and transport).

## What is on the page

- **The problem:** why transport matters, in the EU and in Kosovo
- **The world in 2050:** two possible futures
- **Our tool:** the CO2 travel calculator
- **Sources:** where our facts and numbers come from

The landscape around the page reacts to your result. A high result brings more traffic, more CO2 and a dirty sky.

## How to run it

1. Download or clone this repository.
2. Double-click `index.html`.

There is nothing to install. The page works without internet; only the source links need it. It looks best in a recent version of Chrome or Edge.

## How the calculator works

For car, city bus and intercity travel:

```
km per week × emission factor × 52 = kg of CO2 per year
```

- Car emissions are divided by the number of people in the car.
- Each short flight counts as 1,120 km, about the distance from Prishtina to Zurich.
- The total is compared with the EU average for transport: 1,718 kg per person per year (2023).

| Level | Yearly result |
|---|---|
| Low | Less than half of the EU average |
| Medium | From half of the average up to the average |
| High | More than the average |

The three tips depend on your biggest source of CO2. There is a longer explanation in [HOW-IT-WORKS.md](HOW-IT-WORKS.md).

## Files

| File | What is in it |
|---|---|
| `index.html` | The texts, the form and the drawings (SVG) |
| `style.css` | Colours, layout and animations |
| `calculator.js` | The emission factors and the calculation |
| `content.js` | The tips and the level texts |
| `HOW-IT-WORKS.md` | A simple explanation, with questions and answers about the code |

Built with plain HTML, CSS and JavaScript. No frameworks or libraries.

## Accessibility

- A "Pause" button stops the moving pictures.
- The animations stay still if your device is set to reduce motion.
- The layout works on phones, laptops and projectors.

## Limits

The result is an estimate, not an exact measurement.

- The emission factors are UK averages, so real trips in Kosovo can be different.
- The result for electric cars is too low for Kosovo, because most of our electricity comes from coal.
- The EU average includes lorries and vans, but not international flights.
- The limits for low, medium and high are our own choice.

## Sources

- **Emission factors:** [UK government (DESNZ), conversion factors 2026](https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2026)
- **EU average:** [Our World in Data, CO2 emissions from transport per person](https://ourworldindata.org/grapher/per-capita-co2-transport)
- **Transport in the EU:** [European Environment Agency, Sustainability of Europe's mobility systems 2026](https://www.eea.europa.eu/en/analysis/publications/sustainability-of-europes-mobility-systems-2026/climate)
- **Cars in Kosovo:** [World Bank, Kosovo: A Future of Green Transport and Clean Air](https://documents1.worldbank.org/curated/en/272811563348191164/pdf/Kosovo-A-Future-of-Green-Transport-and-Clean-Air.pdf)
- **Electricity in Kosovo:** [bne IntelliNews, Europe's most coal-dependent country Kosovo turns to renewables](https://www.intellinews.com/europe-s-most-coal-dependent-country-kosovo-turns-to-renewables-308274/)
