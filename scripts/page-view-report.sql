BEGIN ISOLATION LEVEL REPEATABLE READ, READ ONLY;

-- Daily totals for the current UTC day and the preceding 29 days.
WITH dates AS (
    SELECT (CURRENT_TIMESTAMP AT TIME ZONE 'UTC')::date - ago AS day
    FROM generate_series(0, 29) AS days(ago)
)
SELECT day, COALESCE(SUM(views), 0) AS page_views
FROM dates
LEFT JOIN page_view_daily USING (day)
GROUP BY day
ORDER BY day DESC;

-- Most viewed pages over the same period.
SELECT pathname, SUM(views) AS page_views
FROM page_view_daily
WHERE day BETWEEN (CURRENT_TIMESTAMP AT TIME ZONE 'UTC')::date - 29
              AND (CURRENT_TIMESTAMP AT TIME ZONE 'UTC')::date
GROUP BY pathname
ORDER BY page_views DESC, pathname
LIMIT 25;

COMMIT;
