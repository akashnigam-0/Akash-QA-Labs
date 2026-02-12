# Akash QA Labs - Product Requirements Document

## Original Problem Statement
Create a modern, high-conversion website for a freelance QA Automation Consultant and SDET who provides on-demand testing services to startups, freelancers, and small companies.

**Brand**: Akash QA Labs  
**Tagline**: "Ship Faster. Break Less. Test Smarter."

## User Personas
- **Primary**: Startup founders and CTOs looking for cost-effective QA solutions
- **Secondary**: Product managers in small teams needing flexible testing support
- **Tertiary**: Freelance developers requiring professional testing services

## Core Requirements (Static)
1. Modern, professional landing page with dark/light theme toggle
2. Single-page application with smooth scrolling navigation
3. Conversion-optimized design with clear CTAs
4. Fully responsive (mobile-first approach)
5. High-quality professional images
6. SEO-friendly structure
7. Contact form for lead generation
8. Trust-building elements (testimonials, stats, certifications)

## Architecture
- **Frontend**: React with Tailwind CSS
- **UI Components**: Shadcn/ui components
- **Theme**: next-themes for dark/light mode
- **Toast Notifications**: Sonner
- **Color Scheme**: Dark slate background with emerald green accents
- **Default Theme**: Dark mode

## What's Been Implemented (December 12, 2024)

### Phase 1: Initial Frontend with Mock Data
✅ All 9 sections created with professional design
✅ Mock data structure in place
✅ Dark/light theme toggle
✅ Responsive design

### Phase 2: Enhanced Interactive Design & Personal Details Update
✅ **Updated Personal Information**
- Name: Akash Nigam
- Email: 0akashnigam@gmail.com  
- LinkedIn: https://www.linkedin.com/in/akash-nigam-87a689201/
- Removed WhatsApp and phone contact methods

✅ **Enhanced Design & Interactivity**
- Inter font family for modern typography
- Gradient text effects on hero section
- Floating animated orbs in background
- Custom CSS animations: float, shimmer, gradient-shift
- Enhanced card hover effects with shimmer animation
- Glow effects on interactive elements
- Glass morphism styling
- Custom scrollbar with emerald accent
- Improved button shadows and hover states
- Enhanced header with gradient logo text
- SEO-optimized meta tags and title

✅ **Interactive Elements**
- Smooth scroll animations
- Card hover effects with transform and shadow
- Icon scale and rotation on hover
- Button lift effects
- Gradient animated backgrounds
- Pulse animations on decorative elements
- Enhanced focus states with emerald glow
✅ **Header Component**
- Sticky navigation with smooth scroll
- Theme toggle (dark/light mode)
- Responsive mobile menu
- CTA button

✅ **Hero Section**
- Compelling headline and subtext
- Two CTAs (Book Consultation, View Services)
- Quick stats display (10+ projects, 95% satisfaction, 24hr response)
- Professional hero image
- Animated scroll indicator

✅ **About Section**
- Two-column layout with image
- Key expertise list (8 items)
- Professional description
- Certification badge

✅ **Services Section**
- 6 service cards in 3x2 grid
- Icons from lucide-react
- Hover effects and animations
- Services: Automation Testing, Manual QA, Framework Setup, CI/CD Integration, Part-Time Support, Quality Audit

✅ **Why Choose Me Section**
- 9 benefits listed with checkmark icons
- Cost comparison card
- Trust indicators

✅ **Process Section**
- 4-step process visualization
- Step numbers with connecting arrows
- Clear descriptions for each step

✅ **Testimonials Section**
- 3 testimonial cards
- 5-star ratings
- Trust statistics (100% retention, 5.0 rating, 50+ test suites)

✅ **Pricing Section**
- 3 pricing tiers
- "Most Popular" badge on middle option
- Feature lists with checkmarks
- CTA buttons

✅ **Tech Stack Section**
- 10 technology badges
- Icons for each tech (Playwright, Selenium, JavaScript, TypeScript, etc.)
- Hover effects

✅ **Contact Section**
- Contact form (Name, Email, Company, Message)
- Alternative contact methods (Email, LinkedIn, WhatsApp)
- Response time card
- Availability information
- Mock form submission with toast notification

✅ **Footer**
- Brand information
- Quick links
- Contact info
- Copyright notice

### Design Elements Implemented
- Dark slate background (#0a0e14 approximately)
- Emerald green accent color (#10b981)
- Glass-morphism effects on cards
- Smooth hover transitions
- Micro-animations
- Proper spacing and whitespace
- Professional typography
- Grid-pattern background
- Custom animations (fadeInUp, pulse effects)

### Mock Data Structure
- `/app/frontend/src/data/mock.js` contains:
  - Services data
  - Benefits list
  - Process steps
  - Testimonials
  - Tech stack
  - Pricing models
  - Expertise areas

## Prioritized Backlog

### P0 - High Priority (Next Phase)
1. **Backend Development**
   - Contact form API endpoint
   - Email notification system
   - Form submission storage in MongoDB
   - Email service integration (e.g., SendGrid, Nodemailer)

2. **Frontend-Backend Integration**
   - Remove mock.js data for contact form
   - Connect form to API
   - Add proper error handling
   - Loading states for form submission

### P1 - Medium Priority
1. **SEO Optimization**
   - Meta tags
   - Open Graph tags
   - Structured data markup
   - Sitemap generation

2. **Analytics Integration**
   - Google Analytics / Plausible
   - Conversion tracking
   - CTA click tracking

3. **Performance Optimization**
   - Image lazy loading
   - Code splitting
   - Performance audit

### P2 - Future Enhancements
1. **Blog Section** (for SEO and thought leadership)
2. **Case Studies** (detailed project showcases)
3. **Testimonial Video Integration**
4. **Live Chat Widget**
5. **Newsletter Signup**
6. **Portfolio/Projects Gallery**
7. **Client Logo Section**
8. **FAQ Section**
9. **Booking Calendar Integration** (Calendly)

## Next Tasks
1. User testing of frontend (gather feedback)
2. Update placeholder contact information (email, LinkedIn, WhatsApp)
3. Backend API development for contact form
4. Email service setup for form submissions
5. Database schema for contact inquiries
6. Full testing (frontend + backend)

## Notes
- All mock data is clearly separated in `/app/frontend/src/data/mock.js`
- Contact form currently logs to browser console
- All images sourced from Unsplash (professional, license-free)
- Design follows modern SaaS landing page best practices
- No prohibited gradients or emoji icons used
- Lucide-react icons used throughout
