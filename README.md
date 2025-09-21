# 🚀 Shubham Jain | Portfolio# Astro Starter Kit: Basics

A modern, responsive portfolio website showcasing my journey as a software developer. Built with performance and design in mind, this site presents my skills, experience, and projects in a clean, professional interface.```sh

npm create astro@latest -- --template basics

## ✨ Features```

-   **Modern Tech Stack**: Built with Astro for optimal performance and Tailwind CSS for responsive design> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

-   **Performance Optimized**: Static site generation with fast loading times

-   **Responsive Design**: Seamless experience across all devices## 🚀 Project Structure

-   **Interactive Components**: Engaging animations and smooth transitions

-   **Professional Sections**: About, Experience, Skills, Education, and CertificationsInside of your Astro project, you'll see the following folders and files:

-   **SEO Friendly**: Optimized for search engines and social sharing

````text

## 🛠️ Tech Stack/

├── public/

- **Framework**: [Astro](https://astro.build/) - Modern static site generator│   └── favicon.svg

- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework├── src

- **Language**: TypeScript for type safety and better developer experience│   ├── assets

- **Icons**: Devicon for technology icons│   │   └── astro.svg

- **Build Tool**: Vite for fast development and optimized builds│   ├── components

│   │   └── Welcome.astro

## 🚀 Project Structure│   ├── layouts

│   │   └── Layout.astro

```text│   └── pages

/│       └── index.astro

├── public/                 # Static assets└── package.json

├── src/```

│   ├── assets/            # Images and media files

│   ├── components/        # Reusable UI componentsTo learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

│   │   ├── AnimatedText.astro

│   │   ├── Icon.astro## 🧞 Commands

│   │   ├── Section.astro

│   │   └── Title.astroAll commands are run from the root of the project, from a terminal:

│   ├── constants/         # Data and configuration

│   │   ├── about.ts       # About section content| Command                   | Action                                           |

│   │   ├── certificate.ts # Certifications data| :------------------------ | :----------------------------------------------- |

│   │   ├── education.ts   # Education information| `npm install`             | Installs dependencies                            |

│   │   ├── experience.ts  # Work experience| `npm run dev`             | Starts local dev server at `localhost:4321`      |

│   │   ├── link.ts        # Social links and contacts| `npm run build`           | Build your production site to `./dist/`          |

│   │   └── technology.ts  # Skills and technologies| `npm run preview`         | Preview your build locally, before deploying     |

│   ├── layouts/           # Page layouts| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |

│   │   └── Layout.astro| `npm run astro -- --help` | Get help using the Astro CLI                     |

│   ├── page-components/   # Page-specific components

│   │   ├── Footer.astro## 👀 Want to learn more?

│   │   └── Main.astro

│   ├── pages/             # Routes and pagesFeel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

│   │   └── index.astro
│   └── styles/            # Global styles
│       └── global.css
├── astro.config.ts        # Astro configuration
├── tailwind.config.ts     # Tailwind configuration
└── package.json
````

## 🚀 Getting Started

### Prerequisites

-   Node.js (version 18 or higher)
-   npm or yarn package manager

### Installation

1. **Clone the repository**

    ```bash
    git clone https://github.com/shubhmjain30/portfolio.git
    cd portfolio
    ```

2. **Install dependencies**

    ```bash
    npm install
    ```

3. **Start the development server**

    ```bash
    npm run dev
    ```

4. **Open your browser**
   Navigate to `http://localhost:4321` to see the portfolio

## 📝 Available Scripts

| Command           | Action                                       |
| :---------------- | :------------------------------------------- |
| `npm install`     | Install dependencies                         |
| `npm run dev`     | Start development server at `localhost:4321` |
| `npm run build`   | Build production site to `./dist/`           |
| `npm run preview` | Preview production build locally             |
| `npm run astro`   | Run Astro CLI commands                       |

## 🎨 Customization

### Content Updates

-   **About Section**: Edit `src/constants/about.ts`
-   **Experience**: Update `src/constants/experience.ts`
-   **Skills**: Modify `src/constants/technology.ts`
-   **Education**: Update `src/constants/education.ts`
-   **Certifications**: Edit `src/constants/certificate.ts`
-   **Contact Links**: Modify `src/constants/link.ts`

### Styling

-   Global styles: `src/styles/global.css`
-   Tailwind configuration: `tailwind.config.ts`
-   Component-specific styles are inline with Tailwind classes

## 🚀 Deployment

This portfolio is optimized for deployment on various platforms:

-   **Vercel**: Connect your repository for automatic deployments
-   **Netlify**: Deploy directly from Git or upload the `dist` folder
-   **GitHub Pages**: Use GitHub Actions for automated deployment
-   **Any Static Host**: Upload the contents of `dist/` after running `npm run build`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

While this is a personal portfolio, suggestions and improvements are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch
3. Submit a pull request

---

Built with ❤️ by Shubham Jain
