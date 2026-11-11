"use client";

import { FINDER_ANIMALS, FINDER_BREEDS, isFinderAnimal } from "../data/size-finder";
import type { SavedPet } from "../data/account";
import styles from "../app/account/account.module.css";

export type PetDraft = { id?: string; name: string; animal: string; breed: string; birthday: string; weight: string; neck: string; chest: string; back: string };
export const EMPTY_PET: PetDraft = { name: "", animal: "", breed: "", birthday: "", weight: "", neck: "", chest: "", back: "" };
export function petDraft(pet: SavedPet): PetDraft {
  return { ...pet, weight: String(pet.weight ?? ""), neck: String(pet.neck ?? ""), chest: String(pet.chest ?? ""), back: String(pet.back ?? "") };
}
export function petPayload(draft: PetDraft) {
  return { ...draft, ...Object.fromEntries((["weight", "neck", "chest", "back"] as const).map(key => [key, draft[key] === "" ? undefined : Number(draft[key])])) };
}

export default function PetProfileFields({ value, onChange, birthdayRequired = false }: { value: PetDraft; onChange: (value: PetDraft) => void; birthdayRequired?: boolean }) {
  const breeds = isFinderAnimal(value.animal) ? FINDER_BREEDS[value.animal] : [];
  const update = (key: keyof PetDraft, next: string) => onChange({ ...value, [key]: next, ...(key === "animal" ? { breed: "" } : {}) });
  return <>
    <div className={styles.twoColumns}>
      <label>Pet type *<select name="animal" required value={value.animal} onChange={e => update("animal", e.target.value)}><option value="">Choose a pet type</option>{FINDER_ANIMALS.map(animal => <option key={animal}>{animal}</option>)}</select></label>
      <label>Breed *<select name="breed" required disabled={!value.animal} value={value.breed} onChange={e => update("breed", e.target.value)}><option value="">Choose a breed</option>{breeds.map(breed => <option key={breed}>{breed}</option>)}</select></label>
      <label>Pet name *<input name="petName" required maxLength={60} value={value.name} onChange={e => update("name", e.target.value)} placeholder="e.g. Annie" /></label>
      <label>Birthday {birthdayRequired ? "*" : "(needed for Gold)"}<input name="birthday" type="date" required={birthdayRequired} min="1950-01-01" max={new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(new Date())} value={value.birthday} onChange={e => update("birthday", e.target.value)} /></label>
    </div>
    <details className={styles.measurements}><summary>Optional measurements for a better fit</summary><div className={styles.twoColumns}>
      {([ ["weight", "Weight (kg)"], ["neck", "Neck (cm)"], ["chest", "Chest (cm)"], ["back", "Back length (cm)"] ] as const).map(([key, label]) => <label key={key}>{label}<input name={key} type="number" min="0.1" max={key === "weight" ? 150 : 300} step="any" value={value[key]} onChange={e => update(key, e.target.value)} /></label>)}
    </div></details>
  </>;
}
