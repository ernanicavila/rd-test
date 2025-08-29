// getRecommendations.js

const getRecommendations = (
  formData = {
    selectedPreferences: [],
    selectedFeatures: [],
    selectedRecommendationType: '',
  },
  products
) => {
  if (!products?.length) return [];

  const preferences = new Set(formData?.selectedPreferences || []);
  const features = new Set(formData?.selectedFeatures || []);
  const singleRecomendation = formData?.selectedRecommendationType === 'SingleProduct';

  if (preferences.size === 0 && features.size === 0) return [];

  const scored = [];
  for (let i = 0; i < products.length; i++) {
    const item = products[i];
    const itemPrefs = item.preferences ? item.preferences : [];
    const itemFeats = item.features ? item.features : [];

    let s = 0;
    for (let j = 0; j < itemPrefs.length; j++) if (preferences.has(itemPrefs[j])) s++;
    for (let k = 0; k < itemFeats.length; k++) if (features.has(itemFeats[k])) s++;

    if (s > 0) scored.push({ item, s, i });
  }

  if (scored.length === 0) return [];

  scored.sort((a, b) => b.s - a.s || b.i - a.i);

  const ranked = scored.map(({ item }) => item);
  
  return singleRecomendation ? ranked.slice(0, 1) : ranked;
};

export default { getRecommendations };
