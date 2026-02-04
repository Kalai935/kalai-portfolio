# Kalai Muthu - AI & Automation Portfolio

An ultra-premium, interactive portfolio website for Kalai Muthu, showcasing experience in AI/ML, Automation, and Full Stack Development. Built with Next.js, Three.js, and Google Gemini AI.

![Portfolio Preview](public/preview.png)

## 🌟 Key Features

*   **3D Cinematic Hero**: Immersive starfield background using `@react-three/fiber` and `maath`.
*   **AI Assistant Chatbot**:
    *   Powered by **Google Gemini** (`gemini-1.5-flash-001`).
    *   Trained on Kalai's specific resume, skills, and projects.
    *   Streaming text responses for a real-time conversational experience.
*   **Responsive Design**: Fully optimized for Desktop, Tablet, and Mobile.
*   **Interactive UI**: Smooth animations with Framer Motion, magnetic buttons, and glassmorphism styling.

## 🛠️ Tech Stack

*   **Framework**: [Next.js 15+ (App Router)](https://nextjs.org/)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **3D Graphics**: [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/), [Drei](https://github.com/pmndrs/drei)
*   **AI Integration**: [Vercel AI SDK](https://sdk.vercel.ai/), Google Gemini
*   **Animations**: [Framer Motion](https://www.framer.com/motion/)

## 🚀 Getting Started

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/Kalai935/kalai-portfolio.git
    cd kalai-portfolio
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Setup Environment Variables**:
    Create a `.env.local` file in the root directory and add your Google Gemini API Key:
    ```bash
    GOOGLE_GENERATIVE_AI_API_KEY=your_key_here
    ```
    *Get your key from [Google AI Studio](https://aistudio.google.com/)*

4.  **Run the development server**:
    ```bash
    npm run dev
    ```

5.  **Open your browser**:
    Visit [http://localhost:3000](http://localhost:3000) to see the site.

## 🤖 AI Chatbot Details

The chatbot sits in the bottom-right corner. It uses a **custom system prompt** containing Kalai's resume details.
*   **Provider**: Google Generative AI
*   **Model**: `gemini-1.5-flash-001`
*   **Streaming**: Uses Text Stream Protocol for low-latency responses.

## 📦 Deployment

This project is optimized for deployment on **Vercel**.

1.  Push your code to GitHub.
2.  Import the repository in Vercel.
3.  **CRITICAL**: Add `GOOGLE_GENERATIVE_AI_API_KEY` to the Vercel Environment Variables.
4.  Deploy!

## 📄 License
MIT
