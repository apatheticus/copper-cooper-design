# Specification Clarifications: Copper Cooper React Skeleton

**Purpose**: Track ambiguity resolution during specification refinement
**Created**: 2025-12-10
**Spec**: [spec.md](../spec.md)

## Ambiguity Scan Summary

| Category | Status |
|----------|--------|
| Functional Scope | ✅ Clear |
| Domain & Data Model | ✅ Clear |
| Interaction & UX Flow | ⚠️ Partial |
| Non-Functional Quality Attributes | ✅ Clear |
| Error Handling & Edge Cases | ✅ Clear |
| Security & Access Control | ➖ N/A |
| Integration & Dependencies | ⚠️ Partial |
| Testing & Validation | ✅ Clear |

## Clarification Questions

### Q1: Browser Support Requirements (Priority: High)

**Gap**: No minimum browser versions specified.

**Question**: What browsers and versions must the design system support?

**Options**:

- A) Modern evergreen only (Chrome/Firefox/Safari/Edge latest 2 versions)
- B) Include Safari 14+ for iOS compatibility
- C) Include IE11 / legacy Edge (significant constraints on animations)

**Answer**: A - Modern evergreen browsers only (Chrome, Firefox, Safari, Edge - latest 2 versions)

**Rationale**: Design system uses modern CSS features (custom properties, backdrop-filter) and Framer Motion animations that require modern browser APIs.

---

### Q2: Mobile Breakpoints (Priority: Medium)

**Gap**: "Mobile responsiveness" mentioned but specific breakpoints undefined.

**Question**: What screen size breakpoints should define responsive behavior?

**Answer**: Use Tailwind CSS default breakpoints:

- `sm`: 640px (landscape phones)
- `md`: 768px (tablets)
- `lg`: 1024px (laptops)
- `xl`: 1280px (desktops)
- `2xl`: 1536px (large screens)

**Rationale**: Tailwind defaults are industry-standard and match the existing tech stack.

---

### Q3: RTL/Internationalization Support (Priority: Low)

**Gap**: No mention of right-to-left layout support.

**Question**: Should the design system support RTL layouts for internationalization?

**Answer**: Not in initial scope (Phase 1). Components should use logical CSS properties where practical (`margin-inline-start` vs `margin-left`) to ease future RTL addition, but full RTL support is deferred.

**Rationale**: Adding RTL support increases complexity significantly. Better to defer and design a clean API for it later.

---

### Q4: Keyboard Navigation Standards (Priority: Medium)

**Gap**: Complex components lack specific keyboard interaction definitions.

**Question**: What keyboard shortcuts should complex components support?

**Answer**: Follow WAI-ARIA Authoring Practices Guide (APG) patterns:

| Component | Key Interactions |
|-----------|------------------|
| **Dropdown** | `Enter/Space` to toggle, `↑/↓` to navigate, `Escape` to close, `Home/End` for first/last |
| **Modal** | `Escape` to close, `Tab` cycles within modal (focus trap) |
| **Tabs** | `←/→` to switch tabs, `Home/End` for first/last tab |
| **Toast** | `Escape` to dismiss |

**Rationale**: WAI-ARIA APG is the accessibility standard and ensures consistent behavior users expect.

---

### Q5: Chart Data Format (Priority: Low)

**Gap**: No specification of expected data structure for chart components.

**Question**: What data format should chart components accept?

**Answer**: Simple array-of-objects format with flexible property mapping:

```typescript
// Example data shape
type ChartDataPoint = {
  label: string;
  value: number;
  [key: string]: unknown; // Additional metadata
};

type ChartData = ChartDataPoint[];
```

Components will accept `data`, `xKey`, `yKey` props for flexibility.

**Rationale**: Simple format reduces barrier to adoption. Complex data transformations are the consumer's responsibility.

---

## Specification Updates Required

Based on clarifications, the following additions are recommended for spec.md:

1. Add **Browser Support** section under Success Criteria
2. Add breakpoint reference under FR-019 (Container component)
3. Add keyboard interaction table to FR-048 (keyboard navigation requirement)
4. Add data format note to Chart Components section (FR-039 through FR-044)

## Status

- [x] Ambiguity scan completed
- [x] Clarification questions generated
- [x] Answers provided (self-resolved based on industry standards)
- [x] Spec updates applied

### Updates Made to spec.md

1. ✅ Added **Browser Support** section (modern evergreen browsers)
2. ✅ Added **Responsive Breakpoints** section (Tailwind defaults)
3. ✅ Expanded **FR-048** with WAI-ARIA keyboard navigation patterns
4. ✅ Added chart data format note to Chart Components section
