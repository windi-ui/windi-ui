// Checked by `pnpm typecheck` only: the types of the package must leave those of csstype, which the `CSSProperties` of
// Vue and React extend, as they are.
// The built package: the root does not depend on it, and the typecheck takes no source outside its project.
import type { CSS } from '../packages/windiui-core/dist/index.mjs';
import type { Properties } from '../packages/windiui-core/node_modules/csstype';

export const optional: Properties = { zIndex: undefined, transform: undefined };

// @ts-expect-error a misspelled property is an error
export const misspelled: Properties = { colour: 'red' };

export const rule: CSS.Properties = {
	'color': 'red',
	'--custom': 1,
	'&:hover': { 'color': 'blue', '@media print': { display: 'none' } }
};

// @ts-expect-error the value of a known property is checked in a nested rule too
export const nested: CSS.Properties = { '&:hover': { display: 1 } };
