import { PET_OPTIONS, matchesPetSelection, products, type PetType } from "./products";

export const FINDER_ANIMALS = ["Dog", "Cat", "Rabbit", "Hedgehog", "Hamster", "Guinea Pig", "Bird"] as const;
export type FinderAnimal = (typeof FINDER_ANIMALS)[number];

export const FINDER_BREEDS: Record<FinderAnimal, string[]> = {
  Dog: PET_OPTIONS.Dog.map(({ value }) => value),
  Cat: PET_OPTIONS.Cat.map(({ value }) => value),
  Rabbit: ["Holland Lop", "Mini Lop", "Netherland Dwarf", "Lionhead", "Mini Rex", "Angora", "Mixed Breed"],
  Hedgehog: ["African Pygmy", "Algerian", "Long-eared", "Mixed / Other"],
  Hamster: ["Syrian", "Winter White", "Campbell's Dwarf", "Roborovski", "Chinese"],
  "Guinea Pig": ["American", "Abyssinian", "Peruvian", "Teddy", "Silkie", "Skinny Pig", "Mixed Breed"],
  Bird: ["Budgerigar", "Cockatiel", "Lovebird", "Conure", "African Grey", "Macaw", "Canary", "Finch", "Other Bird"],
};

export type PetProfile = {
  animal: FinderAnimal;
  breed: string;
  name: string;
  weight?: number;
  neck?: number;
  chest?: number;
  back?: number;
};

export function isFinderAnimal(value: string): value is FinderAnimal {
  return FINDER_ANIMALS.some((animal) => animal === value);
}

export function isValidPetSelection(animal: string, breed: string): animal is FinderAnimal {
  return isFinderAnimal(animal) && FINDER_BREEDS[animal].includes(breed);
}

export function recommendProducts(profile: PetProfile) {
  if (!isValidPetSelection(profile.animal, profile.breed)) return [];
  const group: PetType = profile.animal === "Dog" || profile.animal === "Cat" ? profile.animal : "Others";
  const catalogBreed = group === "Others" ? profile.animal : profile.breed;
  return products
    .filter((product) => matchesPetSelection(product, [group], [catalogBreed]))
    .sort((a, b) => Number(a.category === "Accessories") - Number(b.category === "Accessories"));
}

export function fitNotes(profile: PetProfile): string[] {
  const notes = ["Choose by neck, chest and back measurements rather than breed or weight alone."];
  if (profile.breed === "Corgi" || profile.breed === "Dachshund") {
    notes.push("For a long-backed shape, check back coverage and leg openings as well as chest room.");
  }
  if (profile.breed === "Doberman") {
    notes.push("For a deep chest, leave comfortable room around the chest and shoulders.");
  }
  if (["Pomeranian", "Siberian Husky", "British Longhair", "Persian Cat", "Maine Coon"].includes(profile.breed)) {
    notes.push("Measure over the coat without pulling the tape tight or flattening the fur.");
  }
  if (profile.animal === "Rabbit") {
    notes.push("Keep dress-up sessions brief and supervised. The outfit should leave the chest and hind legs free.");
  }
  if (profile.neck || profile.chest || profile.back) {
    notes.push("Your measurements are listed below. Compare them with each item's fit guidance before choosing a size.");
  }
  return notes;
}
