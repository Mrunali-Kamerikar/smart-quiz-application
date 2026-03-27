Create the frontend with the following instructions-

# 🎯 Overall UI Vision (Think Like This)

Your app should feel like:

👉 “A modern online assessment platform”
(not just a student project)

Think:

* Clean
* Minimal
* Structured
* Slightly “corporate” (like real test platforms)

---

# 🧩 1. Pages You MUST Create

## ✅ 1. Login / Start Page

## ✅ 2. Quiz Page

## ✅ 3. Result Page

(Optional later: Dashboard, Analytics)

---

# 🎨 2. Design Theme (IMPORTANT)

### 🎯 Color Palette

Use consistent colors:

* Primary: `#4F46E5` (Indigo)
* Secondary: `#22C55E` (Green)
* Background: `#F9FAFB`
* Text: `#111827`
* Card: `#FFFFFF`

---

### ✨ Fonts

Use Google Fonts:

* `Poppins` or `Inter`

---

### 💡 Style Feel

* Soft shadows
* Rounded corners (`border-radius: 12px`)
* Good spacing
* No clutter

---

# 🧱 3. PAGE 1: Login / Start Page

## 🧩 Layout

Center card like this:

```
---------------------------------
|   Smart Quiz App              |
|                              |
|   Enter Your Name            |
|   [ Input Box ]              |
|                              |
|   Select Category (optional) |
|   [ Dropdown ]               |
|                              |
|   Start Quiz Button          |
---------------------------------
```

---

## 🎨 UI Details

* Card centered vertically & horizontally
* Soft shadow
* Button with hover effect

---

## 💻 Elements

```html
- Input: username
- Button: Start Quiz
```

---

## ✨ Extra Touch (IMPORTANT)

* Show greeting:
  👉 “Welcome, Ready to test your knowledge?”

---

# 🧠 4. PAGE 2: Quiz Page (MOST IMPORTANT)

This is where interviewers judge you.

---

## 🧩 Layout Structure

```
------------------------------------------
| Smart Quiz          Timer: 02:30       |
------------------------------------------

| Question 2 of 10                       |

| What is Python?                        |

| ( ) Language                           |
| ( ) Animal                             |
| ( ) Car                                |
| ( ) Game                               |

|----------------------------------------|

| Previous     Next        Submit        |
------------------------------------------
```

---

## 🎯 Key Components

### ✅ 1. Header

* App name (left)
* Timer (right ⏱️)

---

### ✅ 2. Question Section

* Show:

  * Question number
  * Question text

---

### ✅ 3. Options (VERY IMPORTANT)

Use:

* Radio buttons OR clickable cards

👉 Better:
Clickable cards (more professional)

---

### 🎨 Option Style

```
[ ] Option A
[ ] Option B
```

→ Convert to:

```
[ Card with border ]
- On click → highlight
- Smooth transition
```

---

### ✅ 4. Navigation Buttons

* Previous
* Next
* Submit (on last question)

---

### ✨ UX Improvements (HIGH IMPACT)

Add:

* Disable "Previous" on first question
* Highlight selected option
* Show progress bar

---

## 📊 Progress Bar (VERY IMPRESSIVE)

Example:

```
████████░░░░  60%
```

---

# ⏱️ Timer Feature (IMPORTANT)

Display:

```
Time Left: 02:30
```

* Countdown
* Auto-submit when time ends

---

# 🧾 5. PAGE 3: Result Page

## 🧩 Layout

```
---------------------------------
| 🎉 Quiz Completed!            |
|                               |
| Your Score: 8 / 10            |
|                               |
| Performance: Good / Excellent |
|                               |
| Retry Quiz Button             |
---------------------------------
```

---

## 🎨 Add:

* Green for good score
* Red for low score
* Emoji/icons (small touch)

---

# 💡 6. UI Polish (THIS MAKES YOU STAND OUT)

## 🔥 Add these:

### ✨ Hover Effects

* Buttons slightly scale
* Options highlight

---

### ✨ Animations

* Fade-in questions
* Smooth transitions

---

### ✨ Loader (BONUS)

* When fetching questions

---

# 🧠 7. Folder Structure (Frontend)

```id="frontend-structure"
frontend/
│
├── index.html      (Login)
├── quiz.html       (Quiz page)
├── result.html     (Result)
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
```

---

# 💻 8. JS Features You MUST Implement

* Fetch questions from API
* Store answers in array
* Navigate questions
* Timer logic
* Submit answers

---

# 🚀 9. Interview-Level Enhancements (Mention These!)

Even if not fully implemented:

👉 Say:

* “I designed reusable UI components”
* “Used modular JS structure”
* “Focused on UX like progress tracking and timer”

---

# 🔥 10. What Will Impress Interviewer MOST

Not complexity — but:

✅ Clean UI
✅ Smooth flow
✅ Thoughtful UX
✅ Confidence explaining

---

# ⚡ Your NEXT STEP

Now:

👉 Build:

* index.html
* quiz.html
* basic CSS

Then come back and show me your code.

---

# 💬 After that I will help you:

* Improve UI (make it look premium)
* Connect backend
* Add 1–2 WOW features (very important for selection)