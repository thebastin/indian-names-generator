export type NameStyle = "lowerCase" | "upperCase" | "capital";

export interface UniqueIndianNameOptions {
  /** Word lists to pick from, in order. Defaults to [adjectives, birds, foods]. */
  dictionaries?: readonly (readonly string[])[];
  /** Separator between words. Default "-". */
  separator?: string;
  /** Number of words. Defaults to dictionaries.length. */
  length?: number;
  /** Word casing. Default "lowerCase". */
  style?: NameStyle;
  /** Same seed always produces the same name. */
  seed?: string | number;
}

export declare function uniqueIndianName(options?: UniqueIndianNameOptions): string;
export default uniqueIndianName;

export declare const birds: string[];
export declare const animals: string[];
export declare const foods: string[];
export declare const spices: string[];
export declare const fruits: string[];
export declare const flowersAndTrees: string[];
export declare const rivers: string[];
export declare const seasons: string[];
export declare const adjectives: string[];
export declare const dictionaries: {
  birds: string[];
  animals: string[];
  foods: string[];
  spices: string[];
  fruits: string[];
  flowersAndTrees: string[];
  rivers: string[];
  seasons: string[];
  adjectives: string[];
};
