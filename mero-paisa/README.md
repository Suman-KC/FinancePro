src/
│
├── app/
│ ├── layout.tsx
│ ├── page.tsx # Landing / login redirect
│ ├── dashboard/
│ │ ├── page.tsx # Main dashboard
│ │ ├── investments/
│ │ │ └── page.tsx
│ │ ├── expenses/
│ │ │ └── page.tsx
│ │ ├── transactions/
│ │ │ └── page.tsx
│ │ └── reports/
│ │ └── page.tsx
│ │
│ ├── auth/
│ │ ├── login/
│ │ │ └── page.tsx
│ │ └── register/
│ │ └── page.tsx
│
├── components/
│ ├── layout/
│ │ ├── Navbar.tsx
│ │ └── Sidebar.tsx
│ ├── dashboard/
│ │ ├── StatCard.tsx
│ │ └── Chart.tsx
│
├── lib/
│ ├── db.ts # DB connection
│ ├── utils.ts
│
├── types/
│ └── index.ts
│
└── styles/
└── globals.css
