import { plugins, type CategoryId, type Plugin } from './plugins';

export const categoriesEn: Array<{ id: CategoryId; label: string; short: string }> = [
  { id: 'classify', label: 'Classification & Specifications', short: 'Classification' },
  { id: 'params', label: 'Parameters & Data', short: 'Parameters' },
  { id: 'check', label: 'Checks & Review', short: 'Checks' },
  { id: 'model', label: 'Model Support', short: 'Model' },
  { id: 'build', label: 'Modeling', short: 'Modeling' },
];

type Translation = Pick<Plugin, 'name' | 'tagline' | 'description' | 'features'>;

const translations: Record<string, Translation> = {
  codes: {
    name: 'Classifier Codes',
    tagline: 'Classifier codes for model elements — with preview and AI suggestions',
    description:
      'Collects model types, matches codes from a loaded reference book or .xlsx table, shows a preview and writes the code to the type parameter. Project context, manual edits and suggestions via an OpenAI-compatible API.',
    features: [
      'Collect by type and preview before writing',
      'Reference books and .xlsx table import',
      'AI code suggestions via an OpenAI-compatible API',
    ],
  },
  schedules: {
    name: 'Specifications by Code',
    tagline: 'Specifications by classifier code and categories from a table',
    description:
      'Builds specifications by classifier codes and separate specifications by category from the BIM model completion table: fields, filters, check marks and ready-to-review views.',
    features: [
      'One specification per unique code',
      'Single-category and multi-category specifications',
      'Reads an .xlsx table directly from the plugin window',
    ],
  },
  'stub-code': {
    name: 'Placeholder Code 999',
    tagline: 'Code 999 for elements invisible in 3D',
    description:
      'Finds elements that cannot be shown in 3D (2D-only or without dimensions) and writes placeholder code 999 to the type parameter so classification does not break on invisible elements.',
    features: [
      'Finds elements not displayed in 3D',
      'Writes by type in one pass, one transaction',
      'Report with a reason for every element',
    ],
  },
  'mass-by-section': {
    name: 'Mass by Section',
    tagline: 'Grouping by section geometry and mass per linear meter',
    description:
      'Groups elements by section geometry, calculates area and mass per linear meter and writes the value to the type parameter, deduplicated by size.',
    features: [
      'Grouping by section with millimetre precision',
      'Mass from steel density',
      'Writes to the type without duplicates',
    ],
  },
  'params-by-filter': {
    name: 'Parameters by Filter',
    tagline: 'Bulk parameter filling by filter',
    description:
      'Selects elements by category and parameter rules and writes constants to instance or type parameters. Configuration is stored in the document and presets.',
    features: [
      'Rules by parameters and pseudo-parameters',
      'AND/OR logic and tolerances',
      'Presets and configuration restore on open',
    ],
  },
  'level-param': {
    name: 'Level Parameter',
    tagline: 'Level parameter filling plus batch plans and 3D views',
    description:
      'Determines the element level — by host for rooms, geometrically for other elements — and writes it to the selected parameter. Also creates plans and 3D views by level from a template.',
    features: [
      'Correct level detection for rooms and MEP',
      'Plans and 3D views from a view template',
      'Level isolation filters on created views',
    ],
  },
  'section-param': {
    name: 'Section Parameter',
    tagline: 'Sections by mass forms and element parameters',
    description:
      'Creates or loads forms (model volumes) and writes the form name to elements whose geometry intersects the volume. Creates 3D check views with filters.',
    features: [
      'Forms from the model or an .rvt file',
      'Section detection by geometry intersection',
      '3D check views with a filter',
    ],
  },
  'room-purpose': {
    name: 'Room Purpose',
    tagline: 'Room purpose for doors and hatches by rules',
    description:
      'Fills the Room Purpose parameter for doors and hatches using ordered rules: element name, host wall, rooms (including loaded links) and marks. The first matching rule wins.',
    features: [
      'Rules with priorities and refinements',
      'Rooms from loaded links',
      'Configurable parameters, values and marks',
    ],
  },
  'param-transfer': {
    name: 'Parameter Transfer',
    tagline: 'Transfers parameter values, including nested elements',
    description:
      'Moves values between parameters and into nested elements, with presets. A type parameter target is written once per type size — no conflicts or last-write wins.',
    features: [
      'Parameter to parameter',
      'Main element to nested elements',
      'One write per type size',
    ],
  },
  'param-validator': {
    name: 'Parameter Validator',
    tagline: 'Model completion validation by table — ready for review',
    description:
      'Checks codes and required parameters against the BIM model completion table, highlights statuses and builds a report. Writes nothing to the model.',
    features: [
      'Statuses: code, required fields, values',
      'Report and row filters',
      'No changes to the model',
    ],
  },
  duplicates: {
    name: 'Duplicate Finder',
    tagline: 'Duplicates by geometry, nesting and axes',
    description:
      'Finds duplicates with three rules: element inside element, nested elements with the same code and linear elements along an axis — so schedules do not double-count.',
    features: [
      'Three independent search rules',
      'Configurable dimension tolerance',
      'Placeholder codes excluded from results',
    ],
  },
  tep: {
    name: 'Cost & Scope Metrics',
    tagline: 'Technical-economic indicators with an audit trail',
    description:
      'Calculates 27 cost and scope indicators for the active document and loaded links, shows the audit trail for every figure and an outline in the model. Writes nothing to the model.',
    features: [
      '27 indicators from the standard catalogue',
      'Audit trail and outline in the model',
      'Copy the table to Excel',
    ],
  },
  'model-init': {
    name: 'Model Setup',
    tagline: 'Start a model to the studio standard',
    description:
      'Fills a new file with the standard: shared parameters, view templates, filters, schedules and template files from the library — so every project starts the same way.',
    features: [
      'Parameters and views from templates',
      'Schedules and filters',
      'Template files from the library',
    ],
  },
  'model-compare': {
    name: 'Model Comparison',
    tagline: 'Compare two versions of the same model',
    description:
      'Matches elements by UniqueId, shows added and deleted elements and classifier code changes. Dashboard, parameter report and selection in both the old and new model.',
    features: [
      'Change dashboard by category',
      'Code parameters “before → after”',
      'Selection in the old and new model',
    ],
  },
  'linked-finder': {
    name: 'Find by ID in Links',
    tagline: 'Find an element by ID in linked models',
    description:
      'Finds elements by ID in the current document and links, shows the result in 3D and can pick an element from a link to get its ID.',
    features: [
      'Batch IDs: lists and ranges',
      '3D framing of the result',
      'Reverse lookup of an element from a link',
    ],
  },
  'wall-by-face': {
    name: 'Walls by Faces',
    tagline: 'Build walls from element faces',
    description:
      'Selects elements with a filter and builds real walls from faces: by normal direction or building side, with face-to-element matching and a result report.',
    features: [
      'Faces by normal or building side',
      'Joins coplanar faces',
      'Report on created walls',
    ],
  },
  'smart-contour': {
    name: 'Smart Contours',
    tagline: 'Crop a view to its content and build the union floor contour',
    description:
      'Builds a tight crop contour around the visible plan content and merges floor outlines: face snapping, coverage grid, side stitching and collinear merging. Perimeter and opening lines are drawn on the plan.',
    features: [
      'Tight view crop around content',
      'Union floor contour with openings',
      'Face and collinear side merging',
    ],
  },
  'smart-marks': {
    name: 'Smart Marks',
    tagline: 'Room tags without overlapping elements',
    description:
      'Places room tags on a grid of free spots: visible elements, walls, furniture and other tags become obstacles; the best spot wins by wall clearance and distance to the room centre. When there is no space, the tag moves to a neighbour room or outside the view with a straight leader.',
    features: [
      'Checks collisions with elements and tags',
      'Free spot by wall clearance',
      'Neighbour room or outside leader',
    ],
  },
};

export const pluginsEn: Plugin[] = plugins.map((plugin) => ({
  ...plugin,
  ...(translations[plugin.slug] ?? {}),
}));

export function pluginEn(slug: string): Plugin | undefined {
  return pluginsEn.find((plugin) => plugin.slug === slug);
}
