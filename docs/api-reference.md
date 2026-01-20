# API Reference

This document describes the API endpoints for the TinyLink application.

## Base URL
All API endpoints are prefixed with `/api`.

## Authentication
All protected endpoints require authentication via Clerk. Include the authorization header with your Clerk session token.

## Endpoints

### POST /api/links
Create a new shortened link.

**Request Body:**
```json
{
  "originalUrl": "https://example.com/very/long/url",
  "customSlug": "optional-custom-slug", // Optional
  "expiresAt": "2024-12-31T23:59:59Z"   // Optional
}
```

**Response:**
```json
{
  "id": 1,
  "shortUrl": "https://tinylink.com/abc123",
  "originalUrl": "https://example.com/very/long/url",
  "createdAt": "2024-01-20T10:00:00Z"
}
```

**Status Codes:**
- 201: Created
- 400: Bad Request (invalid URL)
- 401: Unauthorized
- 409: Conflict (slug already exists)

### GET /api/links
Get all links for the authenticated user.

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)

**Response:**
```json
{
  "links": [
    {
      "id": 1,
      "shortUrl": "https://tinylink.com/abc123",
      "originalUrl": "https://example.com",
      "clicks": 42,
      "createdAt": "2024-01-20T10:00:00Z",
      "isActive": true
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25
  }
}
```

### GET /api/links/:id
Get details for a specific link.

**Response:**
```json
{
  "id": 1,
  "shortUrl": "https://tinylink.com/abc123",
  "originalUrl": "https://example.com",
  "clicks": 42,
  "createdAt": "2024-01-20T10:00:00Z",
  "analytics": [
    {
      "clickedAt": "2024-01-20T11:00:00Z",
      "country": "US",
      "referrer": "https://google.com"
    }
  ]
}
```

### PUT /api/links/:id
Update a link (owner only).

**Request Body:**
```json
{
  "originalUrl": "https://new-url.com",
  "isActive": false
}
```

### DELETE /api/links/:id
Delete a link (owner only).

**Status Codes:**
- 204: No Content
- 403: Forbidden (not owner)
- 404: Not Found

### GET /api/analytics/:linkId
Get analytics for a specific link.

**Query Parameters:**
- `startDate`: Start date (ISO 8601)
- `endDate`: End date (ISO 8601)

**Response:**
```json
{
  "totalClicks": 150,
  "uniqueVisitors": 120,
  "topReferrers": [
    {"referrer": "google.com", "clicks": 50},
    {"referrer": "twitter.com", "clicks": 30}
  ],
  "clicksByDate": [
    {"date": "2024-01-20", "clicks": 10},
    {"date": "2024-01-21", "clicks": 15}
  ]
}
```

### GET /:slug
Redirect to the original URL.

**Status Codes:**
- 302: Found (redirect)
- 404: Not Found
- 410: Gone (expired)

## Error Response Format

All errors follow this format:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid URL format",
    "details": {
      "field": "originalUrl",
      "reason": "Must be a valid HTTP/HTTPS URL"
    }
  }
}
```

## Rate Limiting

- 100 requests per minute for link creation
- 1000 requests per minute for link access
- Headers included: `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`

## Validation Rules

- URLs must be valid HTTP or HTTPS
- Custom slugs: 3-20 alphanumeric characters
- Expiration dates cannot be in the past
- Users can create max 1000 links per day