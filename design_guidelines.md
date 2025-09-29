# Floating Avatars Design Guidelines

## Design Approach
**Creative Interactive Experience** - This project takes inspiration from experimental web design and creative coding demos, focusing on playful interaction and visual delight. The design should feel modern, clean, and engaging while letting the floating animation be the hero feature.

## Core Design Principles
- **Animation-First**: The floating avatars are the primary experience
- **Minimal Interference**: UI elements should not distract from the floating effect
- **Responsive Fluidity**: Animation should work beautifully across all screen sizes
- **Clean Aesthetics**: Simple, modern design that enhances the floating effect

## Color Palette
**Background**: Light neutral (240 240 240) for optimal avatar contrast
**Accent Colors**: Subtle blues (220 15% 85%) for any UI elements
**Text**: Dark grays (0 0% 20%) for minimal text overlays if needed

## Typography
- **Primary**: Inter or system fonts via Google Fonts
- **Weights**: Regular (400) and Medium (500) only
- **Minimal Text**: Keep any text overlays very minimal

## Layout System
**Spacing**: Use Tailwind units of 4, 6, and 8 for any UI elements (p-4, m-6, h-8)
**Full Viewport**: The animation should utilize the entire screen space
**No Traditional Layout**: Avoid header/footer/sidebar constraints

## Component Library

### Core Elements
- **Floating Avatars**: 80px rounded rectangles (border-radius: 15px) with smooth physics
- **Optional Controls**: Minimal floating controls if needed (play/pause, speed adjustment)
- **Loading State**: Simple fade-in for avatars as they initialize

### Avatar Specifications
- **Size**: 80px × 80px consistently
- **Shape**: Rounded rectangles with 15px border radius
- **Shadow**: Subtle drop shadow (0 2px 8px rgba(0,0,0,0.1)) for depth
- **Quality**: High-resolution images that scale well

### Interactive Elements
- **Hover Effects**: Slight scale animation when hovering over avatars (transform: scale(1.05))
- **Click Response**: Optional gentle bounce effect on avatar click
- **Boundary Feedback**: Smooth bouncing physics at screen edges

## Visual Enhancements
- **Subtle Gradients**: Optional very subtle radial gradient overlay from center
- **Performance**: Optimize animations for 60fps smoothness
- **Accessibility**: Respect reduced motion preferences with CSS media queries

## Images
**Avatar Collection**: 9 diverse, high-quality profile images or placeholder avatars
- **Style**: Consistent visual treatment (same lighting, saturation)
- **Format**: Web-optimized (WebP preferred, JPG fallback)
- **Diversity**: Varied representation in avatar selection
- **No Hero Image**: The floating animation itself is the visual centerpiece

## Technical Considerations
- **Responsive Boundaries**: Animation boundaries adapt to viewport size
- **Performance**: Use requestAnimationFrame for smooth 60fps animation
- **Cross-Browser**: Ensure consistent physics across browsers
- **Mobile**: Touch-friendly with appropriate scaling for smaller screens

This design creates a captivating, minimalist experience where the floating avatar animation takes center stage in a clean, modern presentation.