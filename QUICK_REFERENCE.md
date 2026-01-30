# 🎨 Quick Design Reference Guide

## Color Codes & Usage

```
┌─ PRIMARY BLUE (Trust & Professional) ─┐
│ Hex: #2563eb → #3b82f6               │
│ Tailwind: from-blue-600 to-blue-500  │
│ Usage: Main buttons, primary actions  │
│ Hover: from-blue-700 to-blue-600     │
└────────────────────────────────────────┘

┌─ EMERALD GREEN (Health & Success) ──┐
│ Hex: #059669 → #10b981              │
│ Tailwind: from-emerald-600 to-500   │
│ Usage: Secondary actions, success    │
│ Hover: from-emerald-700 to-600      │
└────────────────────────────────────────┘

┌─ SLATE (Professional Text/BG) ──────┐
│ Hex: #0f172a to #f8fafc            │
│ Text: slate-900 (headings)           │
│       slate-600 (body)               │
│       slate-700 (labels)             │
│ Background: white, slate-50/100      │
└────────────────────────────────────────┘

┌─ ACCENT COLORS ───────────────────────┐
│ Stars:   yellow-500 (#eab308)        │
│ Success: green-600 (#16a34a)         │
│ Error:   red-600 (#dc2626)           │
│ Warning: orange-600 (#ea580c)        │
│ Info:    blue-600 (#2563eb)          │
└────────────────────────────────────────┘
```

---

## Button Styles

### Primary CTA (Main Actions)
```tsx
className="bg-gradient-to-r from-blue-600 to-blue-500 
           hover:from-blue-700 hover:to-blue-600 
           text-white shadow-lg h-11 rounded-lg font-bold"
```
**Usage:** Login, Book Now, Main CTA buttons

### Secondary CTA (Alternative Actions)
```tsx
className="bg-gradient-to-r from-emerald-600 to-emerald-500 
           hover:from-emerald-700 hover:to-emerald-600 
           text-white shadow-lg h-11 rounded-lg font-bold"
```
**Usage:** Register, secondary actions

### Outline Button (Less Important)
```tsx
className="border-2 border-slate-300 text-slate-700 
           hover:bg-slate-50 h-11 rounded-lg font-semibold"
```
**Usage:** Cancel, Learn More, secondary buttons

---

## Text Styles

### Heading 1 (Page Title)
```tsx
className="text-5xl font-bold text-slate-900 leading-tight"
```
**Example:** "Your Health, Our Priority"

### Heading 2 (Section Title)
```tsx
className="text-3xl font-bold text-slate-900"
```
**Example:** "Book Appointment"

### Heading 3 (Card Title)
```tsx
className="text-xl font-bold text-slate-900"
```
**Example:** "Dr. Rajesh Kumar"

### Body Text
```tsx
className="text-base text-slate-600 leading-relaxed"
```

### Label/Helper Text
```tsx
className="text-sm font-semibold text-slate-700"
```

### Muted Text
```tsx
className="text-xs text-slate-500"
```

---

## Card/Container Styles

### Standard Card
```tsx
className="bg-white shadow-lg hover:shadow-2xl 
           border-0 rounded-lg p-6 transition-all"
```

### Card with Gradient Header
```tsx
className="overflow-hidden border-0 shadow-lg"
// Header:
className="bg-gradient-to-r from-blue-50 to-emerald-50 
           border-b border-blue-100 p-6"
```

### Accent Top Border
```tsx
className="border-0 shadow-lg overflow-hidden"
// Top element:
className="h-1 bg-gradient-to-r from-blue-600 to-emerald-500"
```

---

## Input Field Styles

### Standard Input
```tsx
className="h-11 px-4 py-3 border-2 border-slate-300 
           rounded-lg bg-white text-slate-900
           focus:border-blue-500 focus:ring-2 focus:ring-blue-200
           placeholder-slate-400 transition-all"
```

### Large Input (Textarea)
```tsx
className="h-24 px-4 py-3 border-2 border-slate-300 
           rounded-lg bg-white text-slate-900
           focus:border-blue-500 focus:ring-2 focus:ring-blue-200
           resize-none placeholder-slate-400"
```

---

## Icon Box Styles

### Colored Icon Box
```tsx
className="h-12 w-12 rounded-xl bg-blue-50 
           flex items-center justify-center"
// Icon:
className="h-6 w-6 text-blue-600"
```

### Gradient Icon Box (Button)
```tsx
className="h-12 w-12 rounded-xl bg-gradient-to-br 
           from-blue-600 to-blue-500 
           flex items-center justify-center text-white"
```

---

## Layout Patterns

### Grid Layout (3 Columns)
```tsx
className="grid md:grid-cols-3 gap-6"
```

### Grid Layout (4 Columns)
```tsx
className="grid md:grid-cols-4 gap-4"
```

### Split Layout (Hero)
```tsx
className="grid md:grid-cols-2 gap-12 items-center"
```

### Flex Space Between
```tsx
className="flex justify-between items-center gap-4"
```

---

## Spacing Reference

### Padding
```
p-4  = 1rem     (Small cards)
p-6  = 1.5rem   (Standard)
p-8  = 2rem     (Large sections)
```

### Margin/Gap
```
space-y-2 = 0.5rem between
space-y-4 = 1rem between
space-y-6 = 1.5rem between
space-y-8 = 2rem between

gap-2 = 0.5rem
gap-4 = 1rem
gap-6 = 1.5rem
```

---

## Shadow Reference

### Light Shadow
```
shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
```

### Medium Shadow
```
shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
```

### Large Shadow (Hover)
```
shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1)
```

### Extra Large Shadow (Heavy Hover)
```
shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25)
```

---

## Border Radius Reference

### Subtle
```
rounded-lg: 0.5rem
```

### Medium
```
rounded-xl: 0.75rem
```

### Large
```
rounded-2xl: 1rem
```

### Full (Circle)
```
rounded-full: 9999px
```

---

## Transition/Animation Reference

### Fast (Hover effects)
```
duration-200
```

### Normal (Page transitions)
```
duration-300
```

### Easing
```
ease-out: cubic-bezier(0, 0, 0.2, 1)
ease-in-out: cubic-bezier(0.4, 0, 0.2, 1)
```

---

## Common Component Combinations

### Hero Section
```tsx
<div className="bg-gradient-to-br from-slate-50 to-blue-50">
  <h1 className="text-5xl font-bold text-slate-900">Title</h1>
  <p className="text-xl text-slate-600 mt-4">Description</p>
  <Button className="bg-gradient-to-r from-blue-600 to-blue-500 
                     hover:from-blue-700 hover:to-blue-600 mt-6">
    Get Started
  </Button>
</div>
```

### Feature Card
```tsx
<Card className="shadow-lg hover:shadow-2xl border-0">
  <div className="h-12 w-12 rounded-xl bg-blue-50">
    <IconComponent className="h-6 w-6 text-blue-600" />
  </div>
  <h3 className="text-xl font-bold text-slate-900 mt-4">Feature Title</h3>
  <p className="text-slate-600 mt-2">Feature description</p>
</Card>
```

### Doctor Profile Card
```tsx
<Card className="shadow-lg hover:shadow-2xl border-0 overflow-hidden">
  <div className="h-1 bg-gradient-to-r from-blue-600 to-emerald-500"></div>
  <img src={avatar} className="h-32 w-32 rounded-2xl mx-auto -mt-16" />
  <h3 className="text-xl font-bold text-slate-900 text-center mt-4">Dr. Name</h3>
  <p className="text-slate-600 text-center mt-1">Specialization</p>
  <Button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-blue-500
                     hover:from-blue-700 hover:to-blue-600">
    Book Now
  </Button>
</Card>
```

### Form Group
```tsx
<div className="space-y-3">
  <Label className="text-sm font-bold text-slate-700">Label Text</Label>
  <Input className="h-11 border-2 border-slate-300 rounded-lg
                    focus:border-blue-500 focus:ring-2 focus:ring-blue-200" />
</div>
```

---

## Quick Copy-Paste Classes

### Primary Button (Full)
```
bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white shadow-lg h-11 rounded-lg font-bold
```

### Input Field (Full)
```
h-11 px-4 py-3 border-2 border-slate-300 rounded-lg bg-white text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 placeholder-slate-400 transition-all
```

### Card (Full)
```
bg-white shadow-lg hover:shadow-2xl border-0 rounded-lg p-6 transition-all
```

### Heading 1 (Full)
```
text-5xl font-bold text-slate-900 leading-tight
```

### Heading 2 (Full)
```
text-3xl font-bold text-slate-900
```

### Body Text (Full)
```
text-base text-slate-600 leading-relaxed
```

---

## Color Quick Reference

| Element | Light | Dark |
|---------|-------|------|
| Background | white, slate-50 | slate-900 |
| Text | slate-900 | white |
| Secondary Text | slate-600 | slate-300 |
| Borders | slate-200/300 | slate-700 |
| Primary Button | from-blue-600 to-blue-500 | (same) |
| Secondary Button | from-emerald-600 to-emerald-500 | (same) |
| Success | green-600 | green-400 |
| Error | red-600 | red-400 |
| Warning | orange-600 | orange-400 |

---

## Responsive Classes Cheat Sheet

```
Mobile First:
className="block md:flex"      // Block on mobile, flex on md+
className="w-full md:w-1/2"    // Full width on mobile, 50% on md+
className="text-sm md:text-base" // Smaller text on mobile
className="p-4 md:p-6"         // Less padding on mobile
className="grid-cols-1 md:grid-cols-3" // 1 column on mobile, 3 on md+
className="flex-col md:flex-row" // Column on mobile, row on md+
```

---

## Hover & Focus Effects

### Button Hover
```
hover:from-blue-700 hover:to-blue-600 hover:shadow-xl
```

### Card Hover
```
hover:shadow-2xl transition-all duration-300
```

### Text Link Hover
```
text-blue-600 hover:text-blue-700 transition-colors
```

### Input Focus
```
focus:border-blue-500 focus:ring-2 focus:ring-blue-200
```

---

## Usage Checklist

When adding new components:
- [ ] Use gradient backgrounds (primary or secondary)
- [ ] Add shadow effects (lg or xl)
- [ ] Set proper text colors (slate-900, slate-600, slate-700)
- [ ] Include focus states on inputs
- [ ] Add hover effects to interactive elements
- [ ] Use proper spacing (p-6, space-y-4, gap-6)
- [ ] Make it responsive (md: breakpoints)
- [ ] Test accessibility (color contrast, focus rings)
- [ ] Round corners appropriately (rounded-lg)
- [ ] Keep transitions smooth (duration-200/300)

---

This is your **complete design system reference**. Use these patterns consistently throughout the project! 🎨
