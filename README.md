# Expense Tracker

A small web app to add, edit, delete, search and page through expenses. Course project, built with plain HTML, CSS and JavaScript.

## What I did
The course provided a template that stored expenses in the browser's local storage, plus an API server. My part was converting the front end to use the REST API with `fetch`:
- `GET` with pagination (`page`, `limit`) and search
- `POST` to create, `PUT` to update, `DELETE` to remove
- loading indicator, disabled submit button while loading, toast messages and error alerts
- previous / next page buttons

The API server was provided by the course; it is not part of this repository.

## Run
Open `index.html` in a browser. The app needs internet access to reach the course API, and it will only work while that server is available.

## Files
- `index.html`, `styles.css`: layout and style (from the template)
- `script.js`: application logic and API calls

## Possible improvements
- Show a friendlier message than `alert` when a request fails
- Validate input on the client
- Add tests
