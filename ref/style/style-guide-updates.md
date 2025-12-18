# Style Guide Updates Task List

> Comprehensive comparison between `ref/style/index.html` (reference) and `src/pages/StyleGuidePage.tsx` (current implementation)
>
> **Goal:** Add/update components missing from the Style Guide page to align with the reference. Do NOT remove additional components and do NOT modify `ref/style/index.html`.

---

## Summary

The reference style guide (`ref/style/index.html`) and the current React implementation (`src/pages/StyleGuidePage.tsx`) are largely aligned, but several elements need to be added, updated, or corrected to achieve full parity.

---

## 1. Navigation Section

### Missing/Different Elements

| Item | Reference | Current | Action |
|------|-----------|---------|--------|
| Navigation links | Overview, Colors, Typography, Components, Charts, **Animations** | Overview, Colors, Typography, Components, Charts | **ADD** "Animations" nav link |
| Skip link | `<a href="#main-content" class="skip-link">Skip to main content</a>` | Not present | **ADD** skip link for accessibility |
| "View Example App" button | Present in nav actions | Not present (has "View Landing Page") | **CONSIDER** adding "View Example App" link or keep as-is since it's React-specific |

### Tasks

- [ ] Add "Animations" to NavbarNav links
- [ ] Add skip link component for accessibility (skip to `#main-content`)

---

## 2. Hero Section

### Missing/Different Elements

| Item | Reference | Current | Action |
|------|-----------|---------|--------|
| Buttons | "Explore Components" + "View Example App" | "Explore Components" + "View Landing Page" | OK - React-specific variation |
| Button styling | `btn-ripple` class on primary button | MagneticButton wrapper | OK - enhanced in React |

### Tasks

- [ ] No critical changes needed - React implementation has enhanced interactions

---

## 3. Color System Section

### Missing/Different Elements

| Item | Reference | Current | Action |
|------|-----------|---------|--------|
| Semantic colors hex values | Not shown in reference swatches | Shown in current | OK - current is more detailed |
| Extended Palette - Slate | Not in reference | Present in current | OK - current is more comprehensive |
| Extended Palette - Warm | Not in reference | Present in current | OK - current is more comprehensive |
| Chart Colors | Not in reference | Present in current | OK - current is more comprehensive |

### Tasks

- [ ] No changes needed - current implementation exceeds reference

---

## 4. Typography Section

### Missing/Different Elements

| Item | Reference | Current | Action |
|------|-----------|---------|--------|
| Font family cards | 3 cards (Display, Body, Monospace) | 3 cards | OK - aligned |
| Type scale | 11 sizes (7xl to xs) | 11 sizes | OK - aligned |

### Tasks

- [ ] No changes needed - aligned

---

## 5. Components Section

### 5.1 Buttons

| Item | Reference | Current | Action |
|------|-----------|---------|--------|
| Variants | Primary, Secondary, Ghost, Outline, Disabled | Primary, Secondary, Ghost, Outline, Disabled, **Loading** | OK - current has extra |
| Sizes | Extra Small, Small, Default, Large, Extra Large | Extra Small, Small, Medium, Large, Extra Large | OK - naming differs slightly |
| Ripple effect | `btn-ripple` class | Not shown | **CONSIDER** adding ripple effect demo |

### Tasks

- [ ] Consider adding ripple effect demonstration

---

### 5.2 Badges

| Item | Reference | Current | Action |
|------|-----------|---------|--------|
| Variants | Default, Copper, Navy, Success, Warning, Error, Info, Pill, Large | Solid, Soft, Outline + colors + Large | **UPDATE** badge demos to match reference variants |
| badge-copper | Present | Not shown (uses color="copper" pattern) | **ADD** Copper variant demo |
| badge-navy | Present | Not shown | **ADD** Navy variant demo |
| badge-pill | Present | Not shown | **ADD** Pill variant demo |
| badge-default | Present | Not explicitly shown | **ADD** Default variant demo |

### Tasks

- [ ] Add badge variant demos: Default, Copper, Navy, Pill
- [ ] Verify Badge component supports all reference variants

---

### 5.3 Alerts

| Item | Reference | Current | Action |
|------|-----------|---------|--------|
| Variants | Success, Warning, Error, Info | Success, Warning, Error, Info | OK - aligned |
| Alert structure | Icon + Title + Message | Icon + Title + Message (dismissible) | OK - current enhanced |
| Alert title text | "Information" | "Information" | OK - aligned |

### Tasks

- [ ] No changes needed - aligned

---

### 5.4 Form Elements

| Item | Reference | Current | Action |
|------|-----------|---------|--------|
| Text Input | Present | Present | OK |
| Required Field | Present with asterisk styling | Present | OK |
| Select | Present | Present | OK |
| Error State | Present with error message | Present | OK |
| Textarea | Present with hint | Present with helper text | OK |
| Checkbox | Not in reference form section | Present in current | OK - current more complete |
| Radio | Not in reference form section | Present in current | OK - current more complete |
| Toggle | Not in reference form section | Present in current | OK - current more complete |

### Tasks

- [ ] No changes needed - current is more comprehensive

---

### 5.5 Cards

| Item | Reference | Current | Action |
|------|-----------|---------|--------|
| Basic Card | Present | Present | OK |
| Elevated Card | Present | Present | OK |
| Interactive Card | `card-interactive card-elevated` | Card variant="elevated" | **VERIFY** interactive card hover state |
| Card with Footer | Not in reference | Present in current | OK - current more complete |

### Tasks

- [ ] Verify interactive card has proper hover state matching reference

---

### 5.6 Avatars

| Item | Reference | Current | Action |
|------|-----------|---------|--------|
| Sizes | XS, SM, MD, LG, XL, **2XL** | XS, SM, MD, LG, XL | **ADD** 2XL avatar size demo |
| Status indicators | online, busy, away, offline | online, busy, away, offline | OK - aligned |
| Avatar group | Present with +3 overflow | Present with max prop | OK - aligned |

### Tasks

- [ ] Add 2XL avatar size demonstration
- [ ] Verify Avatar component supports size="2xl"

---

### 5.7 Modal

| Item | Reference | Current | Action |
|------|-----------|---------|--------|
| Modal structure | Header, Body (with form), Footer | Header, Body (with form), Footer | OK - aligned |
| Close button style | `✕` character | showClose prop | OK - aligned |

### Tasks

- [ ] No changes needed - aligned

---

### 5.8 Missing from Current (present in reference)

None identified - current implementation is comprehensive.

---

### 5.9 Extra in Current (not in reference)

| Component | Notes |
|-----------|-------|
| Tabs | Present in current, not in reference - KEEP |
| Tooltips | Present in current, not in reference - KEEP |
| Dropdown | Present in current, not in reference - KEEP |
| Table | Present in current, not in reference - KEEP |
| Toast Notifications | Present in current, not in reference - KEEP |
| Spacing & Layout section | Present in current, not in reference - KEEP |

---

## 6. Charts Section

### 6.1 Chart Types

| Chart Type | Reference | Current | Action |
|------------|-----------|---------|--------|
| Bar Chart (vertical) | Present | Present | OK |
| **Horizontal Bar Chart** | Present ("Sales by Region") | **NOT PRESENT** | **ADD** Horizontal Bar Chart |
| Line Chart | Present | Present | OK |
| Donut Chart | Present with legend | Present with center content | **UPDATE** to include legend below chart |
| Pie Chart | Not in reference | Present in current | OK - current more complete |
| Gauge Chart | Present | Present | OK |
| Stat Cards | Present (2 cards) | Present (3 cards) | OK - current more complete |

### 6.2 Chart Features

| Feature | Reference | Current | Action |
|---------|-----------|---------|--------|
| Donut chart legend | Below chart with colored dots | Not shown | **ADD** legend display below DonutChart |
| Counter animation | `data-counter` attribute on stat values | Not animated | **CONSIDER** adding counter animation |
| Horizontal bar chart | Shows labels on left, values on right | Not present | **ADD** HorizontalBarChart component or variant |

### Tasks

- [ ] **HIGH PRIORITY:** Add Horizontal Bar Chart (Sales by Region example)
- [ ] Add legend below DonutChart matching reference layout
- [ ] Consider adding counter animation to stat card values

---

## 7. Progress & Loading Section

### 7.1 Progress Bars

| Item | Reference | Current | Action |
|------|-----------|---------|--------|
| Progress 25% | Present | Present | OK |
| Progress 60% (Large) | `progress-lg` class | size="lg" prop | OK |
| **Progress 85%** | Not in reference | Present in current (as third example) | OK - current shows more examples |
| Indeterminate | Present | Present | OK |

### Tasks

- [ ] No changes needed - current is comprehensive

---

### 7.2 Circular Progress

| Item | Reference | Current | Action |
|------|-----------|---------|--------|
| 3 sizes shown | sm (25%), md (60%), lg (85%) | sm (25%), md (50%), lg (75%), xl (92%) | **UPDATE** values to match reference: 25%, 60%, 85% |
| Size labels | Not shown | "Small", "Medium", "Large", "XL" | OK - current more descriptive |

### Tasks

- [ ] Update circular progress values to 25%, 60%, 85% to match reference

---

### 7.3 Spinners

| Item | Reference | Current | Action |
|------|-----------|---------|--------|
| Sizes | sm, md (default), lg, xl | sm, md, lg, xl | OK - aligned |

### Tasks

- [ ] No changes needed - aligned

---

### 7.4 Skeleton Loading

| Item | Reference | Current | Action |
|------|-----------|---------|--------|
| Avatar skeleton | `skeleton-avatar` | variant="circular" | OK |
| Text skeletons | 3 lines (60%, 80%, 40% width) | 3 lines (60%, 80%, 40% width) | OK - aligned |
| Skeleton Card | Not in reference section | Present in current | OK - current more complete |

### Tasks

- [ ] No changes needed - current is comprehensive

---

## 8. Gradient Borders Section

| Item | Reference | Current | Action |
|------|-----------|---------|--------|
| Static Gradient | Present | Present | OK |
| Copper Gradient | `gradient-border-copper` | colors prop | OK |
| Navy Gradient | `gradient-border-navy` | colors prop | OK |
| Animated Border | `animated-border` (3s default) | rotating + duration={3} | OK |
| Slow Animation | `animated-border-slow` | duration={6} | OK |
| Fast Animation | `animated-border-fast` | duration={1.5} | OK |

### Tasks

- [ ] No changes needed - aligned

---

## 9. Animations Section

### 9.1 Section Header

| Item | Reference | Current | Action |
|------|-----------|---------|--------|
| Section title | "Continuous Animations" | "Animation Components" | **UPDATE** title to "Continuous Animations" |
| Section description | "Organic animations and effects for visual interest." | "8 reusable animation wrappers with reduced-motion support." | **UPDATE** description to match reference |

### 9.2 Animation Demos

| Animation | Reference | Current | Action |
|-----------|-----------|---------|--------|
| Blob Morph | **3 blobs** (gradient, navy slow, copper fast) | 1 blob | **ADD** 2 more blob variants |
| Shimmer Text | 2 lines ("Shimmer Effect", "Beautiful animated text") | 1 line ("Shimmer") | **UPDATE** shimmer demo with both lines |
| Float Animation | 3 avatars (🚀, ⭐, 🎨) with staggered delays | 1 floating box | **UPDATE** to match reference (3 emoji avatars) |
| Pulse Animation | 2 pulsing circles (copper, navy) with glows | 1 pulsing circle | **ADD** second pulsing element with navy color |

### 9.3 Animation Component List

| Item | Reference | Current | Action |
|------|-----------|---------|--------|
| Component list grid | Not in reference | Present (8 components) | OK - current more informative |
| Marquee demo | Not in reference | Present | OK - current more complete |

### Tasks

- [ ] **Update section title** from "Animation Components" to "Continuous Animations"
- [ ] **Update section description** to "Organic animations and effects for visual interest."
- [ ] **Add 2 more blob morph variants** (navy slow, copper gradient fast)
- [ ] **Update shimmer text demo** to show 2 lines: "Shimmer Effect" (4xl) and "Beautiful animated text" (2xl)
- [ ] **Update float animation** to show 3 avatar elements with emojis (🚀, ⭐, 🎨) and staggered delays
- [ ] **Add second pulse element** with navy color and glow

---

## 10. Footer Section

| Item | Reference | Current | Action |
|------|-----------|---------|--------|
| Copyright text | "© 2024 Copper & Cooper. Designed for modern web applications." | "Designed for modern web applications." | **ADD** copyright text |
| "View Example App" link | Present | "Landing Page" link | OK - React-specific variation |
| Version badge | v5.0 | v5.0 | OK |

### Tasks

- [ ] Add copyright text "© 2024 Copper & Cooper." to footer

---

## Priority Summary

### High Priority (Critical Alignment)

1. [ ] Add Horizontal Bar Chart to Charts section
2. [ ] Update Animations section title and description
3. [ ] Add blob morph variants (3 total)
4. [ ] Update float animation (3 emoji avatars)
5. [ ] Add shimmer text second line

### Medium Priority (Enhancement)

6. [ ] Add DonutChart legend below chart
7. [ ] Add 2XL avatar size demo
8. [ ] Add badge variants: Default, Copper, Navy, Pill
9. [ ] Add second pulse animation element
10. [ ] Update circular progress values (25%, 60%, 85%)
11. [ ] Add "Animations" nav link

### Low Priority (Polish)

12. [ ] Add skip link for accessibility
13. [ ] Add copyright text to footer
14. [ ] Consider adding button ripple effect demo
15. [ ] Consider counter animation for stat cards

---

## Implementation Notes

### New Component Needed: HorizontalBarChart

The reference includes a horizontal bar chart ("Sales by Region") that shows:
- Labels on the left (North, South, East, West, Central)
- Horizontal bars extending right
- Values displayed at end of bars (120, 95, 145, 80, 110)

**Options:**
1. Add `orientation="horizontal"` prop to existing BarChart component
2. Create separate HorizontalBarChart component
3. Implement as CSS variant within BarChart

### Blob Morph Variants

Reference shows 3 blob variants:
1. `blob-gradient` - gradient background
2. `blob-slow` - navy background, slower animation
3. `blob-fast` - copper gradient, faster animation

Current implementation only shows one blob with inline styles.

### Float Animation

Reference shows 3 floating avatar elements with:
- Different emojis (🚀, ⭐, 🎨)
- Staggered animation delays (0s, 1s, 2s)
- XL avatar size with backgrounds

---

## Files to Modify

1. `src/pages/StyleGuidePage.tsx` - Main style guide page
2. `src/components/charts/index.ts` - May need to export HorizontalBarChart
3. `src/components/charts/HorizontalBarChart.tsx` - New component (if created)
4. `src/components/ui/Avatar.tsx` - Verify 2xl size support
5. `src/components/ui/Badge.tsx` - Verify all variant support

---

*Generated: 2024*
*Reference: ref/style/index.html*
*Target: src/pages/StyleGuidePage.tsx*
