/**
 * Passed to every SliceZone. `preview` is true while an editor previews a
 * draft or release, so slices can show what is held back from the public
 * site, such as claims awaiting sign-off.
 */
export type SliceContext = { preview?: boolean };
