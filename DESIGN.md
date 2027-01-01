# TaxGo design

**Figma file:** https://www.figma.com/design/YFmLgObaXl4Y1WYWC8ygKW/TaxGo?node-id=0-1&t=UhiQFrBcSuTN04YP-1

File key: `YFmLgObaXl4Y1WYWC8ygKW`

## Typography

4-point scale: every size and line height is a multiple of 4, starting at 12px. The one exception is Body 3, at 14px.
Every level comes in Bold (700), SemiBold (600), Medium (500) and Regular (400).

| Level | Font | Size | Line height |
|---|---|---|---|
| H1 | Bricolage Grotesque | 48 | 56 |
| H2 | Bricolage Grotesque | 44 | 52 |
| H3 | Bricolage Grotesque | 40 | 48 |
| H4 | Bricolage Grotesque | 36 | 44 |
| H5 | Bricolage Grotesque | 32 | 40 |
| Subheading 1 | Outfit | 28 | 36 |
| Subheading 2 | Outfit | 24 | 32 |
| Body 1 | Outfit | 20 | 28 |
| Body 2 | Outfit | 16 | 24 |
| Body 3 | Outfit | 14 | 20 |
| Caption | Outfit | 12 | 16 |

## Colours

Each scale runs from 0 (lightest) to 9 (darkest). Step 5 of Primary and Secondary is the exact brand colour.

| Step | Primary | Secondary | Greyscale | Error |
|---|---|---|---|---|
| 0 | `#F0FCF2` | `#FFF7F1` | `#FFFFFF` | `#FFF4F2` |
| 1 | `#C3E5C9` | `#FCE2CF` | `#F5F5F5` | `#FDD0CA` |
| 2 | `#90CF9D` | `#FBCCAB` | `#E8E8E8` | `#FCAAA0` |
| 3 | `#5BB873` | `#F8B685` | `#D4D4D4` | `#FA8174` |
| 4 | `#2F9D53` | `#F59F5D` | `#AEAEAE` | `#F0544A` |
| **5** | **`#15803D`** | **`#EC8A35`** | `#868686` | `#DC2626` |
| 6 | `#01672D` | `#C2690A` | `#636363` | `#B80A14` |
| 7 | `#004F20` | `#944D00` | `#454545` | `#91000A` |
| 8 | `#003814` | `#673400` | `#292929` | `#6B0004` |
| 9 | `#002209` | `#3E1C00` | `#0F0F0F` | `#460203` |

In Figma, the `Color` collection (`primary`, `secondary`, `greyscale`, `error`) points to `green`, `orange`, `grey` and `red` in `Primitives`.

## Spacing and radius

Both use the same ten values: 4, 8, 12, 16, 20, 24, 28, 32, 36, 40.

In Figma, use `spacing/4` to `spacing/40` for gaps and padding, and `radius/4` to `radius/40` for corners. Both collections point to `scale` in `Primitives`.

## Icons

Vuesax icon set, which replaces the Solar Icon Set. Confirm the licence terms before release.

997 icons in six styles (`linear`, `bold`, `outline`, `twotone`, `bulk`, `broken`), in the Icon pack section on the Components page. Each icon is a 24px component set with a `Style` property.

Every icon in the pack uses `greyscale/7` (`#454545`). Keep that as the default, and change it only where the background or meaning needs it: white on green or dark backgrounds, green for brand and success, and the label colour inside buttons.

Use `outline` for interface icons and `bold` for alert status icons. `outline` looks the same as `linear` but is made of filled shapes, so it scales down cleanly and takes the component's colour. `linear` uses live strokes, which stay thick at 16px and don't pick up the colour.

| Use | Icon | Style |
|---|---|---|
| Add (button, icon button) | `add-circle` | outline |
| Forward arrow (button) | `Line arrow-right` | outline |
| Dropdown (select) | `arrow-down` (the chevron, node `63:28874`) | outline |
| Person (text field) | `user` | outline |
| Info (text field) | `info-circle` | outline |
| Field error | `warning-2` | outline |
| Close (alert, dialog) | `close-circle` | outline |
| Invoicing (chip) | `receipt-item` | outline |
| Alert: success | `tick-circle` | bold |
| Alert: warning | `danger` | bold |
| Alert: info | `info-circle` | bold |
| Alert: error | `warning-2` | bold |

Website Pages uses `outline` icons from the same pack, and `tick-circle` in `bold` for the filled green ticks. Vuesax has no bare tick, bare cross or diagonal arrow, so use `tick-circle`, `close-circle` and `Line arrow-right`. The Tax GO logo and the gradient illustrations are artwork, not icons, so they stay as they are.

Some names repeat in the pack, so check the drawing as well as the name. Most `outline` and `bold` icons are a single shape, so they keep the component's colour when swapped. The exceptions are 70 `bold` icons with lighter parts, mostly brand logos.

## Components

On the Components page:

- Actions: Button, Icon button
- Forms: Text field, Select, Text area, Checkbox, Radio, Switch
- Navigation: Tab, Tabs, Menu item, Menu
- Display: Badge, Chip, Avatar, Card
- Feedback: Alert, Tooltip, Dialog

Effect styles: `Focus ring`, `Shadow/Medium`, `Shadow/Large`.

Errors use Error 5. Use the Danger button for actions that delete or can't be undone, and Secondary for warnings.
