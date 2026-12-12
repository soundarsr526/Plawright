# EventHub End-to-End Test Plan

## Application Overview

Comprehensive Playwright test coverage for EventHub authentication, discovery, booking, booking management, admin event creation, navigation, external links, responsiveness, and validation behavior. Assume a fresh browser profile unless a scenario establishes state.

## Test Scenarios

### 1. Account Registration and Authentication

**Seed:** `tests/Eventhub.Spec.ts`

#### 1.1. Register with valid data

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. Navigate to /login and select Register.
    - expect: The registration page shows Email, Password, Confirm Password, and Create Account.
  2. Enter a unique valid email, a valid 8-character-or-longer password, and the same confirmation password.
    - expect: Password requirements are satisfied and no validation error is shown.
  3. Select Create Account.
    - expect: Account creation succeeds and the user is redirected to the authenticated home page.
    - expect: The account email and Logout control appear in navigation.

#### 1.2. Reject invalid registration data

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. Open /register and submit empty fields.
    - expect: Required-field validation appears and no account is created.
  2. Try malformed emails, short passwords, passwords missing uppercase/number/symbol, and mismatched confirmations.
    - expect: Each invalid value shows clear inline guidance and account creation is blocked.
  3. Register with an already-used email.
    - expect: A duplicate-account or already-in-use error is shown.

#### 1.3. Sign in successfully and reject bad credentials

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. Open /login and submit a valid registered email and password.
    - expect: Sign In succeeds, URL changes to /, and authenticated navigation is visible.
  2. Use an unregistered email, wrong password, or empty credentials.
    - expect: An authentication or required-field error is shown and protected pages remain inaccessible.

#### 1.4. Logout and protect authenticated routes

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. Sign in, then select Logout.
    - expect: The user is redirected to /login and account navigation is removed.
  2. Directly open /bookings or /admin/events after logout.
    - expect: The app redirects to login or withholds protected content.
    - expect: Browser Back does not restore authenticated functionality.

### 2. Home and Event Discovery

**Seed:** `tests/Eventhub.Spec.ts`

#### 2.1. Verify home page and featured events

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. Sign in and open /.
    - expect: Hero content, Browse Events, My Bookings, Featured Events, and footer content are visible.
  2. Verify featured cards.
    - expect: Each card shows title, category, date, venue, price, and inventory status.
  3. Select Browse Events, View all, or a featured card.
    - expect: The corresponding event-discovery or detail route opens.

#### 2.2. Search events by title or venue

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. Open /events and enter a partial title.
    - expect: Only matching event cards remain.
  2. Enter a partial venue name and then an unmatched term.
    - expect: Venue matches remain visible and unmatched input produces no cards or an explicit empty state.

#### 2.3. Filter events by category and city

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. Open /events and select each category and city.
    - expect: Only matching events are displayed.
    - expect: All Categories and All Cities restore the full catalog.
  2. Combine filters that have no matches.
    - expect: An empty state appears safely and the controls remain usable.

#### 2.4. Verify event detail consistency

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. Open a catalog event and navigate to /events/{id}.
    - expect: Breadcrumb, image, title, category, date, time, venue, city, seat count, price, and description match the card.
  2. Reload and open a nonexistent event ID.
    - expect: Reload preserves the event; a nonexistent ID shows not-found or safe error navigation.

### 3. Ticket Booking

**Seed:** `tests/Eventhub.Spec.ts`

#### 3.1. Complete a valid booking

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. Open an available event and set quantity to 2.
    - expect: The quantity and total update to price × 2.
  2. Enter valid full name, email, and phone values.
    - expect: All fields accept the values and no validation errors remain.
  3. Select Confirm Booking.
    - expect: Confirmation appears, the booking appears in My Bookings, and available seats decrease by 2.

#### 3.2. Reject invalid booking inputs

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. Submit an empty booking form.
    - expect: Name, email, and phone required validations appear and no booking is created.
  2. Enter malformed email or phone values.
    - expect: Validation identifies the malformed fields and submission is blocked.

#### 3.3. Enforce quantity boundaries

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. At quantity 1, verify the minus control.
    - expect: Minus is disabled and quantity cannot fall below 1.
  2. Increase quantity to the displayed maximum.
    - expect: Plus stops at the available-seat maximum and the total remains price × quantity.
  3. Test an event with fewer remaining seats.
    - expect: Quantity never exceeds remaining inventory.

#### 3.4. Handle low inventory and sold-out events

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. Open an event marked with low seat availability.
    - expect: The remaining-seat count and quantity maximum are accurate.
  2. Open an event with 0 seats.
    - expect: The UI shows sold out or disables booking controls.

### 4. Booking Management

**Seed:** `tests/Eventhub.Spec.ts`

#### 4.1. View empty and populated booking states

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. Use a fresh account and open /bookings.
    - expect: No bookings yet and Browse Events are shown.
  2. Create one or more bookings and reopen /bookings.
    - expect: Each booking is listed with event and booking details and refresh does not duplicate it.

#### 4.2. Clear all bookings

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. Create at least one booking and select Clear all bookings.
    - expect: The bookings are removed and the no-bookings state returns.
    - expect: Inventory changes reflect the application's designed restoration behavior.

### 5. Admin Event Management

**Seed:** `tests/Eventhub.Spec.ts`

#### 5.1. Create a valid custom event

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. Open /admin/events and fill Title, Description, Category, City, Venue, date/time, price, seats, and optional image URL.
    - expect: All fields accept valid values without validation errors.
  2. Select + Add Event.
    - expect: The event appears in All Events and /events with matching submitted data.

#### 5.2. Reject invalid custom event data

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. Submit the form with required fields empty.
    - expect: Required-field validation blocks creation and no table row is added.
  2. Enter zero or negative price/seats and malformed date/time or image URL.
    - expect: Invalid values are rejected and no malformed event is created.

#### 5.3. Verify six-event replacement limit

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. Add custom events until six rows exist.
    - expect: All Events remains at or below six rows for the account.
  2. Add a seventh custom event.
    - expect: The oldest custom event is replaced and the public catalog reflects the six-event limit.

### 6. Navigation, Session, and External Links

**Seed:** `tests/Eventhub.Spec.ts`

#### 6.1. Verify main navigation

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. Open Home, Events, My Bookings, API Docs, and Admin while signed in.
    - expect: Internal routes show the correct pages and API Docs opens Swagger.
    - expect: Account email and Logout remain visible.
  2. Use browser Back and Forward.
    - expect: The correct routes and session state are restored.

#### 6.2. Verify footer and external links

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. Select representative course, academy, hiring, and footer links.
    - expect: Each external link opens the intended destination or a safe new tab.
    - expect: No dead or JavaScript-only links are present.

#### 6.3. Verify refresh and deep-link behavior

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. Refresh /, /events, an event detail, /bookings, and /admin/events while signed in.
    - expect: Authenticated content remains available and the correct page reloads.
  2. Directly open protected routes in a fresh logged-out context.
    - expect: Protected routes enforce authentication; public event detail policy is respected.

### 7. Responsive and Accessibility Behavior

**Seed:** `tests/Eventhub.Spec.ts`

#### 7.1. Validate desktop, tablet, and mobile layouts

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. Run login, register, home, events, detail, bookings, and admin pages at desktop, tablet, and mobile viewport sizes.
    - expect: Navigation and content reflow without clipping or horizontal overflow.
    - expect: Forms, tables, cards, and primary actions remain usable.

#### 7.2. Verify keyboard and validation accessibility

**File:** `tests/Eventhub.Spec.ts`

**Steps:**
  1. Navigate login, register, event, and booking pages using only keyboard controls.
    - expect: Every interactive control receives visible focus and can be activated.
    - expect: Fields have clear accessible names and focus is not trapped.
  2. Submit invalid forms and inspect feedback.
    - expect: Inline validation is visually associated with the relevant field and errors do not clear entered valid data unexpectedly.
