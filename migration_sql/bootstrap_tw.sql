-- Milkyway Taiwan. Run on a fresh D1 database before the first Pages deployment.
-- Schema only. Contains no users, credentials, or customer data.

CREATE TABLE IF NOT EXISTS accommodations (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL,
    description TEXT DEFAULT '',
    location TEXT DEFAULT '',
    type TEXT DEFAULT '',
    price_per_night INTEGER DEFAULT 0,
    images TEXT DEFAULT '[]',
    thumbnail TEXT DEFAULT '',
    amenities TEXT DEFAULT '[]',
    facilities TEXT DEFAULT '[]',
    rating REAL DEFAULT 0,
    is_active INTEGER DEFAULT 1,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS balance_receipts (
    id TEXT PRIMARY KEY,
    reservation_id TEXT NOT NULL,
    amount INTEGER,
    signer_name TEXT,
    collected_by TEXT,
    guide_name TEXT,
    r2_key TEXT,
    status TEXT,
    signed_at TEXT,
    processed_at TEXT,
    processed_by TEXT
);

CREATE TABLE IF NOT EXISTS banners (
    id TEXT PRIMARY KEY,
    image TEXT,
    pc_image TEXT,
    tag TEXT,
    title TEXT,
    subtitle TEXT,
    link TEXT,
    sort_order INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now')),
    pc_title TEXT,
    pc_subtitle TEXT,
    pc_tag TEXT
);

CREATE TABLE IF NOT EXISTS categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    icon TEXT,
    image TEXT,
    sort_order INTEGER DEFAULT 0,
    is_active INTEGER DEFAULT 1,
    landing_hero_image TEXT,
    landing_hero_images TEXT,
    landing_hero_tagline TEXT,
    landing_hero_title TEXT,
    landing_hero_subtitle TEXT,
    landing_accent_color TEXT,
    landing_highlights TEXT,
    landing_product_grid_title TEXT,
    type TEXT DEFAULT 'product'
);

CREATE TABLE IF NOT EXISTS category_tabs (
    id TEXT PRIMARY KEY,
    name TEXT,
    title TEXT,
    subtitle TEXT,
    banner_image TEXT,
    sort_order INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS chat_messages (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    room_id TEXT NOT NULL,
    sender_id TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now')),
    is_read INTEGER DEFAULT 0,
    FOREIGN KEY (room_id) REFERENCES chat_rooms(id)
);

CREATE TABLE IF NOT EXISTS chat_rooms (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    user1_id TEXT NOT NULL,
    user2_id TEXT NOT NULL,
    last_message TEXT DEFAULT '',
    last_message_at TEXT DEFAULT (datetime('now')),
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS event_banners (
    id TEXT PRIMARY KEY,
    image TEXT,
    background_color TEXT DEFAULT '#0F766E',
    tag TEXT,
    title TEXT,
    icon TEXT,
    link TEXT,
    location TEXT DEFAULT 'all',
    sort_order INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS faq_categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0,
    is_active INTEGER DEFAULT 1,
    created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS faqs (
    id TEXT PRIMARY KEY,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    category TEXT DEFAULT 'general',
    sort_order INTEGER DEFAULT 0,
    is_active INTEGER DEFAULT 1,
    created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS guide_invites (
    token TEXT PRIMARY KEY,
    created_at TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    used_at TEXT,
    guide_id TEXT
);

CREATE TABLE IF NOT EXISTS guide_links (
    token TEXT PRIMARY KEY,
    reservation_id TEXT NOT NULL,
    created_at TEXT NOT NULL,
    revoked_at TEXT,
    last_opened_at TEXT,
    created_by TEXT,
    guide_name TEXT,
    revoke_reason TEXT
);

CREATE TABLE IF NOT EXISTS guides (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL,
    bio TEXT DEFAULT '',
    phone TEXT DEFAULT '',
    languages TEXT DEFAULT '[]',
    specialties TEXT DEFAULT '[]',
    image TEXT DEFAULT '',
    status TEXT DEFAULT 'active',
    is_active INTEGER DEFAULT 1,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    jlpt_level TEXT DEFAULT '',
    guide_role TEXT DEFAULT 'guide',
    has_vehicle INTEGER,
    vehicle_model TEXT DEFAULT '',
    vehicle_seats INTEGER DEFAULT 0,
    vehicle_photos TEXT DEFAULT '[]',
    experience_years INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS hotels (
    id TEXT PRIMARY KEY NOT NULL,
    code TEXT DEFAULT '',
    name_kr TEXT NOT NULL,
    name_local TEXT DEFAULT '',
    country TEXT DEFAULT '',
    city TEXT DEFAULT '',
    region TEXT DEFAULT '',
    star_rating INTEGER DEFAULT 0,
    address TEXT DEFAULT '',
    latitude REAL,
    longitude REAL,
    description TEXT DEFAULT '',
    website TEXT DEFAULT '',
    images TEXT DEFAULT '[]',
    amenities TEXT DEFAULT '[]',
    is_active INTEGER DEFAULT 1,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
    phone TEXT DEFAULT '',
    check_in TEXT DEFAULT '',
    check_out TEXT DEFAULT '',
    map_url TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS inquiries (
    id TEXT PRIMARY KEY,
    user_id TEXT,
    name TEXT,
    email TEXT,
    kind TEXT,
    reservation_number TEXT,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'new',
    admin_note TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT
);

CREATE TABLE IF NOT EXISTS itinerary_templates (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL,
    description TEXT DEFAULT '',
    days TEXT DEFAULT '[]',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS magazines (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    subtitle TEXT,
    content TEXT,
    thumbnail TEXT,
    category TEXT,
    author TEXT,
    is_published INTEGER DEFAULT 1,
    view_count INTEGER DEFAULT 0,
    sort_order INTEGER DEFAULT 0,
    tag TEXT,
    is_featured INTEGER DEFAULT 0,
    location_name TEXT,
    location_address TEXT,
    location_phone TEXT,
    location_website TEXT,
    location_hours TEXT,
    map_embed_url TEXT,
    map_query TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now')),
    author_image TEXT,
    blog_meta TEXT,
    slug TEXT,
    seo_meta TEXT,
    publish_at TEXT
);

CREATE TABLE IF NOT EXISTS margin_sheets (
    owner_kind TEXT NOT NULL,
    owner_id TEXT NOT NULL,
    data TEXT NOT NULL,
    updated_at TEXT,
    PRIMARY KEY (owner_kind, owner_id)
);

CREATE TABLE IF NOT EXISTS notifications (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL,
    type TEXT NOT NULL,
    title TEXT NOT NULL,
    message TEXT,
    link TEXT,
    is_read INTEGER DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    category TEXT,
    price REAL DEFAULT 0,
    images TEXT DEFAULT '[]',
    thumbnail TEXT,
    status TEXT DEFAULT 'active',
    featured INTEGER DEFAULT 0,
    popular INTEGER DEFAULT 0,
    tags TEXT DEFAULT '[]',
    faqs TEXT DEFAULT '[]',
    sort_order INTEGER DEFAULT 0,
    view_count INTEGER DEFAULT 0,
    reservation_count INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now')),
    notices TEXT,
    package_type TEXT,
    duration TEXT,
    original_price INTEGER,
    is_featured INTEGER DEFAULT 0,
    is_popular INTEGER DEFAULT 0,
    booking_count INTEGER DEFAULT 0,
    main_images TEXT DEFAULT '[]',
    gallery_images TEXT DEFAULT '[]',
    detail_images TEXT DEFAULT '[]',
    itinerary_images TEXT DEFAULT '[]',
    included TEXT DEFAULT '[]',
    excluded TEXT DEFAULT '[]',
    detail_slides TEXT DEFAULT '[]',
    detail_blocks TEXT DEFAULT '[]',
    itinerary_blocks TEXT DEFAULT '[]',
    highlights TEXT DEFAULT '[]',
    pricing_options TEXT DEFAULT '[]',
    accommodation_options TEXT DEFAULT '[]',
    vehicle_options TEXT DEFAULT '[]'
);

CREATE TABLE IF NOT EXISTS promotions (
    id TEXT PRIMARY KEY NOT NULL,
    title TEXT NOT NULL,
    subtitle TEXT DEFAULT '',
    group_name TEXT DEFAULT '',
    badge TEXT DEFAULT '',
    art_text TEXT DEFAULT '',
    theme TEXT DEFAULT 'mint',
    image TEXT DEFAULT '',
    product_ids TEXT DEFAULT '[]',
    is_active INTEGER DEFAULT 1,
    sort_order INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS quick_links (
    id TEXT PRIMARY KEY,
    icon TEXT,
    image TEXT,
    label TEXT,
    path TEXT,
    sort_order INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS quote_tracking (
    quote_id TEXT PRIMARY KEY,
    sent_at TEXT,
    first_viewed_at TEXT,
    last_viewed_at TEXT,
    view_count INTEGER DEFAULT 0,
    merged TEXT,
    sent_via TEXT,
    send_failed_at TEXT,
    send_error TEXT,
    quote_number TEXT
);

CREATE TABLE IF NOT EXISTS quotes (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT,
    type TEXT NOT NULL,
    name TEXT NOT NULL,
    phone TEXT,
    email TEXT,
    destination TEXT,
    headcount TEXT,
    period TEXT,
    budget TEXT,
    travel_types TEXT,
    accommodations TEXT,
    vehicle TEXT,
    additional_request TEXT,
    attachment_url TEXT,
    status TEXT DEFAULT 'pending',
    admin_note TEXT,
    estimate_url TEXT,
    confirmed_start_date TEXT,
    confirmed_end_date TEXT,
    confirmed_price INTEGER,
    deposit INTEGER,
    deposit_status TEXT DEFAULT 'unpaid',
    balance_status TEXT DEFAULT 'unpaid',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
    itinerary_template_id TEXT,
    document_content TEXT
);

CREATE TABLE IF NOT EXISTS recently_viewed (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    product_id TEXT NOT NULL,
    viewed_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS reservations (
    id TEXT PRIMARY KEY,
    type TEXT DEFAULT 'tour',
    product_name TEXT,
    customer_name TEXT,
    customer_email TEXT,
    customer_phone TEXT,
    travelers INTEGER DEFAULT 1,
    start_date TEXT,
    end_date TEXT,
    status TEXT DEFAULT 'pending',
    total_price REAL DEFAULT 0,
    deposit_amount REAL DEFAULT 0,
    balance_amount REAL DEFAULT 0,
    payment_method TEXT,
    daily_accommodations TEXT DEFAULT '[]',
    notes TEXT,
    history TEXT DEFAULT '[]',
    user_id TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now')),
    assigned_guide TEXT,
    contract_url TEXT,
    itinerary_url TEXT,
    deposit_status TEXT DEFAULT 'unpaid',
    balance_status TEXT DEFAULT 'unpaid',
    are_assignments_visible_to_user INTEGER DEFAULT 0,
    price_breakdown TEXT,
    document_content TEXT,
    duration TEXT,
    source TEXT,
    product_id TEXT,
    paypal_invoice TEXT,
    reservation_number TEXT,
    itinerary_template_id TEXT,
    contract_data TEXT
);

CREATE TABLE IF NOT EXISTS review_helpful (
    review_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (review_id, user_id)
);

CREATE TABLE IF NOT EXISTS reviews (
    id TEXT PRIMARY KEY,
    user_id TEXT,
    user_name TEXT,
    user_avatar TEXT,
    product_id TEXT,
    product_name TEXT,
    rating INTEGER DEFAULT 5,
    title TEXT,
    content TEXT,
    images TEXT DEFAULT '[]',
    comments TEXT DEFAULT '[]',
    is_approved INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now')),
    visit_date TEXT,
    companion TEXT,
    highlights TEXT DEFAULT '[]'
);

CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id),
    expires_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT,
    updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS tour_ops (
    reservation_id TEXT PRIMARY KEY,
    vehicle_id TEXT,
    driver_id TEXT,
    pickup_at TEXT,
    flight_no TEXT,
    note TEXT,
    balance_by TEXT,
    balance_role TEXT,
    balance_at TEXT,
    updated_at TEXT,
    deposit_due TEXT
);

CREATE TABLE IF NOT EXISTS tour_settlements (
    reservation_id TEXT PRIMARY KEY,
    status TEXT,
    data TEXT,
    advance INTEGER,
    plan_total INTEGER,
    actual_total INTEGER,
    guide_name TEXT,
    created_at TEXT,
    updated_at TEXT,
    submitted_at TEXT,
    approved_at TEXT
);

CREATE TABLE IF NOT EXISTS tourist_spots (
    id TEXT PRIMARY KEY NOT NULL,
    name_kr TEXT NOT NULL,
    name_local TEXT DEFAULT '',
    address TEXT DEFAULT '',
    description TEXT DEFAULT '',
    images TEXT DEFAULT '[]',
    is_active INTEGER DEFAULT 1,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
    region TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS travel_guides (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    subtitle TEXT,
    content TEXT,
    thumbnail TEXT,
    category TEXT,
    tags TEXT DEFAULT '[]',
    view_count INTEGER DEFAULT 0,
    is_published INTEGER DEFAULT 1,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS travel_mate_comments (
    id TEXT PRIMARY KEY,
    post_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    user_name TEXT DEFAULT '',
    user_image TEXT DEFAULT '',
    content TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (post_id) REFERENCES travel_mates(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS travel_mate_requests (
    id TEXT PRIMARY KEY,
    post_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    user_name TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    UNIQUE(post_id, user_id)
);

CREATE TABLE IF NOT EXISTS travel_mates (
    id TEXT PRIMARY KEY,
    user_id TEXT,
    user_name TEXT,
    user_avatar TEXT,
    title TEXT NOT NULL,
    content TEXT,
    destination TEXT,
    travel_date TEXT,
    max_members INTEGER DEFAULT 4,
    current_members INTEGER DEFAULT 1,
    status TEXT DEFAULT 'open',
    tags TEXT DEFAULT '[]',
    created_at TEXT DEFAULT (datetime('now')),
    image TEXT,
    start_date TEXT,
    end_date TEXT,
    duration TEXT,
    recruit_count INTEGER DEFAULT 1,
    gender TEXT DEFAULT 'any',
    age_groups TEXT DEFAULT '[]',
    region TEXT,
    styles TEXT DEFAULT '[]',
    author_info TEXT,
    view_count INTEGER DEFAULT 0,
    comment_count INTEGER DEFAULT 0,
    author_name TEXT,
    author_image TEXT,
    description TEXT
);

CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    google_id TEXT UNIQUE,
    email TEXT UNIQUE,
    name TEXT,
    role TEXT DEFAULT 'user',
    avatar_url TEXT,
    password_hash TEXT
);

CREATE TABLE IF NOT EXISTS wishlist (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    product_id TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_balance_receipts_reservation ON balance_receipts (reservation_id);

CREATE INDEX IF NOT EXISTS idx_guide_links_reservation ON guide_links (reservation_id);

CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries (created_at);

CREATE UNIQUE INDEX IF NOT EXISTS idx_magazines_slug ON magazines(slug) WHERE slug IS NOT NULL AND slug != '';

CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id, created_at);

CREATE INDEX IF NOT EXISTS idx_review_helpful_review ON review_helpful(review_id);
