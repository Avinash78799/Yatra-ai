/**
 * YatraAI — Seasonal Weather forecaster service
 * Generates highly realistic climate stats and packing tips for Indian states
 * dynamically based on the current calendar month and geographical profiles.
 */

const stateProfiles = {
  // Mountainous Cold regions
  mountain: ['himachal-pradesh', 'uttarakhand', 'jammu-and-kashmir', 'ladakh', 'sikkim', 'arunachal-pradesh'],
  // Tropical Coastal/Beach regions
  tropical: ['goa', 'kerala', 'tamil-nadu', 'karnataka', 'maharashtra', 'andhra-pradesh', 'odisha', 'puducherry', 'lakshadweep', 'andaman-and-nicobar'],
  // Desert/Arid regions
  desert: ['rajasthan', 'gujarat'],
};

export function getWeatherForState(stateId, stateName = '') {
  const date = new Date();
  const monthIndex = date.getMonth(); // 0 = Jan, 11 = Dec
  const monthName = date.toLocaleString('default', { month: 'long' });

  // Categorize state geographical profile
  let profile = 'general';
  if (stateProfiles.mountain.includes(stateId)) {
    profile = 'mountain';
  } else if (stateProfiles.tropical.includes(stateId)) {
    profile = 'tropical';
  } else if (stateProfiles.desert.includes(stateId)) {
    profile = 'desert';
  }

  // Determine season based on month
  let season = 'pleasant'; // 'winter', 'summer', 'monsoon', 'pleasant'
  if (monthIndex === 11 || monthIndex === 0 || monthIndex === 1) {
    season = 'winter';
  } else if (monthIndex >= 2 && monthIndex <= 4) {
    season = 'summer';
  } else if (monthIndex >= 5 && monthIndex <= 8) {
    season = 'monsoon';
  }

  // Define weather recommendation matrix
  const weatherMatrix = {
    mountain: {
      winter: {
        temp: '-3°C to 8°C',
        status: 'snowy',
        label: 'Heavy Snowfall',
        desc: 'Sub-zero temperatures and snow blocking high passes.',
        tips: '🚨 Carry heavy thermals, woolen gloves, puffer jackets, and snow boots.',
      },
      summer: {
        temp: '14°C to 24°C',
        status: 'sunny',
        label: 'Mild & Sunny',
        desc: 'Clear blue skies and pleasant mountain breezes.',
        tips: '🥾 Light sweaters, windcheaters, trekking shoes, and sunglasses.',
      },
      monsoon: {
        temp: '10°C to 18°C',
        status: 'rainy',
        label: 'Foggy & Wet',
        desc: 'Frequent light showers, heavy mist, and landslide warnings.',
        tips: '☔ Rainproof jackets, waterproof backpacks, umbrella, and mosquito spray.',
      },
      pleasant: {
        temp: '6°C to 16°C',
        status: 'cloudy',
        label: 'Crisp Autumn',
        desc: 'Crisp chilly winds and highly clear mountain peaks view.',
        tips: '🧣 Layers, light jackets, thermal innerwear, and lip balm.',
      }
    },
    tropical: {
      winter: {
        temp: '22°C to 31°C',
        status: 'sunny',
        label: 'Dry & Pleasant',
        desc: 'Perfect beach weather with warm days and mild breezes.',
        tips: '🕶️ Sunglasses, sunscreen, light cotton tees, shorts, and flip-flops.',
      },
      summer: {
        temp: '28°C to 36°C',
        status: 'sunny',
        label: 'Hot & Humid',
        desc: 'Intense summer sun and high humidity. Cool evening sea breezes.',
        tips: '🧴 High SPF sunscreen, loose linens, hydrated water bottle, and hats.',
      },
      monsoon: {
        temp: '24°C to 28°C',
        status: 'rainy',
        label: 'Tropical Monsoon',
        desc: 'Torrential monsoons, lush green scenery, high humidity.',
        tips: '🌧️ Quick-dry clothes, sandals, waterproof casing, and strong umbrellas.',
      },
      pleasant: {
        temp: '25°C to 32°C',
        status: 'cloudy',
        label: 'Mildly Humid',
        desc: 'Slightly overcast with occasional warm coastal winds.',
        tips: '👕 Breathable cotton wear, comfortable walking shoes, sunscreen.',
      }
    },
    desert: {
      winter: {
        temp: '9°C to 24°C',
        status: 'sunny',
        label: 'Chilly Desert Nights',
        desc: 'Warm sun for sightseeing but temperatures plummet after sunset.',
        tips: '🧥 Warm shawl, light sweaters, thick jacket for desert camp nights.',
      },
      summer: {
        temp: '32°C to 45°C',
        status: 'sunny',
        label: 'Scorching Desert Sun',
        desc: 'Extremely dry, hot desert winds (known as Loo). Avoid midday sun.',
        tips: '🧢 Full-sleeve cottons (to prevent sunburn), hydration salts, sunglasses.',
      },
      monsoon: {
        temp: '27°C to 35°C',
        status: 'cloudy',
        label: 'Humid & Overcast',
        desc: 'Very sparse showers but humidity is high.',
        tips: '🧴 Sunscreen, mosquito repellent, breathable cottons.',
      },
      pleasant: {
        temp: '18°C to 30°C',
        status: 'sunny',
        label: 'Mild & Sunny',
        desc: 'Pleasant temperature, highly ideal for fort sightseeing.',
        tips: '👟 Comfortable walking shoes, caps, sunglasses, and camera gear.',
      }
    },
    general: {
      winter: {
        temp: '15°C to 26°C',
        status: 'sunny',
        label: 'Cool & Dry',
        desc: 'Clear weather and comfortable conditions for city walks.',
        tips: '🧥 Light cardigans or hoodies, comfortable travel walking shoes.',
      },
      summer: {
        temp: '28°C to 41°C',
        status: 'sunny',
        label: 'Intense Heat',
        desc: 'Hot summer conditions across mainland plains.',
        tips: '🥤 Plenty of fluids, loose light-colored garments, hats.',
      },
      monsoon: {
        temp: '25°C to 30°C',
        status: 'rainy',
        label: 'Frequent Showers',
        desc: 'Overcast skies and high precipitation.',
        tips: '☔ Umbrella, water-resistant shoes, mosquito creams.',
      },
      pleasant: {
        temp: '20°C to 29°C',
        status: 'sunny',
        label: 'Clear Skies',
        desc: 'Pleasant transition month with clear weather.',
        tips: '👟 General comfortable cottonwear, shades, and camera.',
      }
    }
  };

  const currentForecast = weatherMatrix[profile][season];

  return {
    month: monthName,
    ...currentForecast
  };
}
