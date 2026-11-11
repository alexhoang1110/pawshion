export type PetType = "Dog" | "Cat" | "Others";
export type Category = "Clothing" | "Accessories";

export type ProductPhoto = {
  src: string;
  alt: string;
  view: "product" | "on-pet";
};

export interface Product {
  id: string;
  name: string;
  brand: "Pawshion";
  description: string;
  price: number;
  discountPrice?: number;
  rating: number;
  reviewCount: number;
  category: Category;
  petType: PetType;
  compatiblePetTypes?: PetType[];
  supportedBreeds: string[];
  image: string;
  modelImage: string;
  gallery: ProductPhoto[];
  fit: string;
  care: string;
  badge?: string;
  collection?: "christmas";
  /** Pieces worn on the head as well as the neck use the head-piece size chart. */
  sizeProfile?: "head-piece";
  frameColor: string;
}

export const PET_TYPES: PetType[] = ["Dog", "Cat", "Others"];
export const CATEGORIES: Category[] = ["Clothing", "Accessories"];
export const PET_OPTIONS: Record<PetType, { value: string; label: string }[]> = {
  Dog: [
    { value: "Pomeranian", label: "Pomeranian" },
    { value: "Poodle", label: "Poodle" },
    { value: "Corgi", label: "Corgi" },
    { value: "Dachshund", label: "Dachshund" },
    { value: "Chihuahua", label: "Chihuahua" },
    { value: "Golden Retriever", label: "Golden Retriever" },
    { value: "Labrador Retriever", label: "Labrador Retriever" },
    { value: "Siberian Husky", label: "Siberian Husky" },
    { value: "Border Collie", label: "Border Collie" },
    { value: "Doberman", label: "Doberman" },
    { value: "Beagle", label: "Beagle" },
  ],
  Cat: [
    { value: "British Shorthair", label: "British Shorthair" },
    { value: "British Longhair", label: "British Longhair" },
    { value: "Persian Cat", label: "Persian" },
    { value: "Scottish Fold", label: "Scottish Fold" },
    { value: "Munchkin", label: "Munchkin" },
    { value: "Siamese", label: "Siamese" },
    { value: "Ragdoll", label: "Ragdoll" },
    { value: "Maine Coon", label: "Maine Coon" },
    { value: "Bengal", label: "Bengal" },
    { value: "Domestic Shorthair", label: "Domestic Shorthair" },
  ],
  Others: [
    { value: "Rabbit", label: "Rabbit" },
    { value: "Hedgehog", label: "Hedgehog" },
    { value: "Hamster", label: "Hamster" },
    { value: "Guinea Pig", label: "Guinea Pig" },
    { value: "Bird", label: "Bird" },
  ],
};
export const BREEDS = PET_TYPES.flatMap((pet) => PET_OPTIONS[pet].map(({ value }) => value));

export function matchesPetSelection(product: Product, petTypes: PetType[], breeds: string[]) {
  const compatible = product.compatiblePetTypes ?? [product.petType];
  return compatible.some((pet) => {
    if (petTypes.length > 0 && !petTypes.includes(pet)) return false;
    const selected = breeds.filter((breed) => PET_OPTIONS[pet].some(({ value }) => value === breed));
    return selected.length === 0 || selected.some((breed) => product.supportedBreeds.includes(breed));
  });
}

// Small dogs and cats wear sizes S–M; larger dogs wear L–XL (see data/sizes.ts).
const smallDogs = ["Pomeranian", "Poodle", "Dachshund", "Chihuahua"];
const largeDogs = ["Corgi", "Golden Retriever", "Labrador Retriever", "Siberian Husky", "Border Collie", "Doberman", "Beagle"];
const cats = PET_OPTIONS.Cat.map(({ value }) => value);
const smallPets = [...smallDogs, ...cats];
const clothingFit = "Measure the neck, chest and back before choosing a size. Breed and weight are guides only; long-backed, deep-chested and thick-coated pets need all three measurements checked.";
const clothingCare = "Gently hand wash in cool water and air dry. Introduce clothing for short periods and remove it if your pet seems uncomfortable.";
const accessoryFit = "Measure the neck and leave a comfortable gap. Fashion accessories are for supervised wear, not for attaching a lead or restraining a pet.";
const accessoryCare = "Hand wash gently in cool water and air dry. Check the ties and fastening before each wear; remove for sleeping or unsupervised time.";
const rabbitFit = "Measure chest and body length. Use only for brief, supervised dress-up moments; do not use clothing to pull, lift or restrain a rabbit.";

type CatalogEntry = Pick<Product, "id" | "name" | "description" | "price" | "category" | "petType" | "supportedBreeds" | "image" | "modelImage"> & Partial<Pick<Product, "compatiblePetTypes" | "fit" | "care" | "badge" | "collection" | "sizeProfile">>;
function entry(product: CatalogEntry): Product {
  if (!product.image || !product.modelImage || product.image === product.modelImage) {
    throw new Error(`${product.name} needs separate product-only and on-pet photos.`);
  }
  const gallery: ProductPhoto[] = [
    { src: product.image, alt: `${product.name} product view`, view: "product" },
    { src: product.modelImage, alt: `${product.name} worn by a pet`, view: "on-pet" },
  ];
  return {
    brand: "Pawshion",
    rating: 0,
    reviewCount: 0,
    frameColor: "bg-[#99B7F3]/30",
    gallery,
    fit: product.category === "Clothing" ? clothingFit : accessoryFit,
    care: product.category === "Clothing" ? clothingCare : accessoryCare,
    ...product,
  };
}

// Suggested VND retail prices, not live marketplace quotes. See docs/catalog-research.md.
export const products: Product[] = [
  entry({
    "id": "1",
    "name": "Pawshion Rainbow Knit Sweater",
    "description": "Bright rainbow stripes and a cozy high neckline bring a little color to cool-weather outings. The close-fitting knit silhouette is designed to sit neatly along the body. Check chest and back measurements so your dog can walk, stretch and settle comfortably.",
    "price": 159000,
    "category": "Clothing",
    "petType": "Dog",
    "supportedBreeds": smallDogs,
    "image": "/products/rainbow-knit-product.png",
    "modelImage": "/products/rainbow-knit-worn.png"
  }),
  entry({
    "id": "2",
    "name": "Pawshion Colorpop Hoodie",
    "description": "A playful mix of blue, red and yellow makes this hoodie an easy statement piece for cats and small dogs. Keep the hood resting behind the head and choose a relaxed fit through the chest, with room for natural movement and comfortable lounging.",
    "price": 129000,
    "category": "Clothing",
    "petType": "Cat",
    "compatiblePetTypes": [
      "Cat",
      "Dog"
    ],
    "supportedBreeds": smallPets,
    "image": "/products/colorpop-hoodie-product.png",
    "modelImage": "/products/colorpop-hoodie-worn.png"
  }),
  entry({
    "id": "3",
    "name": "Pawshion City Scribble Hoodie",
    "description": "Cream fabric, expressive lettering and a contrasting black hood give this everyday hoodie an urban feel. The two-leg silhouette leaves the hindquarters free. Choose the fit by chest and back measurements rather than assuming every breed wears the same size.",
    "price": 179000,
    "category": "Clothing",
    "petType": "Dog",
    "compatiblePetTypes": [
      "Dog",
      "Cat"
    ],
    "supportedBreeds": smallPets,
    "image": "/products/pet-shirt.jpg",
    "modelImage": "/products/city-scribble-worn.png"
  }),
  entry({
    "id": "4",
    "name": "Pawshion Honey Bear Overalls",
    "description": "Warm honey tones, fine stripes and a little bear face make these overalls a cheerful choice for dressed-up moments. Allow comfortable space around the shoulders, chest and legs so your companion can sit and move naturally.",
    "price": 199000,
    "category": "Clothing",
    "petType": "Dog",
    "compatiblePetTypes": [
      "Dog",
      "Cat"
    ],
    "supportedBreeds": smallPets,
    "image": "/products/pet-outfit.jpg",
    "modelImage": "/products/honey-bear-worn.png"
  }),
  entry({
    "id": "5",
    "name": "Pawshion Little City Tee",
    "description": "A light-colored tee with miniature city-inspired illustrations for a simple, easygoing look. The understated shape pairs neatly with a bandana or bow tie. Choose a comfortable chest fit that does not press down the coat or restrict movement.",
    "price": 99000,
    "category": "Clothing",
    "petType": "Cat",
    "compatiblePetTypes": [
      "Cat",
      "Dog"
    ],
    "supportedBreeds": smallPets,
    "image": "/products/pet-vest.jpg",
    "modelImage": "/products/little-city-worn.png"
  }),
  entry({
    "id": "6",
    "name": "Pawshion Blue Picnic Bandana",
    "description": "Soft blue-and-cream checks give this triangular bandana a fresh picnic-day feel. Neatly finished fabric ties create a simple fashion accent without the bulk of a full outfit. Choose the neck fit by measurement and keep the knot comfortably loose.",
    "price": 89000,
    "category": "Accessories",
    "petType": "Dog",
    "compatiblePetTypes": [
      "Dog",
      "Cat"
    ],
    "supportedBreeds": [...smallDogs, ...largeDogs, ...cats],
    "image": "/products/pawshion-blue-picnic-bandana.png",
    "modelImage": "/products/blue-picnic-worn.png"
  }),
  entry({
    "id": "7",
    "name": "Pawshion Dapper Dot Bow Tie",
    "description": "A dove-gray bow tie with delicate cream dots adds a polished finishing touch to everyday outfits. The matching adjustable neck ribbon keeps the look coordinated. Wear for supervised outings or photos, with enough room around the neck to rest comfortably.",
    "price": 59000,
    "category": "Accessories",
    "petType": "Dog",
    "compatiblePetTypes": [
      "Dog",
      "Cat"
    ],
    "supportedBreeds": [...smallDogs, ...largeDogs, ...cats],
    "image": "/products/pawshion-dapper-dot-bow-tie.png",
    "modelImage": "/products/dapper-dot-worn.png"
  }),
  entry({
    "id": "8",
    "name": "Pawshion Trailblazer Mesh Tee",
    "description": "A lightweight mesh tee with a bold graphic and contrasting trim, made for larger canine silhouettes. Room around the shoulders matters as much as body length. Match chest and back measurements carefully for deep-chested dogs and thick-coated companions.",
    "price": 139000,
    "category": "Clothing",
    "petType": "Dog",
    "supportedBreeds": largeDogs,
    "image": "/products/trailblazer-mesh-product.png",
    "modelImage": "/products/large-dog-mesh-clean.png"
  }),
  entry({
    "id": "9",
    "name": "Pawshion Sunset 75 Hoodie",
    "description": "A vivid orange hoodie with a sporty number print for big personalities and bigger paws. The open hindquarters keep the silhouette uncomplicated. Check shoulder room, chest circumference and back length to find a comfortable fit for your dog.",
    "price": 149000,
    "category": "Clothing",
    "petType": "Dog",
    "supportedBreeds": largeDogs,
    "image": "/products/sunset-75-product.png",
    "modelImage": "/products/large-dog-orange-clean.png"
  }),
  entry({
    "id": "10",
    "name": "Pawshion Downtown Varsity Tank",
    "description": "A red varsity-style tank with bold city lettering and contrasting edges for medium and large dogs. The sleeveless shape leaves the forelegs free. Choose by actual body measurements, especially for broad chests or dense coats.",
    "price": 149000,
    "category": "Clothing",
    "petType": "Dog",
    "supportedBreeds": largeDogs,
    "image": "/products/downtown-varsity-product.png",
    "modelImage": "/products/large-dog-newyork-clean.png"
  }),
  entry({
    "id": "11",
    "name": "Pawshion Meadow Bloom Bunny Dress",
    "description": "Tiny blossoms and soft pink tones create a gentle garden-party look for rabbits already comfortable wearing clothes. This dress is intended for brief, supervised photo moments. Leave room around the chest and hind legs, and remove it whenever your rabbit seems uncomfortable.",
    "price": 79000,
    "category": "Clothing",
    "petType": "Others",
    "supportedBreeds": [
      "Rabbit"
    ],
    "image": "/products/meadow-bloom-product.png",
    "modelImage": "/products/rabbit-outfit-one-clean-v2.png",
    "fit": rabbitFit
  }),
  entry({
    "id": "12",
    "name": "Pawshion Little Scholar Bunny Dress",
    "description": "A blue school-inspired dress with a crisp white collar for short, supervised dress-up moments. Fit the straps comfortably around the chest without rubbing the underarms. The hat and small styling accessories pictured are styling suggestions, not automatically included.",
    "price": 89000,
    "category": "Clothing",
    "petType": "Others",
    "supportedBreeds": [
      "Rabbit"
    ],
    "image": "/products/little-scholar-product.png",
    "modelImage": "/products/rabbit-outfit-two-clean.png",
    "fit": rabbitFit
  }),
  entry({
    "id": "13",
    "name": "Pawshion Blue Petal Bunny Dress",
    "description": "Textured blue fabric and a white petal-style skirt give this little dress a delicate finish. Keep the fit relaxed enough for your rabbit to sit and step naturally. Use only for brief, supervised moments and always put comfort before the outfit.",
    "price": 79000,
    "category": "Clothing",
    "petType": "Others",
    "supportedBreeds": [
      "Rabbit"
    ],
    "image": "/products/blue-petal-product.png",
    "modelImage": "/products/rabbit-outfit-three-clean.png",
    "fit": rabbitFit
  }),
  entry({
    "id": "14",
    "name": "Pawshion Green Checker Knit Vest",
    "description": "The green-and-white checkerboard look featured on our homepage pairs a ribbed V-neck knit vest with a white short-sleeve tee. A colorful Pawshion patch completes the outfit. Measure chest and back length, leaving enough room around the shoulders for comfortable movement.",
    "price": 169000,
    "category": "Clothing",
    "petType": "Dog",
    "compatiblePetTypes": ["Dog", "Cat"],
    "supportedBreeds": smallPets,
    "image": "/products/green-checker-product.png",
    "modelImage": "/home-hero-dog-transparent.png"
  }),
  entry({
    "id": "15",
    "name": "Pawshion Blue Sailor Accessory Set",
    "description": "The nautical accessory set featured on our homepage combines a white anchor-embroidered sailor hat with a blue-striped white collar and royal-blue bow tie. Use for brief, supervised photo moments, keeping the ears and eyes clear and the neck comfortably loose.",
    "price": 99000,
    "category": "Accessories",
    "petType": "Cat",
    "compatiblePetTypes": ["Cat", "Dog"],
    "supportedBreeds": smallPets,
    "image": "/products/sailor-set-product.png",
    "modelImage": "/home-cat-transparent.png",
    "sizeProfile": "head-piece",
    "fit": "Measure the neck and head before choosing a size. Keep the collar loose and the hat clear of eyes and ears. Use only for brief, supervised photo moments and remove if your pet seems uncomfortable."
  }),
  entry({
    id: "16",
    name: "Pawshion Snow Day Knit Christmas Collection",
    description: "A baby-blue cable knit with ivory snowflakes, mint ribbed edges and a tiny yellow star. The Snow Day look brings a little Christmas to quiet mornings and dressed-up moments. Check neck, chest and back measurements for a comfortable fit with room to move.",
    price: 189000,
    category: "Clothing",
    petType: "Dog",
    compatiblePetTypes: ["Dog", "Cat"],
    supportedBreeds: [...smallPets, ...largeDogs],
    image: "/products/christmas-snow-day-knit-product.png",
    modelImage: "/products/christmas-snow-day-knit-worn.png",
    collection: "christmas",
    badge: "Season specialty",
  }),
  entry({
    id: "17",
    name: "Pawshion Mistletoe Bow Tie Christmas Collection",
    description: "A mint bow tie with little ivory stars and a soft-yellow detail, finished with a matching adjustable neck ribbon. A small festive touch for the family photo. This fashion accessory is for supervised wear; leave a comfortable gap around the neck and remove it for sleeping.",
    price: 69000,
    category: "Accessories",
    petType: "Cat",
    compatiblePetTypes: ["Cat", "Dog"],
    supportedBreeds: [...smallDogs, ...largeDogs, ...cats],
    image: "/products/christmas-mistletoe-bow-product.png",
    modelImage: "/products/christmas-mistletoe-bow-worn.png",
    collection: "christmas",
    badge: "Season specialty",
  }),
  entry({
    id: "18",
    name: "Pawshion Starry Night Cape Christmas Collection",
    description: "A baby-blue velvet-look shoulder cape with cream scalloped edging, yellow stars and a mint ribbon fastening. The short, open silhouette leaves the legs free for a little holiday strut. Choose the neck and back fit carefully and use for brief, supervised dress-up moments.",
    price: 159000,
    category: "Clothing",
    petType: "Dog",
    compatiblePetTypes: ["Dog", "Cat"],
    supportedBreeds: smallPets,
    image: "/products/christmas-starry-night-cape-product.png",
    modelImage: "/products/christmas-starry-night-cape-worn.png",
    collection: "christmas",
    badge: "Season specialty",
  }),
];

export const effectivePrice = (p: Product) => p.discountPrice ?? p.price;
export const formatPrice = (p: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(p);
export const PRICE_STEP = 5000;
export const MAX_PRICE = Math.ceil(Math.max(...products.map(effectivePrice)) / PRICE_STEP) * PRICE_STEP;
export const productPetLabel = (p: Product) => (p.compatiblePetTypes ?? [p.petType]).join(" & ");
