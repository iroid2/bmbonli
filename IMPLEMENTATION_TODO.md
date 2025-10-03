# Frontend Implementation TODO

This document outlines all the buttons and functionality that exist in the UI but need backend integration and real business logic implementation.

## 🏠 Home Page (`components/home-page-client.tsx`)

### Search & Location Functionality
- **Location Search Button** - Currently just logs to console, needs actual search implementation
- **Current Location Button** - Uses mock data, needs real geolocation integration
- **Filter Dropdowns** - All filter options are UI-only, no actual filtering logic
- **Map View Toggle** - Map is just a placeholder, needs real map integration

### Spot Interaction
- **Directions Button** - Currently opens Google Maps, but could be enhanced with in-app directions
- **Bookmark/Want to Go Button** - Currently just toggles local state, needs backend persistence
- **Spot Card Click** - Navigation works but no actual data fetching

---

## 📍 Spot Detail Page (`app/spot/[id]/spot-detail-page.tsx`)

### Check-in System
- **Check-in Button** - Has full UI flow but no backend integration
- **Location Verification** - Mock verification, needs real GPS validation
- **Vibe Selection** - UI exists but no data persistence
- **Check-in Comment** - Form field exists but no submission handling

### Review System
- **Add Vibe Check Button** - Navigation works but no actual review creation
- **Directions Button** - Same as home page, could be enhanced

### Sticky Notes
- **Upvote Button** - UI exists but no backend integration
- **Add Sticky Note** - No functionality to add new notes

---

## ➕ Add Spot Page (`app/add-spot/add-spot-page.tsx`)

### Spot Discovery
- **Search Button** - Currently just sets mock data, needs real search API
- **Confirm Button** - Creates mock ID, needs real spot creation
- **Image Upload** - Placeholder for photo functionality

---

## ✍️ Review Page (`app/spot/[id]/review/review-page.tsx`)

### Review Submission
- **Star Rating** - UI exists but no rating persistence
- **Vibe Selectors** - All options are UI-only, no data submission
- **Sticky Note** - Form field exists but no backend integration
- **Photo Upload** - Explicitly marked as "Coming Soon"
- **Submit Button** - Currently just logs to console

---

## 👤 Profile Page (`app/profile/profile-page.tsx`)

### Profile Management
- **Edit Bio Button** - Icon exists but no edit functionality
- **Edit Profile** - No way to modify user information
- **Photo Upload** - Avatar exists but no way to change it

### Content Management
- **Delete Sticky Notes** - No way to remove user's own notes
- **Edit Sticky Notes** - No editing functionality
- **Manage Want-to-Go List** - No way to remove spots from list

---

## 🔐 Authentication (`components/auth/sign-in-prompt.tsx`)

### Account Management
- **Password Reset** - No forgot password functionality
- **Email Verification** - UI exists but no resend logic
- **Profile Completion** - No onboarding flow for new users

---

## 🧭 Navigation (`components/layout/bottom-nav.tsx`)

### Protected Routes
- **Add Spot Button** - Navigation works but no actual spot creation
- **Profile Access** - Basic navigation but no profile editing

---

## 🔄 General Missing Features

### Data Persistence
- All data is currently mock/hardcoded
- No real-time updates
- No offline functionality
- No data synchronization

### Real-time Features
- No live check-in updates
- No real-time spot status changes
- No notifications system

### Advanced Functionality
- No spot claiming system
- No champion/badge system
- No community features
- No reporting system
- No moderation tools

### Performance & UX
- No loading states for most actions
- No error handling for failed operations
- No optimistic updates
- No search suggestions
- No recent searches

---

## 📋 Implementation Priority

### High Priority (Core Functionality)
1. **Check-in System** - Essential for user engagement
2. **Spot Creation** - Core app functionality
3. **Review System** - Content generation
4. **User Authentication** - Account management

### Medium Priority (User Experience)
1. **Search & Filtering** - Discovery features
2. **Bookmark System** - Personalization
3. **Profile Management** - User customization
4. **Sticky Notes** - Community features

### Low Priority (Enhancement)
1. **Photo Uploads** - Rich content
2. **Real-time Updates** - Live experience
3. **Advanced Features** - Community tools
4. **Performance Optimizations** - User experience

---

## 💡 Notes

The codebase has excellent UI/UX design and comprehensive mock data, but most interactive elements are just UI shells that need:

- Backend API integration
- Real business logic implementation
- Data persistence and state management
- Error handling and loading states
- Real-time functionality where appropriate

Consider implementing these features incrementally, starting with core functionality and building up to advanced features.
