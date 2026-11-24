--------------지역 테이블-----------------
--DROP TABLE regions;
CREATE TABLE regions (
    region_id	BIGINT  PRIMARY KEY,
    sido	    VARCHAR(512),
    sgg         VARCHAR(512),
    umd	        VARCHAR(512),
    ri	        VARCHAR(512),
    full_name	VARCHAR(512),
    latitude	FLOAT8,
    longitude	FLOAT8
);

--------------유저 테이블-----------------
--DROP TABLE users;
CREATE TABLE users (
	user_key BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,  
	user_id VARCHAR(400) NOT NULL UNIQUE,
	region_id BIGINT NOT NULL,
	email VARCHAR(200) NULL,
	nickname VARCHAR(40) NOT NULL,
	role VARCHAR(20) NOT NULL DEFAULT 'USER',
	status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
	password_fail_count int2 NULL,
	created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
	updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE users
ADD CONSTRAINT fk_users_region FOREIGN KEY (region_id)
REFERENCES regions (region_id)
ON UPDATE RESTRICT
ON DELETE RESTRICT;

ALTER TABLE users
ADD COLUMN password VARCHAR(255);

ALTER TABLE users
ALTER COLUMN password SET NOT NULL;

ALTER TABLE users
ALTER COLUMN password_fail_count SET DEFAULT 0;

UPDATE users
SET password_fail_count = 0
WHERE password_fail_count IS NULL;

ALTER TABLE users
ADD COLUMN last_login_at TIMESTAMPTZ NULL;

CREATE INDEX idx_users_region
    ON users(region_id);

---------------카테고리 테이블-----------------
CREATE TABLE categories (
    category_id     BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    parent_id       BIGINT NULL,
    category_name   VARCHAR(100) NOT NULL,
    sort_order      INTEGER NOT NULL DEFAULT 0,
    status          VARCHAR(20) NOT NULL DEFAULT 'ACTIVE'
                    CHECK (status IN ('ACTIVE', 'INACTIVE')),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_categories_parent
        FOREIGN KEY (parent_id)
        REFERENCES categories(category_id)
        ON UPDATE RESTRICT
        ON DELETE RESTRICT
);

CREATE INDEX idx_categories_parent
    ON categories(parent_id);
	
---------------상품 테이블-----------------
CREATE TABLE items (
    item_id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    seller_key      BIGINT NOT NULL,
    category_id     BIGINT NOT NULL,
    region_id       BIGINT NOT NULL,
    title           VARCHAR(200) NOT NULL,
    description     TEXT NOT NULL,
    price           BIGINT NOT NULL DEFAULT 0
                    CHECK (price >= 0),
    status          VARCHAR(20) NOT NULL DEFAULT 'SELLING'
					CHECK (
					    status IN (
					        'SELLING',
					        'RESERVED',
					        'SOLD',
					        'HIDDEN',
					        'DELETED'
					    )
					),
    view_count      INTEGER NOT NULL DEFAULT 0
                    CHECK (view_count >= 0),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted_at      TIMESTAMPTZ NULL,
    CONSTRAINT fk_items_seller
        FOREIGN KEY (seller_key)
        REFERENCES users(user_key)
        ON UPDATE RESTRICT
        ON DELETE RESTRICT,
    CONSTRAINT fk_items_category
        FOREIGN KEY (category_id)
        REFERENCES categories(category_id)
        ON UPDATE RESTRICT
        ON DELETE RESTRICT,
    CONSTRAINT fk_items_region
        FOREIGN KEY (region_id)
        REFERENCES regions(region_id)
        ON UPDATE RESTRICT
        ON DELETE RESTRICT
);

-- 판매자가 등록한 상품 조회
CREATE INDEX idx_items_seller_created
    ON items(seller_key, created_at DESC);

-- 특정 지역의 판매 중인 상품 조회
CREATE INDEX idx_items_region_status_created
    ON items(region_id, status, created_at DESC);

-- 특정 카테고리의 판매 중인 상품 조회
CREATE INDEX idx_items_category_status_created
    ON items(category_id, status, created_at DESC);

---------------상품 이미지 테이블-----------------
CREATE TABLE item_images (
    image_id        BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    item_id         BIGINT NOT NULL,
    image_url       TEXT NOT NULL,
    sort_order      SMALLINT NOT NULL DEFAULT 0
                    CHECK (sort_order >= 0),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_item_images_item
        FOREIGN KEY (item_id)
        REFERENCES items(item_id)
        ON DELETE CASCADE
    );

---------------관심상품 테이블-----------------
CREATE TABLE item_favorites (
	user_key 	BIGINT NOT NULL,
	item_id 	BIGINT NOT NULL,
	created_at	TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
	CONSTRAINT pk_item_favorites
		PRIMARY KEY (user_key, item_id),
	CONSTRAINT fk_item_favorites_user
		FOREIGN KEY (user_key)
		REFERENCES users(user_key)
		ON DELETE CASCADE,
	CONSTRAINT fk_item_favorites_item
		FOREIGN KEY (item_id)
		REFERENCES items(item_id)
		ON DELETE CASCADE 
);

-- 상품별 관심 등록 수 조회
CREATE INDEX idx_item_favorites_item
	ON item_favorites(item_id);
);

---------------채팅방-----------------
CREATE TABLE chat_rooms (
    chat_room_id    BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    item_id         BIGINT NOT NULL,
    buyer_key       BIGINT NOT NULL,
    status          VARCHAR(20) NOT NULL DEFAULT 'ACTIVE'
                    CHECK (status IN ('ACTIVE', 'CLOSED')),
    last_message_at TIMESTAMPTZ NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_chat_rooms_item
        FOREIGN KEY (item_id)
        REFERENCES items(item_id)
        ON DELETE RESTRICT,
    CONSTRAINT fk_chat_rooms_buyer
        FOREIGN KEY (buyer_key)
        REFERENCES users(user_key)
        ON DELETE RESTRICT,
    CONSTRAINT uq_chat_rooms_item_buyer
        UNIQUE (item_id, buyer_key)
);

-- 구매자가 참여 중인 채팅방 목록
CREATE INDEX idx_chat_rooms_buyer_last_message
    ON chat_rooms(buyer_key, last_message_at DESC);

---------------채팅메시지 테이블-----------------
CREATE TABLE chat_messages (
    message_id      BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    chat_room_id    BIGINT NOT NULL,
    sender_key      BIGINT NOT NULL,
    message_type    VARCHAR(20) NOT NULL DEFAULT 'TEXT'
                    CHECK (
                        message_type IN (
                            'TEXT',
                            'IMAGE',
                            'SYSTEM'
                        )
                    ),
    content         TEXT NULL,
    image_url       TEXT NULL,
    is_read         BOOLEAN NOT NULL DEFAULT FALSE,
    read_at         TIMESTAMPTZ NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted_at      TIMESTAMPTZ NULL,
    CONSTRAINT fk_chat_messages_room
        FOREIGN KEY (chat_room_id)
        REFERENCES chat_rooms(chat_room_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_chat_messages_sender
        FOREIGN KEY (sender_key)
        REFERENCES users(user_key)
        ON DELETE RESTRICT,
    CONSTRAINT ck_chat_messages_content
        CHECK (content IS NOT NULL OR image_url IS NOT NULL)
);

-- 채팅방의 메시지를 시간순으로 조회
CREATE INDEX idx_chat_messages_room_created
    ON chat_messages(chat_room_id, created_at);

-- 읽지 않은 메시지 조회
CREATE INDEX idx_chat_messages_room_unread
    ON chat_messages(chat_room_id, sender_key)
    WHERE is_read = FALSE;

---------------거래 테이블-----------------
CREATE TABLE trades (
    trade_id        BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    item_id         BIGINT NOT NULL,
    buyer_key       BIGINT NOT NULL,
    trade_price     BIGINT NOT NULL
                    CHECK (trade_price >= 0),
    status          VARCHAR(20) NOT NULL DEFAULT 'RESERVED'
                    CHECK (
                        status IN (
                            'RESERVED',
                            'COMPLETED',
                            'CANCELED'
                        )
                    ),
    reserved_at     TIMESTAMPTZ NULL,
    completed_at    TIMESTAMPTZ NULL,
    canceled_at     TIMESTAMPTZ NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_trades_item
        FOREIGN KEY (item_id)
        REFERENCES items(item_id)
        ON DELETE RESTRICT,
    CONSTRAINT fk_trades_buyer
        FOREIGN KEY (buyer_key)
        REFERENCES users(user_key)
        ON DELETE RESTRICT
);

-- RESERVED 또는 COMPLETED 거래는 상품당 한 건만 허용
CREATE UNIQUE INDEX uq_trades_active_item
    ON trades(item_id)
    WHERE status IN ('RESERVED', 'COMPLETED');

CREATE INDEX idx_trades_buyer_created
    ON trades(buyer_key, created_at DESC);

---------------거래 리뷰 테이블-----------------
CREATE TABLE trade_reviews (
    review_id       BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    trade_id        BIGINT NOT NULL,
    reviewer_key    BIGINT NOT NULL,
    reviewee_key    BIGINT NOT NULL,
    rating          SMALLINT NOT NULL
                    CHECK (rating BETWEEN 1 AND 5),
    content         VARCHAR(1000) NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_trade_reviews_trade
        FOREIGN KEY (trade_id)
        REFERENCES trades(trade_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_trade_reviews_reviewer
        FOREIGN KEY (reviewer_key)
        REFERENCES users(user_key)
        ON DELETE RESTRICT,
    CONSTRAINT fk_trade_reviews_reviewee
        FOREIGN KEY (reviewee_key)
        REFERENCES users(user_key)
        ON DELETE RESTRICT,
    CONSTRAINT ck_trade_reviews_different_users
        CHECK (reviewer_key <> reviewee_key),
    CONSTRAINT uq_trade_reviews_reviewer
        UNIQUE (trade_id, reviewer_key)
);

CREATE INDEX idx_trade_reviews_reviewee_created
    ON trade_reviews(reviewee_key, created_at DESC);

---------------신고 테이블-----------------
CREATE TABLE reports (
    report_id       BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    reporter_key    BIGINT NOT NULL,
    target_type     VARCHAR(20) NOT NULL
                    CHECK (
                        target_type IN (
                            'USER',
                            'ITEM',
                            'MESSAGE'
                        )
                    ),
    target_id       BIGINT NOT NULL,
    reason_code     VARCHAR(50) NOT NULL,
    description     TEXT NULL,
    status          VARCHAR(20) NOT NULL DEFAULT 'RECEIVED'
                    CHECK (
                        status IN (
                            'RECEIVED',
                            'REVIEWING',
                            'RESOLVED',
                            'REJECTED'
                        )
                    ),
    processed_at    TIMESTAMPTZ NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_reports_reporter
        FOREIGN KEY (reporter_key)
        REFERENCES users(user_key)
        ON DELETE RESTRICT
);

CREATE INDEX idx_reports_target
    ON reports(target_type, target_id);

CREATE INDEX idx_reports_status_created
    ON reports(status, created_at);

---------------알림 테이블-----------------
CREATE TABLE notifications (
    notification_id   BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_key          BIGINT NOT NULL,
    notification_type VARCHAR(30) NOT NULL
                      CHECK (
                          notification_type IN (
                              'CHAT',
                              'FAVORITE',
                              'PRICE_CHANGED',
                              'RESERVATION',
                              'TRADE_COMPLETED',
                              'REVIEW',
                              'SYSTEM'
                          )
                      ),
    title             VARCHAR(200) NOT NULL,
    content           TEXT NULL,
    reference_type    VARCHAR(30) NULL,
    reference_id      BIGINT NULL,
    is_read           BOOLEAN NOT NULL DEFAULT FALSE,
    read_at           TIMESTAMPTZ NULL,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_notifications_user
        FOREIGN KEY (user_key)
        REFERENCES users(user_key)
        ON DELETE CASCADE
);

CREATE INDEX idx_notifications_user_created
    ON notifications(user_key, created_at DESC);

CREATE INDEX idx_notifications_user_unread
    ON notifications(user_key, created_at DESC)
    WHERE is_read = FALSE;


---------------updated_at 자동변경-----------------

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
	NEW.updated_at = CURRENT_TIMESTAMP;
	RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_users_updated_at
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_categories_updated_at
BEFORE UPDATE ON categories
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_items_updated_at
BEFORE UPDATE ON items
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_chat_rooms_updated_at
BEFORE UPDATE ON chat_rooms
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_trades_updated_at
BEFORE UPDATE ON trades
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_trade_reviews_updated_at
BEFORE UPDATE ON trade_reviews
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();
