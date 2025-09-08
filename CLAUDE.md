# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an SEO Meta Tag Checker system built with Next.js that analyzes web pages for SEO optimization. The application provides a 100-point scoring system based on various SEO criteria including title tags, meta descriptions, canonical URLs, Open Graph tags, and Twitter Card tags.

## Common Development Commands

### Development
- `npm run dev` - Start development server on port 3000
- `npm run build` - Build production application
- `npm run start` - Start production server
- `npm run lint` - Run ESLint checks

### Key Dependencies
- **Next.js 14.0.4** - React framework with API routes
- **React 18.2.0** - UI library
- **Axios 1.6.2** - HTTP client for fetching web pages
- **Cheerio 1.0.0-rc.12** - HTML parsing for SEO tag extraction
- **Tailwind CSS 3.3.6** - Utility-first CSS framework

## Architecture Overview

### Core Components

**Frontend (`pages/index.js`)**
- React component with URL input form
- Real-time SEO analysis display
- Google SERP preview and social media preview
- Color-coded status indicators (pass/warning/error)
- Responsive design using Tailwind CSS

**Backend API (`pages/api/check-seo.js`)**
- POST endpoint that fetches and analyzes web pages
- HTML parsing using Cheerio
- SEO validation logic with scoring algorithm
- Error handling for network issues and invalid URLs

### SEO Validation Logic

The system evaluates SEO elements with the following scoring weights:
- **Page Title (30%)**: Optimal length 30-60 characters
- **Meta Description (25%)**: Optimal length 50-160 characters  
- **Canonical URL (15%)**: Must be valid URL format
- **Open Graph Tags (15%)**: og:title, og:description, og:image, og:url
- **Twitter Card (15%)**: twitter:card, twitter:title, twitter:description, twitter:image

### Status Types
- **pass**: Element meets SEO best practices
- **warning**: Element needs improvement but isn't critical
- **error**: Element is missing or severely problematic

## Key Implementation Details

### API Flow
1. Receives URL via POST request
2. Fetches HTML using Axios with 10-second timeout
3. Parses HTML with Cheerio to extract meta tags
4. Validates each element against SEO rules
5. Calculates weighted score (0-100)
6. Returns structured analysis with recommendations

### Frontend State Management
- Uses React hooks for URL input, loading states, and results
- Conditional rendering based on analysis completion
- Real-time status color coding and progress bars
- Responsive grid layout for different screen sizes
- Chinese UI with status indicators (✓ 通过, ⚠ 警告, ✗ 错误)

### Scoring Algorithm
- Full points for "pass" status
- 50% partial credit for "warning" status
- No points for "error" status
- Open Graph and Twitter Card scores averaged across their sub-elements

### Security Considerations
- 10-second timeout prevents hanging requests
- User-Agent header set to avoid blocking
- Server-side only (no client-side API calls to external sites)
- Input validation for URL format

## Configuration Files

- **next.config.js**: Basic Next.js config with React strict mode and SWC minification
- **tailwind.config.js**: Standard Tailwind CSS configuration
- **pages/_app.js**: Basic app wrapper with global styles import
- **styles/globals.css**: Tailwind CSS imports with system font stack

## Development Notes

- The application runs on port 3000 by default (not 3001 as mentioned in some docs)
- All SEO analysis happens server-side to avoid CORS issues
- The scoring algorithm provides partial credit for warnings (50% of full points)
- Social media previews fall back to basic meta tags if OG tags are missing
- The interface is fully localized in Chinese
- No environment variables or additional configuration required for basic operation
- Uses Pages Router architecture (not App Router)