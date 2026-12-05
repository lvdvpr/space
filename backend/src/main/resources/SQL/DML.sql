-- 1. 홈에 표시할 상위 카테고리
INSERT INTO categories (category_id, category_name, sort_order)
VALUES
    (100, '중고거래', 1),
    (200, '공동구매', 2),
    (300, '마음나눔', 3),
    (400, '동네모임', 4),
    (500, '봉사활동', 5),
    (600, '놀이터', 6),
    (700, '동네자랑', 7),
    (800, '일기장', 8);

-- 2. 중고거래 화면에 표시할 하위 카테고리
INSERT INTO categories (category_id, parent_id, category_name, sort_order)
VALUES
    (1, 100, '디지털기기', 1),
    (2, 100, '가전', 2),
    (3, 100, '가구/인테리어', 3),
    (4, 100, '출산/유아동', 4),
    (5, 100, '여성패션', 5),
    (6, 100, '남성패션', 6),
    (7, 100, '뷰티', 7),
    (8, 100, '도서', 8),
    (9, 100, '스포츠/레저', 9),
    (10, 100, '취미/게임', 10),
    (11, 100, '반려동물', 11),
    (12, 100, '공구/산업용품', 12);

-- 중고거래 판매 아이템
INSERT INTO items (seller_key, category_id, region_id, title, description, price, status)
VALUES
    (3, 1, 1144012300, '깨끗하게 사용한 노트북 판매합니다', '실내에서 사용한 노트북입니다.', 450000, 'SELLING'),
    (3, 3, 1144012300, '원목 사이드 의자', '등받이가 있는 원목 의자 한 개입니다.', 35000, 'SELLING'),
    (3, 2, 1144012300, '무선 청소기 구성품 포함', '무선 청소기와 흡입구, 충전기를 함께 판매해요.', 80000, 'SELLING'),
    (3, 9, 1144012300, '캠핑 테이블과 의자 세트', '미개봉 캠핑 테이블과 접이식 의자 세트입니다.', 120000, 'SELLING'),
    (3, 10, 1144012300, '게임기 본체와 타이틀 일괄', '본체와 컨트롤러, 게임 타이틀을 함께 판매합니다.', 280000, 'RESERVED'),
    (3, 8, 1144012300, '읽기 좋은 소설책 모음', '소설책을 한 분께 무료로 드려요.', 0, 'SELLING'),
    (3, 2, 1144012300, '공기청정기 필터 새 제품', '비닐 포장을 뜯지 않은 원통형 교체 필터입니다.', 25000, 'SELLING'),
    (3, 11, 1144012300, '반려동물 이동 가방', '메시 통풍창과 어깨끈이 있는 이동 가방입니다.', 40000, 'SELLING');

-- 중고거래 판매 아이템 이미지
INSERT INTO item_images (item_id, image_url, sort_order)
VALUES
    (1, '/images/trade/trade-posts/laptop.jpg', 0),
    (2, '/images/trade/trade-posts/side-chair.jpg', 0),
    (3, '/images/trade/trade-posts/vacuum.jpg', 0),
    (4, '/images/trade/trade-posts/camping-set.jpg', 0),
    (5, '/images/trade/trade-posts/console.jpg', 0),
    (6, '/images/trade/trade-posts/novels.jpg', 0),
    (7, '/images/trade/trade-posts/air-filter.jpg', 0),
    (8, '/images/trade/trade-posts/pet-carrier.jpg', 0);

-- 중고거래 좋아요 
INSERT INTO item_favorites (user_key, item_id)
VALUES
    (2, 2),
    (2, 8);

-- 중고거래 
INSERT INTO trades (item_id, buyer_key, trade_price, status, reserved_at)
VALUES (5, 2, 280000, 'RESERVED', CURRENT_TIMESTAMP);


