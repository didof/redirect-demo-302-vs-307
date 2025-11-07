# HTTP Redirect Demo: 302 vs 307

[🇮🇹](/docs/ita.md)

This project is a simple, practical demonstration of the fundamental difference between HTTP status codes **302 (Found)** and **307 (Temporary Redirect)**, specifically regarding how browsers handle `POST` requests during redirection.

## 🎯 Demo Objective

Many developers assume that a redirect always preserves the original request method. This demo proves that:

  * **302 (Found)**: Historically, browsers change the method from `POST` to `GET` when following this redirect, discarding the request body.
  * **307 (Temporary Redirect)**: Introduced to explicitly resolve the ambiguity of 302. It guarantees that the method (`POST`) and the request body are preserved when following the redirect.

## 🛠️ Technologies Used

  * Node.js
  * Express.js
  * Native HTML5 (for the test forms)

## 🚀 Getting Started

### Prerequisites

  * Node.js installed on your system.
  * [pnpm](https://pnpm.io/) as the package manager (the project uses `pnpm@10.18.0` as specified in `package.json`).

### Installation

1.  Install the dependencies:
    ```bash
    pnpm install
    ```

### Running the App

Start the development server:

```bash
pnpm run dev
```

The server will start at `http://localhost:3000`.

## 🧪 How to Test

1.  Open your browser and navigate to `http://localhost:3000`.

2.  You will see two forms:

    ### Test 1: 302 (Found)

      * Click on **"Send POST (302)"**.
      * The form sends a `POST` request to `/redirect-302`.
      * The server responds with a `302` redirect to `/target`.
      * **Expected Result**: You will arrive at the destination page with the **GET** method, and the original data will be missing.

    ### Test 2: 307 (Temporary Redirect)

      * Go back to the home page and click on **"Send POST (307)"**.
      * The form sends a `POST` request to `/redirect-307`.
      * The server responds with a `307` redirect to `/target`.
      * **Expected Result**: You will arrive at the destination page maintaining the **POST** method, and the original data (`Test-307-Data`) will be visible.

## 📂 Project Structure

  * `server.js`: The Express server that handles routes, redirects, and the target page.
  * `index.html`: The user interface containing the two HTML forms to trigger the POST requests.
  * `package.json`: Project definition and dependencies.