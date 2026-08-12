# FE-05 Accessible Component Notes

## What I built

I built three interactive components from scratch in React and TypeScript:

- Disclosure
- Tabs
- Modal Dialog

The components were implemented without a component library and tested using the keyboard.

## Comparison with shadcn/ui

After completing my own implementations, I installed shadcn/ui and added its Dialog and Tabs components. The generated components use Base UI primitives for the underlying interaction and accessibility behavior.

### 1. Focus management

My Modal manually implements focus trapping. I find the focusable elements inside the dialog and handle Tab and Shift+Tab to keep focus inside the modal.

The shadcn Dialog delegates this behavior to the Base UI Dialog primitive, so the component does not need to manually implement the focus trap.

### 2. Keyboard navigation

My Tabs component manually handles Arrow Left, Arrow Right, Home, and End key presses and moves focus between the tabs.

The shadcn Tabs component uses the Base UI Tabs primitive, which handles the tab interaction behavior instead of requiring me to implement the keyboard logic myself.

### 3. Accessible dialog structure

My Modal manually uses `role="dialog"`, `aria-modal`, and `aria-labelledby` to describe the dialog.

The shadcn implementation provides dedicated `DialogTitle` and `DialogDescription` primitives and an accessible close button with visually hidden text.

### 4. Component composition

My Modal and Tabs are implemented as single components with their behavior and structure combined.

shadcn separates the functionality into smaller reusable components such as `DialogTrigger`, `DialogContent`, `DialogTitle`, `TabsList`, `TabsTrigger`, and `TabsContent`.

## What I learned

The main lesson was that accessible components require more than making them visually interactive. Keyboard behavior, focus management, semantic roles, and accessible names all need to be considered.

Building the components myself first made it easier to understand what accessibility behavior a component library is providing automatically.