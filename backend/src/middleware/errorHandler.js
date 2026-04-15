/**
 * Express error handler middleware.
 * Handles 404 (not found) and 500 (internal server error) responses.
 */

export function notFoundHandler(req, res) {
  res.status(404).json({ error: 'Not found' })
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  console.error(err)
  res.status(500).json({ error: 'Internal server error' })
}
