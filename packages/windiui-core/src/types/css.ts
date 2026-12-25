import type { Properties as _Properties, Pseudos } from "csstype";

type Expand<T, TKey extends string | number | symbol = string, TValue = any> = T & Record<TKey, TValue>;

/** The properties of a rule, custom properties and nested rules included. Declared here: augmenting csstype reaches every project. */
export type Properties = _Properties<string> & { [key: string]: string | number | Properties };
export type Rules = Record<string, Properties>;
export type ExpandedPseudos = Expand<Partial<Record<Pseudos, Properties>>, string, Properties>;
export type { Pseudos };
export type { PropertyValue, AtRules, AdvancedPseudos, SimplePseudos, Property, AtRule, DataType } from 'csstype';
