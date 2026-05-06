# Mini Leadership Assessment

This project is a full-stack web application that allows users to take a 9-question leadership self-assessment, view their results instantly, and receive a personalized report via email.


## 📌 Features

### 1. Assessment Form
- 9 questions (3 per dimension)
- Dimensions:
  - Decision Making
  - Communication
  - Strategy
- Likert scale (1–5)
- Name & email validation
- Mobile-friendly UI

---

### 2. Scoring System
- Client-side scoring
- Per-dimension score calculation
- Overall score (sum of all dimensions)
- Band classification:
  - Low (≤ 7)
  - Medium (8–11)
  - High (≥ 12)

---

### 3. Backend API
- POST `/api/submit`
- Accepts structured JSON payload:

```json
{
  "name": "Latha",
  "email": "user@email.com",
  "scores": {
    "decision": 11,
    "communication": 12,
    "strategy": 10
  },
  "bands": {
    "decision": "Medium",
    "communication": "High",
    "strategy": "Medium"
  },
  "overall": 33,
  "rawAnswers": {
    "decision": [3,4,4],
    "communication": [4,4,4],
    "strategy": [3,4,3]
  }
}