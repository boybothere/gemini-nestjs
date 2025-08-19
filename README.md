# NestJS Gemini AI Backend 

This project serves as a professional boilerplate and foundational implementation for integrating the **Google Gemini API** with a **NestJS** backend. It provides a clean, secure and feature-rich starting point for building more complex generative AI applications.

---

## Core Features

* ** Conversational AI:** A multi-turn chat endpoint that uses client-provided history to maintain conversation context. The backend itself remains stateless.
* ** Vision Capabilities:** An endpoint that can analyze images and answer questions about them using `multipart/form-data` for file uploads.
* ** Text Generation:** A simple endpoint for single-prompt text generation.
* ** Robust & Secure:** The API is protected by **Rate Limiting** (`nestjs-throttler`) to prevent spam and abuse.

---

## Tech Stack

* **Framework:** NestJS
* **AI:** Google Gemini API (`@google/generative-ai`)
* **Validation:** `class-validator`, `class-transformer`
* **Security:** `nestjs-throttler`
* **Configuration:** `@nestjs/config`

---

## Getting Started

### Prerequisites

* Node.js (v18 or higher recommended)
* An active Google Gemini API Key

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/boybothere/gemini-nestjs
    cd gemini-nestjs
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root directory and add your Gemini API key:
    ```
    GEMINI_API_KEY=your_google_gemini_api_key
    ```

4.  **Run the application:**
    ```bash
    npm run start:dev
    ```
    The server will be running on `http://localhost:3000`.

---

## API Endpoints

| Method | Endpoint                    | Description                                  | Body Example                                                              |
| :----- | :-------------------------- | :------------------------------------------- | :------------------------------------------------------------------------ |
| `POST` | `/gemini/get-text`          | Generates text from a single prompt.         | `{ "prompt": "Hello world" }`                                             |
| `POST` | `/gemini/get-image-text`    | Generates text from an image and prompt.     | `multipart/form-data` with `prompt` (text) and `file` (image) fields. |
| `POST` | `/gemini/chat`              | Continues a conversation using client history. | `{ "history": [...], "message": "..." }`                                |
