# @comobytes/agent-crew-ui

The base components of Agent Crew and its plugins: Ant Design 6 + styled-components, in a dark and a light theme.
Every component ships with its styles.

## Use it

```bash
npm install @comobytes/agent-crew-ui antd @ant-design/icons styled-components react react-dom
```

```tsx
import { Button, PageHeader, UIProvider } from '@comobytes/agent-crew-ui';
// or one at a time: import { Button } from '@comobytes/agent-crew-ui/Button';

export const Page = () => (
  <UIProvider mode="light">
    <PageHeader command="agent-crew --projects" title="Projects">
      <Button kind="primary" size="large">add project</Button>
    </PageHeader>
  </UIProvider>
);
```

**New page:** wrap the root in `UIProvider`. It sets the theme variables, configures AntD and adds the global rules.
Load JetBrains Mono yourself (for example `@fontsource/jetbrains-mono`).

**Agent Crew plugin:** import the components and leave out `UIProvider`. They read the app's `--ac-*` variables,
so they follow the user's theme and preset. The plugin build takes React, AntD and styled-components from the app
and bundles only the components and icons you import.

Until Agent Crew adopts this package's palette, a plugin tab shows the app's current colours, which do not all meet
the contrast targets below.

## What is in it

| Group | Components |
| --- | --- |
| Theme | `UIProvider`, `PALETTES`, `COLOR`, `RADIUS`, `MONO`, `buildTheme`, `cssVariables`, `GlobalStyle`, `contrastRatio` |
| Buttons | `Button`, `IconButton`, `ConfirmButton`, `ButtonGroup`, `Kbd` |
| Chips and status | `Chip`, `Pill`, `StatusTag`, `CostTag`, `Badge`, `StatusDot`, `LanguageBar` |
| Titles and navigation | `PageHeader`, `SectionTitle`, `Card`, `PageTabs`, `SubTabs`, `SubTabPanels`, `Breadcrumb` |
| Inputs | `Input`, `Select`, `Switch`, `Checkbox`, `Segmented`, `Textarea`, `SearchInput`, `FilterPills`, `FormRow` |
| Overlays | `Modal`, `ActionMenu`, `useToast` |
| Feedback | `Banner`, `EmptyState`, `InlineEmpty`, `EmptyChart`, `ProgressBar`, `InlineError` |
| Data | `Kpi`, `KpiGrid`, `ListRows`, `ListRow`, `KeyValue`, `DiffStat`, `BranchName`, `CodeBlock` |
| Loading | `SkeletonBlock`, `SkeletonRegion`, `SkeletonCard`, `SkeletonGrid`, `PageSkeleton`, `CardSkeleton`, `KpiSkeleton`, `ListSkeleton`, `BoardSkeleton`, `PanelSkeleton` |

`Input`, `Select`, `Switch`, `Checkbox` and `Segmented` are AntD's own, styled by the theme.
By subpath they are in `/inputs`; the skeleton building blocks are in `/Skeleton`.

## Accessibility

The target is WCAG 2.2 AA.

- `test/contrast.test.ts` checks both palettes: text 4.5:1 on every surface and tint it is used on; input borders,
  focus rings and error borders 3:1.
- `npm run test:a11y` runs axe on the gallery in both themes, with modals, toasts and a menu open. It also checks that
  focus returns after a modal or menu closes, and that the page does not scroll sideways at 375px.
- Decorative borders, skeletons and disabled controls are not held to a contrast ratio. Language bar colours are not
  either: the legend and the bar's accessible name carry the same information.
- Automated checks do not replace trying a page with the keyboard and a screen reader.

What a page still has to do: give every input a label (`FormRow`, or `aria-label`), and never rely on colour alone.

## Colours that differ from the design

These design values failed the targets, so the palettes use others:

- **Light:** accent, amber, cyan, red, blue, violet and secondary text are darker.
- **Both:** line numbers and muted text are stronger where needed. Inputs, checkboxes, the off switch and segmented
  controls have a new `controlLine` colour. Decorative borders are unchanged.

## Develop

```bash
npm run gallery                    # every component, with a dark/light switch
npm run typecheck && npm test
npx playwright install chromium    # once
npm run test:a11y                  # SCREENSHOTS=screenshots to keep pictures
npm run build
npm run test:package               # install the packed library elsewhere and render with it
```

To add a component: one file in `src/components`, export it from `src/index.ts`, show it in `gallery/Gallery.tsx`.
Use `COLOR` and `RADIUS`, never a literal colour. A new text colour pair goes into the contrast test.
Relative imports in `src` end in `.js`.

## Release

Set the version in `package.json`, then push a tag with the same number, such as `v0.2.0`. The Release workflow
runs the checks and publishes to npm through trusted publishing, so no token is stored. npm has to trust this
repository's `release.yml` first.

## License

[Apache-2.0](LICENSE)
