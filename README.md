# Notes App

A macOS-inspired local Notes application built with React, React Router, Context API, and Tailwind CSS.

## Note Data Shape

Notes are stored in `localStorage` as a JSON array of note objects. Each note follows this structure:

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Meeting Notes",
  "content": "Discuss Q4 roadmap and timeline.",
  "updatedAt": 1733184000000
}
```

## AI-Use Note

I used AI assistance for Tailwind CSS styling, setting up the Netlify deployment redirect (public/\_redirects), and troubleshooting a few minor errors I got stuck on. All core React logic—including state management, Context providers, localStorage persistence, React Router routes, live search filtering, and the quote API fetch—was written by me.
