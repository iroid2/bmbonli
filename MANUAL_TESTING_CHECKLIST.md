# Manual Testing Checklist for Public Places App

## 🔐 Authentication & User Management

### Google OAuth Sign-in/Sign-up
- [ ] **New User Registration**
  - [ ] Click "Sign up with Google" 
  - [ ] Complete Google OAuth flow
  - [ ] Verify profile completion popup appears
  - [ ] Fill out profile form (name, university, work, bio)
  - [ ] Upload avatar image
  - [ ] Verify profile saves successfully
  - [ ] Check avatar appears in bottom navigation

- [ ] **Existing User Sign-in**
  - [ ] Click "Sign in with Google"
  - [ ] Complete Google OAuth flow
  - [ ] Verify user is signed in
  - [ ] Check avatar appears in bottom navigation
  - [ ] Verify profile data is loaded correctly

- [ ] **Profile Updates**
  - [ ] Edit profile information
  - [ ] Upload new avatar
  - [ ] Verify changes save and persist
  - [ ] Check avatar updates in navigation

### Error Handling
- [ ] **Database Error on New User**
  - [ ] Try creating new Google account
  - [ ] Verify "Database error saving new user" is handled gracefully
  - [ ] Check error page displays correctly

## 🗺️ Map Functionality

### Map Display
- [ ] **Map Loading**
  - [ ] Verify Google Map loads correctly
  - [ ] Check map controls (zoom, no Street View Pegman)
  - [ ] Verify map is centered on default location

- [ ] **Pin Display**
  - [ ] Check user-added spots appear as pins
  - [ ] Verify pin count matches database
  - [ ] Test pin click functionality

### Search Functionality
- [ ] **Location Search**
  - [ ] Search for "coffee shops near me"
  - [ ] Verify search results appear
  - [ ] Check map zooms to search area
  - [ ] Verify pins show for search results

- [ ] **Manual Address Entry**
  - [ ] Enter specific address
  - [ ] Verify mini-map appears with pin
  - [ ] Check geocoding accuracy

### Pin Interactions
- [ ] **Pin Click**
  - [ ] Click on any pin
  - [ ] Verify info window opens (not on hover)
  - [ ] Check info window shows: name, address, vibe info
  - [ ] Verify "View Reviews" button appears
  - [ ] Click "View Reviews" - should redirect to spot detail page

### Filtering
- [ ] **Vibe Filters**
  - [ ] Toggle WiFi filter
  - [ ] Verify only WiFi-enabled spots show
  - [ ] Toggle Noise filter
  - [ ] Verify only quiet spots show
  - [ ] Toggle Outlets filter
  - [ ] Toggle Comfort filter
  - [ ] Test multiple filters simultaneously

## 📍 Spot Management

### Adding New Spots
- [ ] **From Search Results**
  - [ ] Search for a place
  - [ ] Click "Add Spot" on search result
  - [ ] Complete vibe check form
  - [ ] Add photos (gallery + camera)
  - [ ] Submit vibe check
  - [ ] Verify spot appears on map

- [ ] **Manual Address Entry**
  - [ ] Enter address manually
  - [ ] Verify mini-map shows location
  - [ ] Complete vibe check form
  - [ ] Submit and verify spot creation

### Adding Vibe Checks to Existing Spots
- [ ] **From Map Pin**
  - [ ] Click existing pin
  - [ ] Click "View Reviews"
  - [ ] Click "Add Vibe Check"
  - [ ] Complete form with photos
  - [ ] Submit and verify update

- [ ] **From Add Spot Page**
  - [ ] Search for existing spot
  - [ ] Select existing spot
  - [ ] Add vibe check
  - [ ] Verify data updates

## 📊 Spot Detail Page

### Dynamic Content
- [ ] **Spot Information**
  - [ ] Verify spot name, address, category
  - [ ] Check "Discovered by" shows actual user
  - [ ] Verify "Discovered by" avatar appears

- [ ] **Workability Rating**
  - [ ] Check rating calculation from vibe checks
  - [ ] Verify star display (1-5 stars)
  - [ ] Check "Based on X vibe checks" text
  - [ ] Test with spots that have no ratings

- [ ] **Photo Gallery**
  - [ ] Verify photos from vibe checks display
  - [ ] Check main photo shows first photo
  - [ ] Verify thumbnail strip appears
  - [ ] Click main photo - should open fullscreen gallery
  - [ ] Test photo navigation (prev/next)
  - [ ] Test thumbnail navigation
  - [ ] Verify photo counter shows "X / Y"
  - [ ] Test gallery close functionality

- [ ] **Today's Vibe Stats**
  - [ ] Check vibe distribution (relaxing, buzzing, quiet, inspiring)
  - [ ] Verify progress bars
  - [ ] Check "Based on X check-ins today" text

- [ ] **Leaderboard**
  - [ ] Verify top 3 users by check-in count
  - [ ] Check user avatars and names
  - [ ] Verify count numbers

- [ ] **Sticky Notes Feed**
  - [ ] Check vibe check submissions appear
  - [ ] Verify user avatars and names
  - [ ] Check vibe data display (WiFi, noise, etc.)
  - [ ] Verify photos appear in sticky notes
  - [ ] Test clicking on sticky notes (should open detail popup)

### Interactive Features
- [ ] **Check-in Functionality**
  - [ ] Click "Check In" button
  - [ ] Select vibe (relaxing, buzzing, quiet, inspiring)
  - [ ] Add optional comment
  - [ ] Submit check-in
  - [ ] Verify check-in appears in leaderboard
  - [ ] Verify today's vibe stats update

- [ ] **Directions**
  - [ ] Click "Directions" button
  - [ ] Verify Google Maps opens with directions
  - [ ] Check directions are from user's location

## 👤 Profile Page

### User Data Display
- [ ] **Profile Information**
  - [ ] Verify user's name, university, work, bio
  - [ ] Check avatar displays correctly
  - [ ] Verify profile completion status

- [ ] **User's Spots**
  - [ ] Check spots created by user appear
  - [ ] Click on spot - should navigate to spot detail page
  - [ ] Verify spot count is accurate

- [ ] **User's Sticky Notes**
  - [ ] Check vibe checks submitted by user appear
  - [ ] Click on sticky note - should do nothing (no popup)
  - [ ] Verify sticky note count is accurate

## 🔍 List View

### List Display
- [ ] **Toggle List View**
  - [ ] Click list view toggle
  - [ ] Verify list appears with all user-created spots
  - [ ] Check spot cards show: name, address, creator info, vibe data

- [ ] **List Interactions**
  - [ ] Click location pin - should open Google Maps directions
  - [ ] Click "View Reviews" - should navigate to spot detail page
  - [ ] Verify navigation works correctly

- [ ] **Filtering in List**
  - [ ] Apply vibe filters
  - [ ] Verify list updates to show only filtered spots
  - [ ] Check empty state message when no spots match filters

## 📱 Mobile Responsiveness

### Mobile Layout
- [ ] **Navigation**
  - [ ] Check bottom navigation works on mobile
  - [ ] Verify touch interactions work
  - [ ] Test navigation between pages

- [ ] **Map on Mobile**
  - [ ] Verify map loads and functions on mobile
  - [ ] Test pinch-to-zoom
  - [ ] Check pin interactions work with touch

- [ ] **Forms on Mobile**
  - [ ] Test vibe check form on mobile
  - [ ] Verify photo upload works on mobile
  - [ ] Check camera capture on mobile

## 🚨 Error Handling

### Network Errors
- [ ] **Offline Behavior**
  - [ ] Test app behavior when offline
  - [ ] Verify appropriate error messages
  - [ ] Check graceful degradation

- [ ] **API Errors**
  - [ ] Test with invalid data
  - [ ] Verify error messages are user-friendly
  - [ ] Check error recovery

### Data Validation
- [ ] **Form Validation**
  - [ ] Test empty form submissions
  - [ ] Test invalid data formats
  - [ ] Verify validation messages appear

## 🔄 Data Persistence

### Cross-Session Data
- [ ] **User Data**
  - [ ] Sign out and sign back in
  - [ ] Verify profile data persists
  - [ ] Check avatar persists

- [ ] **Spot Data**
  - [ ] Add spots and vibe checks
  - [ ] Sign out and sign back in
  - [ ] Verify data persists across sessions

- [ ] **Real-time Updates**
  - [ ] Add vibe check from one account
  - [ ] Check spot detail page from another account
  - [ ] Verify updates appear immediately

## 🎯 Performance Testing

### Loading Times
- [ ] **Initial Load**
  - [ ] Check app loads within 3 seconds
  - [ ] Verify map loads quickly
  - [ ] Test on slow network connection

- [ ] **Data Loading**
  - [ ] Check spot data loads quickly
  - [ ] Verify photo loading performance
  - [ ] Test with many spots/pins

### Memory Usage
- [ ] **Photo Handling**
  - [ ] Upload multiple large photos
  - [ ] Check memory usage doesn't spike
  - [ ] Verify photos load efficiently

## 🔒 Security Testing

### Authentication Security
- [ ] **OAuth Security**
  - [ ] Verify Google OAuth flow is secure
  - [ ] Check tokens are handled properly
  - [ ] Test session management

- [ ] **Data Access**
  - [ ] Verify users can only edit their own data
  - [ ] Check public data is accessible
  - [ ] Test private data protection

## 📋 Final Checklist

### Production Readiness
- [ ] **All core features work**
- [ ] **No critical errors in console**
- [ ] **All API endpoints respond correctly**
- [ ] **Database operations work properly**
- [ ] **File uploads work correctly**
- [ ] **Google Maps integration works**
- [ ] **Authentication flow is complete**
- [ ] **Mobile experience is good**
- [ ] **Performance is acceptable**
- [ ] **Error handling is robust**

### Deployment Checklist
- [ ] **Environment variables set correctly**
- [ ] **Supabase configuration is correct**
- [ ] **Google Maps API key is valid**
- [ ] **Database migrations are applied**
- [ ] **Storage buckets are configured**
- [ ] **RLS policies are set correctly**
- [ ] **Domain configuration is correct**

---

## 🐛 Known Issues to Test

1. **Database Error on New User Creation**
   - Test creating new Google account
   - Verify error handling works

2. **Photo Gallery Navigation**
   - Test fullscreen photo viewing
   - Verify navigation between photos

3. **Workability Rating Calculation**
   - Test with spots that have multiple vibe checks
   - Verify rating accuracy

4. **Map Pin Filtering**
   - Test vibe filters with real data
   - Verify filtering accuracy

5. **Cross-Account Data Visibility**
   - Test viewing spots from different accounts
   - Verify data appears correctly

---

**Testing Notes:**
- Test with multiple user accounts
- Test on both desktop and mobile
- Test with various network conditions
- Document any bugs or issues found
- Verify all user flows work end-to-end
