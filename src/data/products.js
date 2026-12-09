import { img } from './images';
// DEMO DATA: replace with real, label-approved product information before publishing.
const NOTE = 'Demo content. Refer to the approved product label for composition, dosage and safety instructions.';
const mk = (id, name, category, formulation, short, image, crops, targets, pack) => ({
  id, slug: id, name, category, formulation, short, image,
  composition: 'Active ingredient and strength: to be updated from the approved label.',
  crops, targets,
  usage: NOTE,
  packaging: pack,
  specs: { Formulation: formulation, 'Shelf life': 'As per label', Storage: 'Cool, dry place away from food and feed', 'Registration details': 'To be updated' },
});
export const products = [
  mk('guardline-ec', 'Guardline EC', 'insecticides', 'Emulsifiable Concentrate', 'Demo broad-spectrum insecticide for sucking and chewing pests.', img.leaves, ['Cotton', 'Chilli', 'Rice'], ['Sucking pests', 'Leaf feeders'], ['100 ml', '250 ml', '1 L']),
  mk('shieldmax-sc', 'Shieldmax SC', 'insecticides', 'Suspension Concentrate', 'Demo suspension concentrate for stem and fruit borers.', img.field2, ['Rice', 'Maize', 'Vegetables'], ['Stem borers', 'Fruit borers'], ['250 ml', '500 ml']),
  mk('cleanfield-herb', 'Cleanfield SL', 'herbicides', 'Soluble Liquid', 'Demo herbicide for weed management in row crops.', img.wheat, ['Wheat', 'Maize'], ['Broadleaf weeds', 'Grasses'], ['500 ml', '1 L', '5 L']),
  mk('weedstop-ec', 'Weedstop EC', 'herbicides', 'Emulsifiable Concentrate', 'Demo pre-emergence herbicide for early weed control.', img.tractor, ['Soybean', 'Groundnut'], ['Annual weeds'], ['500 ml', '1 L']),
  mk('fungicure-wp', 'Fungicure WP', 'fungicides', 'Wettable Powder', 'Demo protectant fungicide for foliar diseases.', img.greenhouse, ['Grapes', 'Tomato', 'Potato'], ['Blights', 'Downy mildew'], ['100 g', '250 g', '1 kg']),
  mk('leafsafe-sc', 'Leafsafe SC', 'fungicides', 'Suspension Concentrate', 'Demo systemic fungicide for rust and leaf spot.', img.leaves, ['Wheat', 'Rice', 'Groundnut'], ['Rusts', 'Leaf spots'], ['250 ml', '500 ml']),
  mk('growwell-pgr', 'Growwell PGR', 'plant-growth-regulators', 'Soluble Liquid', 'Demo plant growth regulator to support flowering and fruit set.', img.seedling, ['Cotton', 'Tomato', 'Chilli'], ['Flower drop', 'Fruit set'], ['100 ml', '250 ml']),
  mk('rootvigor-pgr', 'Rootvigor', 'plant-growth-regulators', 'Water Soluble Granules', 'Demo root development stimulant for early crop stages.', img.seedling, ['Vegetables', 'Rice'], ['Root development'], ['250 g', '1 kg']),
  mk('nutrimax-npk', 'Nutrimax NPK', 'fertilizers', 'Water Soluble Fertilizer', 'Demo balanced water-soluble nutrition for drip and foliar use.', img.veg, ['Vegetables', 'Fruits'], ['Nutrient supplementation'], ['1 kg', '5 kg', '25 kg']),
  mk('zincplus-micro', 'Zincplus Micronutrient', 'fertilizers', 'Micronutrient Mixture', 'Demo micronutrient mix for correcting deficiency symptoms.', img.farmer, ['Rice', 'Maize', 'Cotton'], ['Micronutrient deficiency'], ['500 g', '1 kg']),
  mk('bioshield-org', 'Bioshield Organic', 'organic-products', 'Botanical Extract', 'Demo botanical crop protection input for organic programmes.', img.greenhouse, ['Vegetables', 'Pulses'], ['Soft-bodied pests'], ['250 ml', '1 L']),
  mk('soilrich-bio', 'Soilrich Bio-Fertilizer', 'organic-products', 'Carrier-based Culture', 'Demo microbial culture to support soil health.', img.field2, ['All field crops'], ['Soil health'], ['500 g', '1 kg']),
  mk('stickwell-adj', 'Stickwell Adjuvant', 'other-solutions', 'Liquid Adjuvant', 'Demo spreader-sticker to improve spray coverage.', img.lab2, ['All crops'], ['Spray coverage'], ['250 ml', '500 ml']),
  mk('phbalance-sol', 'pH Balance Solution', 'other-solutions', 'Liquid', 'Demo water conditioner for spray tank mixes.', img.lab, ['All crops'], ['Spray water quality'], ['500 ml', '1 L']),
];
export const getProduct = (slug) => products.find((p) => p.slug === slug);
