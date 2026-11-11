"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import ProductCard from "./ProductCard";
import {
  FINDER_ANIMALS, FINDER_BREEDS, fitNotes, isFinderAnimal,
  isValidPetSelection, recommendProducts, type PetProfile,
} from "../data/size-finder";
import { recommendSize } from "../data/sizes";
import styles from "../app/size-finder/size-finder.module.css";

type Draft = Record<"animal" | "breed" | "name" | "weight" | "neck" | "chest" | "back", string>;
const EMPTY: Draft = { animal: "", breed: "", name: "", weight: "", neck: "", chest: "", back: "" };
const measurements = [
  { key: "neck", label: "Neck circumference", placeholder: "e.g. 26", hint: "Around the base of the neck." },
  { key: "chest", label: "Chest circumference", placeholder: "e.g. 38", hint: "Around the widest part, behind the front legs." },
  { key: "back", label: "Back length", placeholder: "e.g. 30", hint: "From the base of the neck to the start of the tail." },
] as const;

export default function SizeFinderForm() {
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [profile, setProfile] = useState<PetProfile | null>(null);
  const [error, setError] = useState("");
  const resultHeading = useRef<HTMLHeadingElement>(null);
  // Pieces with a size that fits come first, then pieces that need measuring.
  const matches = profile
    ? recommendProducts(profile)
        .map((product) => ({ product, advice: recommendSize(product, profile) }))
        .sort((a, b) => Number(a.advice.status !== "fit") - Number(b.advice.status !== "fit"))
    : [];
  const fitting = matches.filter(({ advice }) => advice.status === "fit");
  const breeds = isFinderAnimal(draft.animal) ? FINDER_BREEDS[draft.animal] : [];

  function update(field: keyof Draft, value: string) {
    setDraft((previous) => ({ ...previous, [field]: value, ...(field === "animal" ? { breed: "" } : {}) }));
    setProfile(null);
    setError("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValidPetSelection(draft.animal, draft.breed)) {
      setError("Please choose a pet type and a breed from its list.");
      return;
    }
    const values: Partial<Record<"weight" | "neck" | "chest" | "back", number>> = {};
    for (const field of ["weight", "neck", "chest", "back"] as const) {
      if (!draft[field].trim()) continue;
      const value = Number(draft[field]);
      if (!Number.isFinite(value) || value <= 0 || value > (field === "weight" ? 150 : 300)) {
        setError("Please use positive measurements: up to 150 kg for weight and 300 cm for lengths.");
        return;
      }
      values[field] = value;
    }
    setError("");
    setProfile({ animal: draft.animal, breed: draft.breed, name: draft.name.trim(), ...values });
    requestAnimationFrame(() => {
      resultHeading.current?.focus({ preventScroll: true });
      resultHeading.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
    });
  }

  return (
    <>
      <form className={styles.form} onSubmit={submit}>
        <div className={styles.formHeading}>
          <h2>A little about your pet</h2>
          <span><span aria-hidden="true">*</span> Required fields</span>
        </div>
        <div className={styles.twoColumns}>
          <div className={styles.field}>
            <label htmlFor="pet-type">Pet Type <span aria-hidden="true">*</span></label>
            <select id="pet-type" name="animal" required value={draft.animal} onChange={(e) => update("animal", e.target.value)}>
              <option value="">Choose a pet type</option>
              {FINDER_ANIMALS.map((animal) => <option key={animal} value={animal}>{animal}</option>)}
            </select>
          </div>
          <div className={styles.field}>
            <label htmlFor="pet-breed">Breed <span aria-hidden="true">*</span></label>
            <select id="pet-breed" name="breed" required disabled={!draft.animal} value={draft.breed} onChange={(e) => update("breed", e.target.value)} aria-describedby="breed-hint">
              <option value="">{draft.animal ? "Choose a breed" : "Choose a pet type first"}</option>
              {breeds.map((breed) => <option key={breed} value={breed}>{breed}</option>)}
            </select>
            <small id="breed-hint">We use these two details to find suitable pieces.</small>
          </div>
        </div>
        <div className={styles.twoColumns}>
          <div className={styles.field}>
            <label htmlFor="pet-name">Pet Name <span className={styles.optional}>(optional)</span></label>
            <input id="pet-name" name="petName" value={draft.name} onChange={(e) => update("name", e.target.value)} maxLength={40} placeholder="What should we call them?" autoComplete="off" />
          </div>
          <div className={styles.field}>
            <label htmlFor="pet-weight">Weight <span className={styles.optional}>(optional)</span></label>
            <div className={styles.withUnit}>
              <input id="pet-weight" name="weight" type="number" inputMode="decimal" min="0.01" max="150" step="any" placeholder="e.g. 4.5" value={draft.weight} onChange={(e) => update("weight", e.target.value)} aria-describedby="weight-unit" />
              <span id="weight-unit">kg</span>
            </div>
          </div>
        </div>
        <fieldset className={styles.measurements}>
          <legend>A few measurements <span className={styles.optional}>(optional)</span></legend>
          <p>A soft tape measure and a relaxed pet are all you need. Measure without pulling the tape tight.</p>
          <div className={styles.threeColumns}>
            {measurements.map(({ key, label, placeholder, hint }) => (
              <div className={styles.field} key={key}>
                <label htmlFor={`pet-${key}`}>{label}</label>
                <div className={styles.withUnit}>
                  <input id={`pet-${key}`} name={key} type="number" inputMode="decimal" min="0.1" max="300" step="any" placeholder={placeholder} value={draft[key]} onChange={(e) => update(key, e.target.value)} aria-describedby={`${key}-hint ${key}-unit`} />
                  <span id={`${key}-unit`}>cm</span>
                </div>
                <small id={`${key}-hint`}>{hint}</small>
              </div>
            ))}
          </div>
        </fieldset>
        {error && <p role="alert" className={styles.error}>{error}</p>}
        <button className={styles.submit} type="submit">Find My Matches <span aria-hidden="true">→</span></button>
        <p className={styles.formNote}>Pet type and breed are all you need to start. Measurements help you compare the fit of each piece.</p>
      </form>

      {profile && (
        <section className={styles.results} aria-labelledby="matches-heading">
          <div className={styles.resultHeading}>
            <div>
              <span className={styles.eyebrow}>A wardrobe with them in mind</span>
              <h2 ref={resultHeading} tabIndex={-1} id="matches-heading">{profile.name ? `${profile.name}'s matches` : "Your pet's matches"}</h2>
              <p role="status">{matches.length ? `${matches.length} ${matches.length === 1 ? "piece" : "pieces"} matched to your ${profile.breed} ${profile.animal.toLowerCase()}, ${fitting.length} with a suggested size.` : `No fashion pieces for ${profile.breed} ${profile.animal.toLowerCase()} just yet.`}</p>
            </div>
            <button className={styles.reset} type="button" onClick={() => { setDraft(EMPTY); setProfile(null); setError(""); document.getElementById("pet-type")?.focus(); }}>Start over</button>
          </div>
          <div className={styles.profileTags} aria-label="Submitted pet profile">
            <span>{profile.animal}</span><span>{profile.breed}</span>
            {profile.weight !== undefined && <span>Weight: {profile.weight} kg</span>}
            {profile.neck !== undefined && <span>Neck: {profile.neck} cm</span>}
            {profile.chest !== undefined && <span>Chest: {profile.chest} cm</span>}
            {profile.back !== undefined && <span>Back: {profile.back} cm</span>}
          </div>
          {matches.length > 0 ? (
            <>
              <aside className={styles.fitNotes} aria-label="Fit guidance">
                <h3>Comfort comes first</h3>
                <ul>{fitNotes(profile).map((note) => <li key={note}>{note}</li>)}</ul>
                <p>{profile.chest || profile.neck || profile.weight ? "Suggested sizes use your measurements first, then weight." : "Suggested sizes are based on the breed. Add a chest or neck measurement for a more accurate size."} Our team confirms the fit before delivery.</p>
              </aside>
              {fitting.length > 0 && (
                <div className={styles.sizeSummary}>
                  <table>
                    <caption>Suggested sizes for {profile.name || `your ${profile.breed}`}</caption>
                    <thead><tr><th scope="col">Product</th><th scope="col">Size</th><th scope="col">Why</th></tr></thead>
                    <tbody>
                      {fitting.map(({ product, advice }) => advice.status === "fit" && (
                        <tr key={product.id}>
                          <th scope="row"><Link href={`/shop/${product.id}?size=${advice.size}`}>{product.name.replace(/^Pawshion /, "")}</Link></th>
                          <td className={styles.sizeCell}>{advice.size}</td>
                          <td>{advice.reason}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <div className={styles.productGrid}>{matches.map(({ product, advice }) => <ProductCard product={product} advice={advice} key={product.id} />)}</div>
            </>
          ) : (
            <div className={styles.empty}>
              <h3>A little wardrobe is still in the works.</h3>
              <p>We&apos;re still adding fashion pieces for this pet. Explore the collection or try another pet profile.</p>
              <Link className={styles.browse} href="/shop">Explore the collection <span aria-hidden="true">→</span></Link>
            </div>
          )}
        </section>
      )}
    </>
  );
}
