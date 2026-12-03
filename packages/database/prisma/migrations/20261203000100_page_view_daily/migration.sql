CREATE TABLE "page_view_daily" (
    "day" DATE NOT NULL,
    "pathname" VARCHAR(74) NOT NULL,
    "views" BIGINT NOT NULL,
    CONSTRAINT "page_view_daily_pkey" PRIMARY KEY ("day", "pathname")
);
