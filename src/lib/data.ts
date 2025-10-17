import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string): ImagePlaceholder => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    // Fallback for safety, though in a real app this should be handled more gracefully
    return { id: 'fallback', description: 'Fallback image', imageUrl: 'https://picsum.photos/seed/fallback/600/400', imageHint: 'placeholder' };
  }
  return image;
};

export type Alert = {
  id: string;
  type: 'heatwave' | 'smog' | 'flood' | 'rain' | 'crop_disease';
  title: string;
  message: string;
  severity: 'high' | 'medium' | 'low';
  regions: string[];
  timestamp: Date;
};

export const alerts: Alert[] = [
  {
    id: '1',
    type: 'heatwave',
    title: 'Heatwave Alert',
    message: 'Extreme heat expected. Stay hydrated and avoid outdoor activities during peak hours.',
    severity: 'high',
    regions: ['Quetta', 'Bolan'],
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: '2',
    type: 'rain',
    title: 'Heavy Rain Warning',
    message: 'Heavy rainfall forecasted. Risk of localized flooding. Secure your livestock.',
    severity: 'medium',
    regions: ['Lahore'],
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
  },
  {
    id: '3',
    type: 'crop_disease',
    title: 'Wheat Rust Detected',
    message: 'Early signs of wheat rust have been reported in your area. Inspect your crops immediately.',
    severity: 'high',
    regions: ['Quetta'],
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
];

export type HealthGuide = {
  id: string;
  title: string;
  description: string;
  image: ImagePlaceholder;
};

export const healthGuides: HealthGuide[] = [
    { 
        id: '1', 
        title: 'First Aid for Heatstroke', 
        description: 'Move the person to a cool, shaded area immediately. Loosen their clothing and apply cool, wet cloths to their body, or give them a cool bath. Encourage them to sip water. Seek medical help if they vomit or lose consciousness.', 
        image: getImage('first-aid-guide') 
    },
    { 
        id: '2', 
        title: 'Pesticide Safety Measures', 
        description: 'Always wear protective clothing, including gloves, masks, and goggles, when handling pesticides. Store chemicals in their original containers, away from food, and out of reach of children and animals. Follow a "read the label first" policy before any application.', 
        image: getImage('healthy-crop') 
    },
    { 
        id: '3', 
        title: 'Safe Handling of Livestock', 
        description: 'Approach animals calmly and avoid making sudden movements or loud noises. Be aware of an animal\'s temperament and always have a clear escape route when working in enclosed spaces. Use proper handling facilities to minimize stress on the animals and ensure your safety.', 
        image: getImage('farmer-hands') 
    },
    { 
        id: '4', 
        title: 'Snake Bite Emergency Steps', 
        description: 'Keep the person calm and as still as possible to slow the spread of venom. Call for emergency medical help immediately. Do not apply a tourniquet, cut the wound, or attempt to suck out the venom. Keep the bite area below the level of the heart.', 
        image: getImage('first-aid-guide') 
    },
];

export type Question = {
  id: string;
  user: { email: string; };
  title: string;
  text: string;
  timestamp: Date;
};

export const questions: Question[] = [
  {
    id: '1',
    user: { email: 'ali.k@example.com' },
    title: 'What to do after a snake bite?',
    text: 'My brother was bitten by a snake in the fields. What is the immediate first aid we should provide?',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
  },
  {
    id: '2',
    user: { email: 'fatima.b@example.com' },
    title: 'Best fertilizer for wheat crop?',
    text: 'I am looking for recommendations for the best fertilizer to use for my wheat crop this season. Any advice is welcome.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
  },
];

export type CropPrice = {
  city: string;
  crop: string;
  price: number;
  currency: 'PKR';
  unit: string;
  timestamp: Date;
};

export const cropPrices: CropPrice[] = [
  { city: 'Quetta', crop: 'Wheat', price: 4900, currency: 'PKR', unit: '40kg', timestamp: new Date() },
  { city: 'Quetta', crop: 'Cotton', price: 9500, currency: 'PKR', unit: '40kg', timestamp: new Date() },
  { city: 'Lahore', crop: 'Wheat', price: 4850, currency: 'PKR', unit: '40kg', timestamp: new Date() },
  { city: 'Lahore', crop: 'Cotton', price: 9800, currency: 'PKR', unit: '40kg', timestamp: new Date() },
  { city: 'Karachi', crop: 'Wheat', price: 5000, currency: 'PKR', unit: '40kg', timestamp: new Date() },
  { city: 'Karachi', crop: 'Cotton', price: 9600, currency: 'PKR', unit: '40kg', timestamp: new Date() },
];

export const priceHistory = [
    { date: 'Jan 24', Wheat: 4200, Cotton: 8500 },
    { date: 'Feb 24', Wheat: 4300, Cotton: 8700 },
    { date: 'Mar 24', Wheat: 4500, Cotton: 9000 },
    { date: 'Apr 24', Wheat: 4700, Cotton: 9200 },
    { date: 'May 24', Wheat: 4800, Cotton: 9300 },
    { date: 'Jun 24', Wheat: 4900, Cotton: 9500 },
];

export type MarketplaceListing = {
  id: string;
  seller: { name: string; location: string };
  title: string;
  description: string;
  price: number;
  quantity: number;
  unit: string;
  image: ImagePlaceholder;
  timestamp: Date;
};

export const marketplaceListings: MarketplaceListing[] = [
  {
    id: '1',
    seller: { name: 'Ahmed Yar', location: 'Quetta' },
    title: 'Fresh Wheat Harvest - 100kg',
    description: 'High-quality wheat, freshly harvested. Organically grown with no pesticides. Perfect for milling or resale. Price is negotiable for bulk orders. Available for pickup from my farm near Quetta.',
    price: 15000,
    quantity: 100,
    unit: 'kg',
    image: getImage('wheat-field'),
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
  {
    id: '2',
    seller: { name: 'Zainab Farms', location: 'Bolan' },
    title: 'Organic Vegetables Box',
    description: 'A mix of seasonal organic vegetables, including tomatoes, cucumbers, and spinach. Hand-picked daily. Subscription available.',
    price: 2500,
    quantity: 1,
    unit: 'box',
    image: getImage('vegetable-market'),
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12),
  },
  {
    id: '3',
    seller: { name: 'Punjab Tractors', location: 'Lahore' },
    title: 'Slightly Used Tractor',
    description: 'Millat tractor, 2021 model. Excellent condition, low hours. All documents are clear. A reliable machine for all your farming needs.',
    price: 850000,
    quantity: 1,
    unit: 'unit',
    image: getImage('tractor-plowing'),
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
  },
];

export type CropDisease = {
  id: string;
  name: string;
  description: string;
  solution: string;
};

export const cropDiseases: CropDisease[] = [
  {
    id: '1',
    name: 'Powdery Mildew',
    description: 'Appears as white, powdery spots on the leaves and stems. It thrives in dry, warm conditions and can reduce photosynthesis, weakening the plant.',
    solution: 'Improve air circulation around plants. Apply fungicides or use organic solutions like neem oil or a mixture of baking soda and water. Remove and destroy infected plant parts.'
  },
  {
    id: '2',
    name: 'Wheat Rust',
    description: 'Caused by a fungus, it appears as small, reddish-brown to orange pustules on leaves and stems. Severe infections can lead to significant yield loss.',
    solution: 'Plant rust-resistant varieties of wheat. Apply foliar fungicides as soon as symptoms appear. Rotate crops to break the disease cycle.'
  },
  {
    id: '3',
    name: 'Late Blight (Tomato/Potato)',
    description: 'A destructive fungal disease that causes large, dark brown to black lesions on leaves and stems, often with a white moldy growth on the underside. It spreads rapidly in cool, moist weather.',
    solution: 'Ensure good air circulation and avoid overhead watering. Apply preventative fungicides before symptoms appear, especially during high-risk weather. Remove and destroy infected plants immediately to prevent spread.'
  },
  {
    id: '4',
    name: 'Cotton Leaf Curl Virus',
    description: 'A viral disease transmitted by whiteflies. Symptoms include upward or downward curling of leaves, vein thickening, and stunted plant growth.',
    solution: 'Control whitefly populations with insecticides. Remove and destroy infected plants. Plant virus-resistant cotton varieties.'
  }
];
