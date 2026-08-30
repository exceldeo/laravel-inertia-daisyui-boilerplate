# Laravel + Inertia + React + daisyUI Boilerplate

A starting point for building Laravel applications with a React frontend, wired up through [Inertia.js](https://inertiajs.com) and styled with [Tailwind CSS](https://tailwindcss.com) + [daisyUI](https://daisyui.com).

## Tech Stack

- **Backend:** Laravel 13, PHP ^8.3
- **Frontend:** React 18, Inertia.js (`@inertiajs/react`)
- **Styling:** Tailwind CSS 3 + daisyUI
- **Build tool:** Vite

## Requirements

- PHP ^8.3
- Composer
- Node.js + npm

## Getting Started

```bash
composer install
npm install
cp .env.example .env
php artisan key:generate
touch database/database.sqlite
php artisan migrate
```

Then start the dev servers in two terminals:

```bash
php artisan serve
```

```bash
npm run dev
```

Visit `http://localhost:8000` in your browser.

## Project Structure

Frontend code lives under `resources/js`:

```
resources/js/
├── Components/    # Reusable React components (button, card, spinner, textInput, typography)
├── Pages/          # Inertia page components (rendered by Route::get + inertia('Page'))
├── helper/         # Small JS utility helpers
└── app.jsx         # Inertia + React entry point
```

Routes are defined in [routes/web.php](routes/web.php) and return pages via the `inertia()` helper, e.g.:

```php
Route::get('/', function () {
    return inertia('Home');
});
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot module reload |
| `npm run build` | Build production frontend assets |
| `php artisan serve` | Start the local Laravel dev server |
| `php artisan test` | Run the test suite |

## License

This boilerplate is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
