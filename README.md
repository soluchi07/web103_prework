# WEB103 Prework - *CreatorVerse*

Submitted by: **Soluchi Fidel-Ibeabuchi**

About this web app: **CreatorVerse is a full-stack web application built with React and Supabase that allows users to discover, add, edit, and manage social media creators. Browse through a collection of content creators with detailed information, add new creators to the database, edit existing entries, and remove creators you no longer want to track. The app features a beautiful theme-aware UI with light/dark mode support and responsive design.**

Time spent: **3** hours

## Required Features

The following **required** functionality is completed:

<!-- 👉🏿👉🏿👉🏿 Make sure to check off completed functionality below -->
- [x] **A logical component structure in React is used to create the frontend of the app**
- [x] **At least five content creators are displayed on the homepage of the app**
- [x] **Each content creator item includes their name, a link to their channel/page, and a short description of their content**
- [x] **API calls use the async/await design pattern via Axios or fetch()**
- [x] **Clicking on a content creator item takes the user to their details page, which includes their name, url, and description**
- [x] **Each content creator has their own unique URL**
- [x] **The user can edit a content creator to change their name, url, or description**
- [x] **The user can delete a content creator**
- [x] **The user can add a new content creator by entering a name, url, or description and then it is displayed on the homepage**

The following **optional** features are implemented:

- [ ] Picocss is used to style HTML elements
- [x] The content creator items are displayed in a creative format, like cards instead of a list
- [x] An image of each content creator is shown on their content creator card

The following **additional** features are implemented:

* [x] **Custom theme system** with light/dark mode support using CSS variables and media queries
* [x] **Responsive design** that works seamlessly on desktop, tablet, and mobile devices
* [x] **Loading states** with animated spinning wheel during async operations
* [x] **Error handling** with user-friendly error messages and empty state displays
* [x] **React Router integration** with nested routes and dynamic URL parameters
* [x] **CreatorCard component** with image containing, hover effects, and smooth transitions
* [x] **Delete confirmation** modal to prevent accidental creator deletion
* [x] **Beautiful UI/UX** with gradient buttons, smooth animations, and theme-consistent colors
* [x] **Navigation system** with back buttons and intuitive page flow
* [x] **Roboto Mono typography** with responsive font scaling

## Video Walkthrough

Here's a walkthrough of implemented required features:

<img src='./demo1.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />
<img src='./demo2.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />
<img src='./demo3.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />
<img src='./demo4.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />


<!-- Replace this with whatever GIF tool you used! -->
GIF created with ScreenToGif
<!-- Recommended tools:
[Kap](https://getkap.co/) for macOS
[ScreenToGif](https://www.screentogif.com/) for Windows
[peek](https://github.com/phw/peek) for Linux. -->


## Notes

**Challenges Faced & Solutions:**

1. **Challenge: Managing Complex State Across Multiple Pages**
   - *Problem*: Handling loading, error, and data states across different pages (Home, AddCreator, ViewCreator, EditCreator) became cumbersome with useState alone.
   - *Solution*: Used React hooks (useState, useEffect) strategically in each component, with proper dependency arrays to control re-renders and prevent infinite loops. Created consistent patterns for loading/error states.

2. **Challenge: Supabase Database Integration**
   - *Problem*: Understanding async/await patterns and handling database operations (CRUD) properly without causing race conditions or missing error handling.
   - *Solution*: Implemented try-catch blocks for all async operations, added proper error states to display to users, and used `.single()` for fetching individual records by ID. Set loading states before async calls and cleared them after completion.

3. **Challenge: React Router Dynamic Routing**
   - *Problem*: Setting up nested routes with a Layout component and using `useParams()` to access dynamic URL parameters was initially confusing.
   - *Solution*: Created a parent Layout route that wraps all child routes with `<Outlet />`, allowing the header to persist. Used `useParams()` consistently to extract IDs from URLs in ViewCreator and EditCreator pages.

4. **Challenge: Responsive CSS Design**
   - *Problem*: Creating layouts that look good on desktop, tablet, and mobile without CSS frameworks like Bootstrap or Pico.
   - *Solution*: Used CSS Grid for the creator card layout with `auto-fill` and `minmax()`, combined with media queries at 768px and 480px breakpoints. Implemented flexible font sizes using rem units with a base 16px root font size.

5. **Challenge: Theme System with CSS Variables**
   - *Problem*: Supporting both light and dark modes while keeping code DRY (Don't Repeat Yourself).
   - *Solution*: Created CSS variables within `@media (prefers-color-scheme)` blocks in index.css. All components reference `var(--primary)`, `var(--text)`, etc., automatically adapting to system preferences.

6. **Challenge: Form Validation and Submission**
   - *Problem*: Ensuring form data is valid before posting to Supabase, and providing feedback to users on success or failure.
   - *Solution*: Used HTML5 `required` attribute for basic validation, set loading states during submission to disable buttons, and displayed error messages. On success, used `navigate()` to redirect users to appropriate pages.

7. **Challenge: Delete Confirmation**
   - *Problem*: Preventing accidental deletion of creators from the database.
   - *Solution*: Added `window.confirm()` dialog before deletion, showing a warning message. Only proceed with deletion if user explicitly confirms.

8. **Challenge: Image Handling**
   - *Problem*: Images of different sizes and aspect ratios broke the card layout.
   - *Solution*: Used `object-fit: cover` with fixed height (240px) on cards to ensure consistent sizing, and `object-fit: cover` on the detail page with `object-position: center` for proper framing.

**Key Learnings:**
- Proper async/await error handling is crucial for production apps
- CSS variables make theming systems scalable and maintainable
- React Router's Outlet component is powerful for persistent layouts
- Loading and error states significantly improve user experience
- Mobile-first responsive design with media queries is more efficient than adding complexity later


**Technology Stack:**
- React 18 with Hooks
- React Router DOM v6
- Supabase (PostgreSQL backend)
- CSS3 with CSS Variables
- Vite (build tool)

## License

Copyright [2026] [Soluchi Fidel-Ibeabuchi]

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at

> http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.