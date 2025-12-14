# Job Tracker Backend

This is the backend service for the Job Tracker application. It provides APIs for user authentication, job management, and AI-powered features like cover letter generation.

## Features

- **User Authentication**: Register and login securely using JWT.
- **Job Management**: CRUD operations for tracking job applications (Company, Title, Description, Status, etc.).
- **AI Integration**: Generate personalized cover letters using Google Gemini AI based on uploaded CVs and job descriptions.
- **File Upload**: Upload and manage CVs (PDF format).
- **API Documentation**: Interactive API docs using Swagger UI.

## Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: MongoDB (with Mongoose)
- **AI**: Google Generative AI (Gemini)
- **Authentication**: JSON Web Tokens (JWT) & Cookies
- **File Handling**: Multer
- **Documentation**: Swagger / OpenAPI

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (Local or Atlas)
- Google Gemini API Key

## Installation

1. **Navigate to the backend folder**:

   ```bash
   cd backend
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Environment Configuration**:
   Create a `.env` file in the root of the `backend` directory and add the following variables:

   ```env
   PORT=4000
   MONGO_URI=mongodb://localhost:27017/chatkuy_db
   JWT_SECRET=your_super_secret_key_here
   GEMINI_API_KEY=your_google_gemini_api_key
   ```

4. **Run the application**:

   ```bash
   npm run dev
   ```

   The server will start on `http://localhost:4000`.

## API Documentation

Once the server is running, you can access the full API documentation at:

[http://localhost:4000/docs](http://localhost:4000/docs)

## Project Structure

- `src/config`: Database and Swagger configuration.
- `src/controllers`: Logic for handling API requests (Auth, Jobs, AI, Users).
- `src/middleware`: Authentication and other middleware.
- `src/models`: Mongoose data models (User, Job, CoverLetter).
- `src/routes`: API route definitions.
- `src/utils`: Utility functions (e.g., file upload configuration).
- `src/uploads`: Directory for storing uploaded files.

## License

ISC
