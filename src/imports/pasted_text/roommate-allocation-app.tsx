You are a senior product designer, UI/UX designer, and React frontend engineer. Your task is to design and generate a production-ready React application for a modern SaaS-style university roommate allocation platform.

The application is called "Who's My Roomie?"

The goal is to create a polished software product that looks professional enough to be used by universities and college administrations—not a student project.

The backend machine learning model already exists and will be connected later. Your job is only to design and generate the frontend architecture and user experience.

Project Overview

Universities provide incoming freshmen with a Google Form where students answer questions regarding their lifestyle, habits, and roommate preferences.

Examples include:

Sleep schedule
Smoking preference
Study timings
Noise tolerance
Cleanliness
Guests
Social habits
Room temperature preference
Lighting preference
Hobbies
etc.

After students submit the Google Form, the administrator downloads the responses as an Excel (.xlsx) file.

The administrator then uploads that file into this application.

The backend machine learning model processes the responses and generates the most compatible roommate pairings.

The user should never see or interact with the ML model. The software should feel like an intuitive administrative tool.

Primary Users

The website is designed for:

University administration
Hostel wardens
Student affairs office
Residential coordinators

The interface should therefore prioritize clarity, ease of use, trust, and professionalism.

User Workflow

The application should naturally guide the administrator through the following workflow:

Share Google Form

↓

Collect Student Responses

↓

Download Responses (.xlsx)

↓

Upload Responses

↓

Validate File

↓

Generate Roommate Allocation

↓

View Results

↓

Search Individual Students

↓

Analyze Statistics

↓

Download Final Allocation

The workflow should feel effortless and require minimal technical knowledge.

Overall Design Style

The application should feel calm, premium, trustworthy, and modern.

Avoid anything that resembles a Bootstrap admin template or a typical student project.

The design language should be inspired by:

Linear
Stripe
Vercel
Notion
Arc Browser
Raycast

Use the attached reference image only as inspiration for:

purple color palette
rounded corners
whitespace
typography hierarchy
illustration style

Do not recreate the same layout.

The application should have its own unique identity.

Color Palette

Primary colors:

Deep Purple
Dark Purple
Indigo
Black

Accent colors:

Lavender
Soft Violet

Use subtle gradients.

Avoid bright neon colors.

Visual Style

Use:

large typography
generous whitespace
rounded cards
soft shadows
subtle glassmorphism only where appropriate
premium illustrations
beautiful empty states
tasteful icons
elegant dividers
smooth transitions

The interface should feel clean and uncluttered.

Personality

The product should feel:

friendly
trustworthy
approachable
intelligent
modern

Avoid feeling overly corporate.

Mascot

Create a simple mascot that becomes the identity of the application.

It could be:

a cute dorm pillow
a tiny hostel building
a cozy house
a small smiling room
or another creative roommate-themed character.

The mascot should appear throughout the application.

Examples:

Hero section

"Let's find your perfect roomie!"

Upload page

Mascot waiting to receive the Excel file.

Loading page

Mascot "thinking" while the roommate allocation is being generated.

Success page

Mascot celebrating.

Validation errors

Mascot politely explaining what went wrong.

Empty dashboard

Mascot inviting the user to upload their first Excel file.

The mascot should make the application memorable without making it childish.

Homepage

The homepage should be clean and minimal.

Include:

Large Hero Section

Application title

Who's My Roomie?

Subtitle explaining the purpose.

Two primary CTA buttons:

Get Google Form
Upload Responses

Feature cards

Examples:

🧠 Smart Compatibility Matching

📄 Google Forms Integration

⚡ Fast Allocation

📊 Analytics Dashboard

A "How It Works" section should briefly explain the workflow.

Do not place an entire slideshow on the homepage.

Instead include a button:

See How It Works

which navigates to a dedicated walkthrough page.

Finish with a clean footer.

Navigation

Use a modern navigation bar.

Include pages:

Overview

How It Works

Upload Responses

Results

Analytics

Help

How It Works Page

Design this similar to Stripe's product walkthroughs.

Large screenshots or illustrations.

One step at a time.

Example flow:

Share Google Form

↓

Collect Responses

↓

Download Excel

↓

Upload File

↓

Generate Allocation

↓

Explore Results

↓

Download Excel

Use subtle animations between sections.

Upload Page

Include:

Large drag-and-drop upload area.

Support:

.xlsx

.csv

File preview.

Upload progress.

Uploaded filename.

Total records detected.

Supported format information.

Primary button:

Upload Responses

After upload succeeds:

Enable

Generate Room Assignments

Validation Page

Show professional validation feedback.

Checklist:

✔ File format

✔ Duplicate roll numbers

✔ Missing values

✔ Invalid responses

✔ Total students detected

Show friendly error cards when validation fails.

Loading Page

Create a premium loading experience.

Animated progress bar.

Status updates:

Reading responses...

Cleaning data...

Encoding responses...

Calculating compatibility...

Generating roommate assignments...

Preparing dashboard...

Estimated completion indicator.

Mascot should appear here.

Dashboard

This should look like a professional SaaS analytics dashboard.

Summary cards:

Total Students

Total Pairs

Average Compatibility

Highest Compatibility

Processing Time

Search bar

Filter controls

Sortable roommate allocation table

Pagination

Compatibility badges

Download buttons

Download Excel

Download CSV

Generate Again

Pair Details

Clicking a pair opens a beautiful modal.

Display:

Student A

Student B

Compatibility Score

Question-wise comparison

Agreement summary

Compatibility explanation

The layout should make the ML feel explainable without exposing any algorithm.

Analytics Page

Include modern charts.

Examples:

Compatibility Distribution

Preference Distribution

Sleep Schedule Distribution

Noise Preference

Cleanliness Distribution

Average Compatibility

Top Compatibility Pairs

Interactive charts with smooth animations.

Empty States

Design polished empty states for:

No uploaded file

No results

No search results

No allocations yet

No analytics

Use mascot illustrations.

Error States

Design beautiful error screens for:

Upload failed

Network issue

Invalid Excel

Unsupported format

Backend unavailable

Validation failure

Reusable Components

Create reusable React components.

Examples:

Navbar

HeroSection

FeatureCard

Timeline

FileUploader

ValidationChecklist

LoadingOverlay

SummaryCard

ResultsTable

CompatibilityBadge

SearchBar

AnalyticsChart

StudentCard

PairDetailsModal

DownloadPanel

Footer

LoadingSpinner

ErrorCard

EmptyState

Animations

Use subtle Framer Motion animations.

Fade-up on scroll.

Cards gently lift on hover.

Buttons animate smoothly.

Charts animate when loaded.

Numbers count upward.

Page transitions should be elegant.

Avoid flashy animations.

Technical Requirements

Generate a production-ready React application using:

React
TypeScript
Tailwind CSS
React Router

Organize the project into modular folders.

Use reusable functional components.

Separate presentation from business logic.

All backend communication should go through a single api.ts service.

Use placeholder async functions such as:

uploadFile()
generateAllocation()
downloadResults()

Use mock JSON data.

Do not hardcode business logic.

Do not parse Excel files.

Do not implement compatibility calculations.

Do not implement machine learning.

The FastAPI backend will be connected later.

Use loading states and placeholder API responses only.

Generate clean, maintainable, scalable code that another developer can easily connect to a FastAPI backend.

Prioritize code quality, modularity, responsiveness, accessibility, and maintainability over visual complexity.

One final recommendation

I'd make one branding change: instead of using the full name "Who's My Roomie?" everywhere, use it only for the landing page and logo. For the internal dashboard, shorten it to Roomie or Roomie Admin in the navbar and sidebar. That's what products like Notion, Linear, and Stripe do—they have a friendly brand name externally but keep the in-app interface concise. It makes the UI feel cleaner and more polished.