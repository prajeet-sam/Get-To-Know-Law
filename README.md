# ⚖️ Get To Know Law

### Understanding Indian Criminal Law, One Section at a Time.

**An interactive educational reference platform to explore, understand, and compare India's criminal law framework — from the Indian Penal Code (IPC) to the Bharatiya Nyaya Sanhita (BNS).**




\


---

## 📖 Overview

Indian criminal law underwent a significant transformation with the introduction of the **Bharatiya Nyaya Sanhita (BNS), 2023**, which replaced the **Indian Penal Code (IPC), 1860**, effective July 1, 2024.

Understanding this transition can be challenging. Legal terminology, renumbered provisions, modified definitions, and changes in statutory language make it difficult for students and everyday readers to navigate the two frameworks.

**Get To Know Law** aims to make this process easier.

It is an interactive legal education and reference platform that brings the IPC and BNS together in one place, allowing users to explore individual provisions, search legal terminology, browse offences by category, and compare provisions across the two codes.

The goal is simple:

> Make Indian criminal law easier to explore, understand, and navigate.

## ✨ Features

### 1. Explore the Indian Penal Code (IPC)

Navigate the former Indian Penal Code through its sections and provisions.

- Browse IPC sections.
- Explore individual section details.
- Understand the original statutory framework.
- Access simplified explanations and practical examples where available.

### 2. Explore the Bharatiya Nyaya Sanhita (BNS)

Explore India's updated criminal code through a structured and accessible interface.

- Browse BNS sections.
- View individual provisions.
- Understand legal terminology through simplified explanations.
- Explore the updated criminal law framework.

### 3. IPC vs BNS Comparison

One of the central features of the platform.

Explore the relationship between provisions of the old and new criminal codes through a side-by-side comparison interface.

- Select an IPC section.
- Select a BNS section.
- Examine their respective provisions.
- Understand the relationship and differences between selected sections.

### 4. Intelligent Section Search

Find relevant provisions without manually navigating through hundreds of sections.

Search across IPC and BNS using:

- Section numbers.
- Section titles.
- Legal keywords.

### 5. Category-Based Exploration

Navigate criminal law through offence categories instead of relying exclusively on section numbers.

The platform organizes provisions into categories such as:

- Crimes against persons.
- Crimes against property.
- Crimes against women.
- Other offence categories.

### 6. Simplified Legal Explanations

Legal language can be difficult to interpret, especially for beginners.

The platform includes simplified explanations and practical examples for key provisions to make statutory concepts easier to understand.

### 7. Responsive User Interface

A structured interface designed to make legal information easier to navigate.

- Clean and accessible layouts.
- Reusable UI components.
- Light and dark theme support.
- Responsive navigation.
- Dedicated pages for legal references and information.

---

## 🏛️ Understanding the Transition

| Indian Penal Code (IPC)          | Bharatiya Nyaya Sanhita (BNS)     |
| -------------------------------- | --------------------------------- |
| Enacted in 1860                  | Enacted in 2023                   |
| 506 sections                     | 358 sections                      |
| Replaced effective July 1, 2024  | Effective July 1, 2024            |
| Former substantive criminal code | Current substantive criminal code |

The platform provides a way to explore both frameworks and understand their relationship.

*Note: Section counts and statutory references should be checked against the latest official legal texts. The platform is an educational reference, not an authoritative legal database.*

---

## 🧭 Platform Navigation

| Route                  | Description                          |
| ---------------------- | ------------------------------------ |
| `/`                    | Homepage and featured legal sections |
| `/ipc`                 | Browse the Indian Penal Code         |
| `/bns`                 | Browse the Bharatiya Nyaya Sanhita   |
| `/ipc/section/:number` | Explore an individual IPC section    |
| `/bns/section/:number` | Explore an individual BNS section    |
| `/categories`          | Browse offence categories            |
| `/categories/:slug`    | Explore a specific category          |
| `/compare`             | Compare IPC and BNS provisions       |
| `/search`              | Search across legal sections         |
| `/about`               | Learn about the platform             |
| `/sources`             | Explore content sources              |
| `/disclaimer`          | Read the legal disclaimer            |

---

## 🛠️ Tech Stack

Built using a modern frontend development stack.

| Technology         | Purpose                              |
| ------------------ | ------------------------------------ |
| React 19           | Component-based user interface       |
| TypeScript         | Type safety and maintainable code    |
| Vite 6             | Development server and build tooling |
| Tailwind CSS 4     | Utility-first styling                |
| React Router 7     | Client-side navigation               |
| Radix UI           | Accessible interface primitives      |
| Lucide React       | Icon system                          |
| React Helmet Async | Page metadata management             |

### Architecture

The application follows a modular React architecture, separating pages, reusable components, layout elements, and data utilities.

```text
Get-To-Know-Law/
│
├── public/                  # Static assets
│
├── src/
│   ├── components/
│   │   ├── layout/          # Header, footer, theme toggle
│   │   └── ui/              # Reusable UI components
│   │
│   ├── pages/               # Application routes and pages
│   │
│   ├── lib/
│   │   └── data/            # Legal section and category data
│   │
│   ├── App.tsx              # Application routes
│   └── main.tsx             # Application entry point
│
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

---

## 🚀 Getting Started

Want to explore the project locally or contribute to its development?

Follow these steps.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/prajeet-sam/Get-To-Know-Law.git
```

### 2. Navigate into the project

```bash
cd Get-To-Know-Law
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Visit the local URL printed by Vite in your terminal, typically:

```text
http://localhost:5173
```

### Production Build

To generate an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## 📚 Legal Sources & References

The platform is intended to make publicly available legal information easier to navigate.

For authoritative statutory references, consult official government sources:

- [India Code — Government of India](https://www.indiacode.nic.in/)
- [Ministry of Home Affairs](https://www.mha.gov.in/)

Always verify the exact statutory wording, amendments, commencement provisions, and applicability against official publications.

---

## ⚠️ Disclaimer

**Get To Know Law is an educational and informational reference platform.**

It does not provide legal advice, legal opinions, or professional legal services.

Simplified explanations and examples are intended to support understanding and should not be treated as substitutes for statutory provisions or professional interpretation.

For legal disputes, investigations, court proceedings, or other legal matters, consult a qualified legal professional.

The platform does not represent the Government of India or any statutory authority.

---

## 🤝 Contributing

Contributions that improve accessibility, usability, legal-reference organization, and code quality are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test the application and production build.
5. Submit a pull request with a clear description.

```bash
# Create a feature branch
git checkout -b feature/your-feature-name

# Commit your changes
git commit -m "feat: describe your changes"

# Push your branch
git push origin feature/your-feature-name
```

For significant changes, consider opening an issue first to discuss the proposed improvement.

---

## 👨‍💻 Author

**Prajeet Sam**

B.Tech — Electronics & Telecommunication Engineering
Symbiosis Institute of Technology, Pune

- GitHub: [@prajeet-sam](https://github.com/prajeet-sam)

---

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

\<p align="center">   \<strong>Built to make Indian criminal law easier to understand.\</strong>   \<br/>   Explore. Compare. Understand.   \<br/>\<br/>   ⭐ If you find this project useful, consider giving the repository a star! \</p>
