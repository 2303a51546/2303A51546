# Stage 1

## Approach
Fetched notifications from the API and sorted them by priority and recency.

## Priority Logic
- Placement = weight 3 (highest)
- Result = weight 2
- Event = weight 1 (lowest)

## Sorting
1. First sort by weight (Placement > Result > Event)
2. If same type, sort by Timestamp (newest first)

## How Top 10 is Maintained
- Every time the function runs, it fetches fresh data from API
- Re-sorts and slices top 10
- New notifications naturally bubble up due to recency sorting