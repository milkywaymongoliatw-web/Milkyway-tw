import type { DesignSectionDef, DesignTemplateField } from './types';

/**
 * 「몽골 승마 트레킹 상세페이지」 디자인의 편집 가능 필드 목록.
 * default는 원본 디자인(몽골 승마 트레킹 상세페이지.dc.html)의 문구를 그대로 옮긴 것.
 * 줄바꿈이 있는 textarea 값은 \n 그대로 화면에 줄바꿈으로 표시된다.
 */
export const horseTrekFields: DesignTemplateField[] = [
    // ── 01 오프닝 ──────────────────────────────────────────────
    { key: 'op_line1', label: '상단 문구', type: 'text', section: '01 오프닝', default: '旅行結束,' },
    { key: 'op_line2', label: '메인 문구', type: 'text', section: '01 오프닝', default: '冒險開始' },
    { key: 'op_bg1', label: '배경 사진 1 (순환)', type: 'image', section: '01 오프닝' },
    { key: 'op_bg2', label: '배경 사진 2 (순환)', type: 'image', section: '01 오프닝' },
    { key: 'op_bg3', label: '배경 사진 3 (순환)', type: 'image', section: '01 오프닝' },

    // ── 02 별하늘 히어로 ──────────────────────────────────────
    { key: 'hero_kicker', label: '작은 제목', type: 'text', section: '02 별하늘 히어로', default: '世界三大觀星勝地・蒙古' },
    { key: 'hero_title', label: '큰 제목', type: 'text', section: '02 별하늘 히어로', default: '每晚觀星' },
    { key: 'hero_body', label: '본문', type: 'textarea', section: '02 별하늘 히어로', default: '沒有城市光害的蒙古之夜。\n彷彿伸手就能觸及，傾瀉而下的滿天繁星。\n現在，何不來度過離星星最近的夜晚？' },
    { key: 'hero_bg', label: '배경 사진 (은하수 아래 게르)', type: 'image', section: '02 별하늘 히어로' },
    { key: 'hero_img1', label: '하단 사진 1 (밤 캠프)', type: 'image', section: '02 별하늘 히어로' },
    { key: 'hero_img2', label: '하단 사진 2 (별 관측)', type: 'image', section: '02 별하늘 히어로' },

    // ── 03 소개 배너 ──────────────────────────────────────────
    { key: 'intro_title', label: '제목', type: 'text', section: '03 소개 배너', default: '遇見真正的蒙古。' },
    { key: 'intro_body', label: '본문', type: 'textarea', section: '03 소개 배너', default: '不想要千篇一律的旅行，\n卻又對新的體驗有些不安嗎？\n與Milkyway Mongolia一起，\n安心踏出第一步，走進冒險的世界。' },
    { key: 'intro_bg', label: '배경 사진 (산맥 아래 초원)', type: 'image', section: '03 소개 배너' },

    // ── 04 이용자 특전 ────────────────────────────────────────
    { key: 'perks_title', label: '제목', type: 'text', section: '04 이용자 특전', default: '行程旅客限定禮遇' },
    { key: 'perks_sub', label: '부제', type: 'text', section: '04 이용자 특전', default: '― 適用於4月〜10月出發的行程 ―' },
    { key: 'perk1_img', label: '특전 1 사진', type: 'image', section: '04 이용자 특전' },
    { key: 'perk1_title', label: '특전 1 제목', type: 'text', section: '04 이용자 특전', default: '機場接送服務' },
    { key: 'perk1_sub', label: '특전 1 설명', type: 'text', section: '04 이용자 특전', default: '來回1次免費' },
    { key: 'perk2_img', label: '특전 2 사진', type: 'image', section: '04 이용자 특전' },
    { key: 'perk2_title', label: '특전 2 제목', type: 'text', section: '04 이용자 특전', default: '咖啡摩卡壺' },
    { key: 'perk2_sub', label: '특전 2 설명', type: 'text', section: '04 이용자 특전', default: '限6人以下團體' },
    { key: 'perk3_img', label: '특전 3 사진', type: 'image', section: '04 이용자 특전' },
    { key: 'perk3_title', label: '특전 3 제목', type: 'text', section: '04 이용자 특전', default: '露營椅＆露營桌' },
    { key: 'perk3_sub', label: '특전 3 설명', type: 'text', section: '04 이용자 특전', default: '限6人以下團體' },
    { key: 'perk4_img', label: '특전 4 사진', type: 'image', section: '04 이용자 특전' },
    { key: 'perk4_title', label: '특전 4 제목', type: 'text', section: '04 이용자 특전', default: '蒙古駱駝毛襪' },
    { key: 'perk4_sub', label: '특전 4 설명', type: 'text', section: '04 이용자 특전', default: '限6人以下團體' },
    { key: 'perk5_img', label: '특전 5 사진', type: 'image', section: '04 이용자 특전' },
    { key: 'perk5_title', label: '특전 5 제목', type: 'text', section: '04 이용자 특전', default: '每日提供礦泉水' },
    { key: 'perk5_sub', label: '특전 5 설명', type: 'text', section: '04 이용자 특전', default: '※共1L' },
    { key: 'perk6_img', label: '특전 6 사진', type: 'image', section: '04 이용자 특전' },
    { key: 'perk6_title', label: '특전 6 제목', type: 'text', section: '04 이용자 특전', default: '清晨追銀河' },
    { key: 'perk6_sub', label: '특전 6 설명', type: 'text', section: '04 이용자 특전', default: '限6人以下團體' },
    { key: 'perk_air_img', label: '공항 배너 사진', type: 'image', section: '04 이용자 특전' },
    { key: 'perk_air_title', label: '공항 배너 제목', type: 'text', section: '04 이용자 특전', default: '투어 진행 날에 속하는 공항 이동 무료' },
    { key: 'perk_air_note', label: '공항 배너 설명', type: 'textarea', section: '04 이용자 특전', default: '* 본 투어 일정 외 이용 시 *\n공항 - 시내 편도 8만원/6명' },

    // ── 05 여행 고민 (말풍선) ─────────────────────────────────
    { key: 'worry_kicker', label: '작은 제목', type: 'text', section: '05 여행 고민', default: '規劃蒙古旅行…' },
    { key: 'worry_title', label: '제목', type: 'text', section: '05 여행 고민', default: '您是不是也遇過這些狀況？' },
    { key: 'worry1', label: '말풍선 1', type: 'textarea', section: '05 여행 고민', default: '到底什麼時候才會回覆？回得也太慢了… 😧' },
    { key: 'worry2', label: '말풍선 2', type: 'textarea', section: '05 여행 고민', default: '以為很便宜，結果到了當地還是多出各種額外費用…' },
    { key: 'worry3', label: '말풍선 3', type: 'textarea', section: '05 여행 고민', default: '語言完全不通，又不安又不方便… 😵' },
    { key: 'worry4', label: '말풍선 4', type: 'textarea', section: '05 여행 고민', default: '真的沒有熱水嗎？🥶 我沒辦法洗冷水澡〜😭' },
    { key: 'worry5', label: '말풍선 5', type: 'textarea', section: '05 여행 고민', default: '咦…蒙古包的廁所是茅坑！？😨' },

    // ── 06 숙소 ───────────────────────────────────────────────
    { key: 'ger_kicker', label: '작은 제목', type: 'text', section: '06 숙소', default: 'Milkyway Mongolia，不一樣。' },
    { key: 'ger_sub', label: '부제', type: 'text', section: '06 숙소', default: '經過多次實地考察，由我們親自確認後精選。' },
    { key: 'ger_title1', label: '제목 첫 줄', type: 'text', section: '06 숙소', default: '住旅客營地也不加價，' },
    { key: 'ger_title2', label: '제목 강조 줄', type: 'text', section: '06 숙소', default: '入住豪華蒙古包' },
    { key: 'ger_img1', label: '사진 1 (게르 내부)', type: 'image', section: '06 숙소' },
    { key: 'ger_img2', label: '사진 2 (화장실)', type: 'image', section: '06 숙소' },
    { key: 'ger_img3', label: '사진 3 (샤워실)', type: 'image', section: '06 숙소' },
    { key: 'ger_img4', label: '사진 4 (고급형 게르)', type: 'image', section: '06 숙소' },
    { key: 'ger_check1', label: '체크 항목 1', type: 'text', section: '06 숙소', default: '熱水淋浴 (蒙古包內)' },
    { key: 'ger_check2', label: '체크 항목 2', type: 'text', section: '06 숙소', default: '坐式馬桶 (蒙古包內)' },
    { key: 'ger_check3', label: '체크 항목 3', type: 'text', section: '06 숙소', default: '可用電' },
    { key: 'ger_note', label: '하단 주석', type: 'text', section: '06 숙소', default: '一般蒙古包與豪華蒙古包，在室內設備的齊全程度與舒適度上有所不同。' },

    // ── 07 루트 소개 + 지도 ───────────────────────────────────
    { key: 'route_intro_title', label: '인트로 제목', type: 'text', section: '07 루트/지도', default: '接下來，就來詳細看看行程中造訪的地點。' },
    { key: 'route_intro_p1', label: '인트로 문단 1', type: 'textarea', section: '07 루트/지도', default: '全新改版的行程安排。' },
    { key: 'route_intro_p2', label: '인트로 문단 2', type: 'textarea', section: '07 루트/지도', default: '一次飽覽蒙古代表性絕景的旅程。' },
    { key: 'route_wide_img', label: '와이드 사진', type: 'image', section: '07 루트/지도' },
    { key: 'route_card_title', label: '지도 카드 제목', type: 'text', section: '07 루트/지도', default: '旅遊路線資訊' },
    {
        key: 'map_stops', label: '지도 경유지', type: 'map-stops', section: '07 루트/지도',
        default: '울란바토르|ウランバートル\n체체를렉 초원|ツェツェルレグ草原\n쳉헤르 온천|ツェンヘル温泉\n테를지 국립공원|テレルジ国立公園',
        help: '한 줄에 한 곳: 지역명|표시문구|사진URL|위도,경도 (사진·좌표 생략 가능). 울란바토르·테를지·홉스굴·카라코룸·고비 등 주요 관광지는 이름만 넣으면 지도에 자동 표시되고, 미등록 지역은 마지막에 위도,경도를 넣으면 그 위치에 표시됩니다. 예: 새 캠프|新キャンプ||47.5,105.2',
    },
    { key: 'spots_label', label: '관광 스팟 라벨', type: 'text', section: '07 루트/지도', default: '行程造訪景點' },
    { key: 'spots_hint', label: '스와이프 안내', type: 'text', section: '07 루트/지도', default: '左右滑動查看 →' },

    // ── 08 방문 여행지 카드 ──────────────────────────────────
    {
        key: 'spot_cards', label: '방문 여행지', type: 'spot-cards', section: '08 방문 여행지',
        default: '烏蘭巴托|\n曾赫爾溫泉|\n特勒吉國家公園|',
        help: '한 줄에 한 곳: 표시이름|사진URL. 「관광지 마스터에서 추가」를 누르면 이름과 대표 사진이 자동으로 들어갑니다.',
    },

    // ── 09 고비 히어로 ────────────────────────────────────────
    { key: 'gobi_hero_img', label: '배경 사진', type: 'image', section: '09 고비 히어로' },
    { key: 'gobi_kicker', label: '작은 제목', type: 'text', section: '09 고비 히어로', default: '최대한 빠르게 고비 핵심을 둘러보고 싶다면' },
    { key: 'gobi_title', label: '큰 제목 1줄', type: 'text', section: '09 고비 히어로', default: '고비 4박 5일' },
    { key: 'gobi_title2', label: '큰 제목 2줄', type: 'text', section: '09 고비 히어로', default: '시그니처 코스' },
    { key: 'gobi_body', label: '본문', type: 'textarea', section: '09 고비 히어로', default: '바가가즈링출로 + 욜링암\n고비 + 바양작 + 차강소브라가' },

    // ── 10 하이라이트 ─────────────────────────────────────────
    { key: 'hl_title', label: '제목', type: 'text', section: '10 하이라이트', default: '行程亮點' },
    { key: 'hl_hint', label: '스와이프 안내', type: 'text', section: '10 하이라이트', default: '左右滑動查看 →' },
    { key: 'pt1_img', label: '포인트 1 사진', type: 'image', section: '10 하이라이트' },
    { key: 'pt1_caption', label: '포인트 1 캡션', type: 'text', section: '10 하이라이트', default: '拜訪牧民蒙古包' },
    { key: 'pt2_img', label: '포인트 2 사진', type: 'image', section: '10 하이라이트' },
    { key: 'pt2_caption', label: '포인트 2 캡션', type: 'text', section: '10 하이라이트', default: '騎馬體驗' },
    { key: 'pt3_img', label: '포인트 3 사진', type: 'image', section: '10 하이라이트' },
    { key: 'pt3_caption', label: '포인트 3 캡션', type: 'text', section: '10 하이라이트', default: '騎駱駝體驗' },
    { key: 'pt4_img', label: '포인트 4 사진', type: 'image', section: '10 하이라이트' },
    { key: 'pt4_caption', label: '포인트 4 캡션', type: 'text', section: '10 하이라이트', default: '蒙古傳統服飾體驗' },
    { key: 'pt5_img', label: '포인트 5 사진', type: 'image', section: '10 하이라이트' },
    { key: 'pt5_caption', label: '포인트 5 캡션', type: 'text', section: '10 하이라이트', default: '讓金鵰停在手臂上拍照留念' },
    { key: 'and_word', label: '연결 문구', type: 'text', section: '10 하이라이트', default: '還有,' },

    // ── 11 은하수 ─────────────────────────────────────────────
    { key: 'mw_img', label: '은하수 사진', type: 'image', section: '11 은하수' },
    { key: 'mw_caption', label: '캡션', type: 'text', section: '11 은하수', default: '還有閃耀夜空的銀河' },

    // ── 12 공항 도착 ──────────────────────────────────────────
    { key: 'arr_from', label: '출발지', type: 'text', section: '12 공항 도착', default: '日本的機場' },
    { key: 'arr_to', label: '도착지', type: 'text', section: '12 공항 도착', default: '成吉思汗國際機場' },
    { key: 'arr_img', label: '공항 사진', type: 'image', section: '12 공항 도착' },
    { key: 'arr_lead', label: '리드 문구', type: 'textarea', section: '12 공항 도착', default: '從日本飛行約5小時，\n抵達成吉思汗國際機場。' },
    { key: 'arr_body', label: '픽업 안내 본문', type: 'textarea', section: '12 공항 도착', default: '我們可至成吉思汗國際機場接機。若您入住自行預訂的烏蘭巴托市區飯店，導遊也可前往飯店迎接，會合後直接展開行程。  預約或諮詢時，請告知航班抵達時間，或飯店名稱與地址。我們會配合您的行程，通知接送地點與時間。' },
    { key: 'arr_band1', label: '민트 배너 1줄', type: 'text', section: '12 공항 도착', default: '每團提供來回1次免費機場接送♪' },
    { key: 'arr_band2', label: '민트 배너 2줄', type: 'text', section: '12 공항 도착', default: '請團員統一抵達時間，一起使用免費接送！' },
    { key: 'welcome_img', label: '웰컴카드 사진', type: 'image', section: '12 공항 도착' },
    { key: 'welcome_side', label: '사진 옆 문구', type: 'textarea', section: '12 공항 도착', default: 'Welcome\nTo\nMongolia' },
    { key: 'welcome_caption', label: '하단 캡션', type: 'text', section: '12 공항 도착', default: '負責的導遊會手持寫有團名的接機牌等候您♪' },

    // ── 06 숙소 — 일반 게르 페이지 (모바일 v3의 2페이지 슬라이더 중 2번째) ──
    { key: 'ger_hint1', label: '슬라이드 안내 (고급)', type: 'text', section: '06 숙소', default: '請左右滑動' },
    { key: 'ger_std_badge', label: '일반 게르 뱃지', type: 'text', section: '06 숙소', default: '一般蒙古包' },
    { key: 'ger_std_img1', label: '일반 게르 사진 1 (외관)', type: 'image', section: '06 숙소' },
    { key: 'ger_std_img2', label: '일반 게르 사진 2 (내부)', type: 'image', section: '06 숙소' },
    { key: 'ger_std_img3', label: '일반 게르 사진 3 (침구)', type: 'image', section: '06 숙소' },
    { key: 'ger_std_img4', label: '일반 게르 사진 4 (주변)', type: 'image', section: '06 숙소' },
    { key: 'ger_hint2', label: '슬라이드 안내 (일반)', type: 'text', section: '06 숙소', default: '請左右滑動 →' },
    { key: 'ger_std_check1', label: '일반 게르 항목 1', type: 'text', section: '06 숙소', default: '熱水淋浴 (共用・戶外)' },
    { key: 'ger_std_check2', label: '일반 게르 항목 2', type: 'text', section: '06 숙소', default: '坐式馬桶 (共用・戶外)' },
    { key: 'ger_std_check3', label: '일반 게르 항목 3', type: 'text', section: '06 숙소', default: '可用電' },

    // ── 14 전용차량 ───────────────────────────────────────────
    { key: 'veh_kicker', label: '작은 제목', type: 'text', section: '14 전용차량', default: '馳騁蒙古越野路段，最強悍的車輛！' },
    { key: 'veh_title', label: '큰 제목', type: 'text', section: '14 전용차량', default: '專車' },
    { key: 'veh_sub', label: '차종 나열', type: 'text', section: '14 전용차량', default: 'Furgon / Starex / Alphard' },
    { key: 'veh_body', label: '본문', type: 'textarea', section: '14 전용차량', default: '為行駛蒙古遼闊的草原、沙漠與險峻山區而使用的專車。\n我們會依行程與路況安排最合適的車輛。（最多6人）' },
    { key: 'veh1_img', label: '차량 1 사진', type: 'image', section: '14 전용차량' },
    { key: 'veh1_name', label: '차량 1 이름', type: 'text', section: '14 전용차량', default: 'Alphard' },
    { key: 'veh2_img', label: '차량 2 사진', type: 'image', section: '14 전용차량' },
    { key: 'veh2_name', label: '차량 2 이름', type: 'text', section: '14 전용차량', default: 'Velpire' },
    { key: 'veh3_img', label: '차량 3 사진', type: 'image', section: '14 전용차량' },
    { key: 'veh3_name', label: '차량 3 이름', type: 'text', section: '14 전용차량', default: 'Starex' },
    { key: 'veh4_img', label: '차량 4 사진', type: 'image', section: '14 전용차량' },
    { key: 'veh4_name', label: '차량 4 이름', type: 'text', section: '14 전용차량', default: 'Landcriuser' },
    { key: 'veh5_img', label: '차량 5 사진', type: 'image', section: '14 전용차량' },
    { key: 'veh5_name', label: '차량 5 이름', type: 'text', section: '14 전용차량', default: 'Haice' },
    { key: 'veh_hint', label: '스와이프 안내', type: 'text', section: '14 전용차량', default: '請左右滑動 →' },
    { key: 'veh_note', label: '하단 주석', type: 'textarea', section: '14 전용차량', default: '※車輛為隨機安排。如有指定車種，我們會盡力配合，但可能因當地調度狀況而無法如願。' },

    // ── 15 식사 안내 ──────────────────────────────────────────
    { key: 'meal_img1', label: '식사 사진 1 (조식)', type: 'image', section: '15 식사 안내' },
    { key: 'meal_img2', label: '식사 사진 2 (현지식)', type: 'image', section: '15 식사 안내' },
    { key: 'meal_img3', label: '식사 사진 3 (캠프식)', type: 'image', section: '15 식사 안내' },
    { key: 'meal_img4', label: '식사 사진 4 (석식)', type: 'image', section: '15 식사 안내' },
    { key: 'meal_img5', label: '식사 사진 5 (게르 식당)', type: 'image', section: '15 식사 안내' },
    { key: 'meal_img6', label: '식사 사진 6 (휴게소)', type: 'image', section: '15 식사 안내' },
    { key: 'meal_kicker', label: '작은 제목', type: 'text', section: '15 식사 안내', default: '旅行的樂趣，當然少不了美食！' },
    { key: 'meal_title1', label: '제목 앞부분', type: 'text', section: '15 식사 안내', default: '蒙古旅行 ' },
    { key: 'meal_title2', label: '제목 강조부분', type: 'text', section: '15 식사 안내', default: '餐食資訊' },
    { key: 'meal_points', label: '요약 3줄', type: 'textarea', section: '15 식사 안내', default: '從早餐就吃得滿足\n蒙古料理也容易入口\n1日3餐全部提供' },
    { key: 'meal_local_title', label: '현지식 제목', type: 'text', section: '15 식사 안내', default: '當地餐' },
    { key: 'meal_local_body', label: '현지식 본문', type: 'textarea', section: '15 식사 안내', default: '移動途中在公路旁的在地餐廳或餐車等享用的蒙古傳統料理。 以羊肉、牛肉料理為主，調味較為簡單，香料也用得不多。' },
    { key: 'meal_camp_title', label: '캠프식 제목', type: 'text', section: '15 식사 안내', default: '營地餐' },
    { key: 'meal_camp_body', label: '캠프식 본문', type: 'textarea', section: '15 식사 안내', default: '由住宿的蒙古包營地專用餐廳供應的餐食。 配合外國旅客口味烹調，較容易入口，即使吃不慣蒙古料理也能輕鬆享用' },
    { key: 'meal_hint', label: '스와이프 안내', type: 'text', section: '15 식사 안내', default: '請左右滑動 →' },
    { key: 'sp1_img', label: '특별식 1 사진', type: 'image', section: '15 식사 안내' },
    { key: 'sp1_tags', label: '특별식 1 태그 (줄바꿈 구분)', type: 'textarea', section: '15 식사 안내', default: '#特勒吉特色料理\n#蒙古傳統料理' },
    { key: 'sp1_title', label: '특별식 1 제목', type: 'text', section: '15 식사 안내', default: '特勒吉特色料理：提供石頭燜羊肉（Khorkhog）1次' },
    { key: 'sp1_body', label: '특별식 1 본문', type: 'textarea', section: '15 식사 안내', default: '石頭燜羊肉（Khorkhog）是蒙古牧民款待貴客，或在家中特別的日子享用的傳統料理。 將羊肉、馬鈴薯等與燒熱的石頭一起放入，慢慢燜烤而成，是蒙古獨有的肉類料理。' },
    { key: 'sp1_note', label: '특별식 1 주석', type: 'text', section: '15 식사 안내', default: '※僅於特勒吉行程提供。' },
    { key: 'sp2_img', label: '특별식 2 사진', type: 'image', section: '15 식사 안내' },
    { key: 'sp2_tags', label: '특별식 2 태그 (줄바꿈 구분)', type: 'textarea', section: '15 식사 안내', default: '#蒙古涮涮鍋\n#人氣料理' },
    { key: 'sp2_title', label: '특별식 2 제목', type: 'text', section: '15 식사 안내', default: '涮涮鍋：提供羊肉＆蔬菜涮涮鍋（晚餐）1次' },
    { key: 'sp2_body', label: '특별식 2 본문', type: 'textarea', section: '15 식사 안내', default: '在烏蘭巴托市區觀光時可享用、在蒙古也很受歡迎的涮涮鍋。 將新鮮羊肉與蔬菜在湯中輕涮，清爽入口。' },
    { key: 'sp2_note', label: '특별식 2 주석', type: 'text', section: '15 식사 안내', default: '※提供時間可能因行程而變更。' },

    // ── 11 은하수 (모바일 v3 추가 항목) ───────────────────────
    { key: 'mw_body', label: '본문 (모바일)', type: 'textarea', section: '11 은하수', default: '正因為蒙古的夜晚沒有城市光害\n一抬頭就是銀河。' },
    { key: 'milky_img1', label: '은하수 사진 1', type: 'image', section: '11 은하수' },
    { key: 'milky_img2', label: '은하수 사진 2', type: 'image', section: '11 은하수' },
    { key: 'milky_img3', label: '은하수 사진 3', type: 'image', section: '11 은하수' },
    { key: 'milky_img4', label: '은하수 사진 4', type: 'image', section: '11 은하수' },

    // ── 12 공항 도착 (모바일 v3 웰컴 블록) ────────────────────
    { key: 'welcome_w1', label: '웰컴 단어 1', type: 'text', section: '12 공항 도착', default: 'Welcome' },
    { key: 'welcome_w2', label: '웰컴 단어 2', type: 'text', section: '12 공항 도착', default: 'To' },
    { key: 'welcome_w3', label: '웰컴 단어 3', type: 'text', section: '12 공항 도착', default: 'Mongolia' },
    { key: 'mn_icon1', label: '아이콘 1', type: 'image', section: '12 공항 도착' },
    { key: 'mn_icon2', label: '아이콘 2', type: 'image', section: '12 공항 도착' },
    { key: 'mn_icon3', label: '아이콘 3', type: 'image', section: '12 공항 도착' },
    { key: 'mn_icon4', label: '아이콘 4', type: 'image', section: '12 공항 도착' },
    { key: 'mn_icon5', label: '아이콘 5', type: 'image', section: '12 공항 도착' },
    { key: 'mn_icon6', label: '아이콘 6', type: 'image', section: '12 공항 도착' },

    // ── 16 여행의 순간들 ──────────────────────────────────────
    { key: 'moment_text1', label: '문구 1 (왼쪽)', type: 'textarea', section: '16 여행의 순간들', default: '在療癒身心的\n蒙古，\n留下美好的\n旅行回憶吧。' },
    { key: 'moment_text2', label: '문구 2 (오른쪽)', type: 'textarea', section: '16 여행의 순간들', default: '一起體驗\n蒙古的\n特別時刻' },
    { key: 'moment_img1', label: '사진 1 (절벽 위)', type: 'image', section: '16 여행의 순간들' },
    { key: 'moment_img2', label: '사진 2 (캠프파이어)', type: 'image', section: '16 여행의 순간들' },
    { key: 'moment_img3', label: '사진 3 (샌드보딩)', type: 'image', section: '16 여행의 순간들' },
    { key: 'moment_img4', label: '사진 4 (허르헉 조리)', type: 'image', section: '16 여행의 순간들' },
    { key: 'moment_img5', label: '사진 5 (낙타 트레킹)', type: 'image', section: '16 여행의 순간들' },
    { key: 'moment_img6', label: '사진 6 (양털 기념품)', type: 'image', section: '16 여행의 순간들' },
    { key: 'moment_img7', label: '사진 7 (단체 점프)', type: 'image', section: '16 여행의 순간들' },
    { key: 'moment_img8', label: '사진 8 (별 관측)', type: 'image', section: '16 여행의 순간들' },

    // ── 17 포함/불포함 ────────────────────────────────────────
    { key: 'notice_bg', label: '배경 사진', type: 'image', section: '17 포함/불포함' },
    { key: 'notice_title', label: '큰 제목', type: 'text', section: '17 포함/불포함', default: 'NOTICE IT' },
    { key: 'notice_sub', label: '부제', type: 'text', section: '17 포함/불포함', default: '費用包含・費用不含' },
    { key: 'inc_title', label: '포함 제목', type: 'text', section: '17 포함/불포함', default: '費用包含' },
    { key: 'inc_items', label: '포함 항목 (줄바꿈 구분)', type: 'textarea', section: '17 포함/불포함', default: '- 全程住宿費\n- 全程餐費 (含石頭燜羊肉（Khorkhog）特色料理 1次)\n- 行程表所列景點門票\n- 行程表所列騎駱駝、騎馬體驗\n- 機場接送（接機・送機）\n- 每天附礦泉水1瓶\n- 專車・油費・司機費用\n- 專屬當地導遊' },
    { key: 'exc_title', label: '불포함 제목', type: 'text', section: '17 포함/불포함', default: '費用不含' },
    { key: 'exc_items', label: '불포함 항목 (줄바꿈 구분)', type: 'textarea', section: '17 포함/불포함', default: '- 國際線來回機票\n- 各項小費（駱駝、騎馬體驗等）\n- 個人花費\n- 海外旅遊保險' },

    // ── 18 투어 가격 ──────────────────────────────────────────
    { key: 'price_kicker', label: '작은 제목', type: 'text', section: '18 투어 가격', default: '人數越多越划算！' },
    { key: 'price_title', label: '큰 제목', type: 'text', section: '18 투어 가격', default: '行程費用' },
    { key: 'price_head', label: '표 헤더 (| 구분)', type: 'text', section: '18 투어 가격', default: '參加人數|訂金（日圓）|尾款（日圓）|每人 合計金額' },
    { key: 'price_rows', label: '표 내용 (한 줄에 한 행, | 구분)', type: 'textarea', section: '18 투어 가격', default: '2人|20,000¥|200,000¥|200,000¥\n3人|20,000¥|200,000¥|200,000¥\n4人|20,000¥|200,000¥|200,000¥\n5人|20,000¥|200,000¥|200,000¥\n6人|20,000¥|200,000¥|200,000¥' },
    { key: 'price_tag1', label: '결제 태그 1', type: 'text', section: '18 투어 가격', default: '訂金' },
    { key: 'price_tag1_desc', label: '결제 설명 1', type: 'text', section: '18 투어 가격', default: 'PayPal付款' },
    { key: 'price_tag2', label: '결제 태그 2', type: 'text', section: '18 투어 가격', default: '尾款' },
    { key: 'price_tag2_desc', label: '결제 설명 2', type: 'text', section: '18 투어 가격', default: '於當地以日圓現金支付（請交給負責的導遊）' },
    { key: 'price_img', label: '하단 사진', type: 'image', section: '18 투어 가격' },

    // ── 19 예약 전 확인사항 ───────────────────────────────────
    { key: 'terms_title', label: '섹션 제목', type: 'text', section: '19 예약 전 확인사항', default: '預約前請務必確認！' },
    { key: 'cancel_title', label: '취소 규정 제목', type: 'text', section: '19 예약 전 확인사항', default: '行程訂金取消規定' },
    { key: 'cancel_body', label: '취소 규정 본문 (줄바꿈 구분)', type: 'textarea', section: '19 예약 전 확인사항', default: '預約後如取消，訂金恕不退還。\n訂金將作為飯店、蒙古包及住宿設施的預付款，因此無論何時取消皆無法退款，敬請見諒。' },
    { key: 'cancel_box', label: '취소 규정 강조 박스 (줄바꿈 구분)', type: 'textarea', section: '19 예약 전 확인사항', default: '★ 無論何時取消，訂金恕不退還' },
    { key: 'tour_title', label: '투어 안내 제목', type: 'text', section: '19 예약 전 확인사항', default: '關於行程' },
    { key: 'tour_body', label: '투어 안내 본문 (줄바꿈 구분)', type: 'textarea', section: '19 예약 전 확인사항', default: '・官網刊登的所有行程皆不含海外旅遊保險。強烈建議您務必投保海外旅遊保險。\n・在蒙古，移動與行程時間可能因天候（下雨等）、路況（道路損壞等）及旅客的觀光步調而大幅變動。因此，所列行程時間僅供參考。\n・若因未遵從導遊說明或安全指示而發生事故，旅行社可能難以處理或賠償。\n・每天抵達營地後及晚餐後為自由活動時間。自由活動期間發生的事故可能難以處理，請務必留意安全。\n・晚餐後為導遊下班後的個人時間。此外，在營地內請遵守禮儀，避免過量飲酒或喧嘩，以免影響其他旅客。\n・免費提供的物品，在7〜8月旺季期間可能有部分無法提供。此情況不列入賠償或退款範圍，敬請見諒。\n・萬一發生突發車輛故障，旅行社會儘速安排替代車輛。但由於蒙古的移動距離非常長，替代車輛抵達可能需要一些時間。\n・體驗騎馬、騎駱駝時，請避免驚嚇動物的行為。體驗過程中請務必握緊把手或韁繩，並遵從當地工作人員的指示。\n・參加體驗活動時，請充分了解可能發生的事故與注意事項，並於簽署同意書後參加。\n・請於投保海外旅遊保險後再參加行程。也建議加保能涵蓋騎馬、騎駱駝等體驗期間事故的附加條款。\n・手機與貴重物品（現金等）請務必自行保管，離開座位時請勿遺留在住宿設施或餐廳等處。如有遺失，本公司恕不負責。' },
    { key: 'tour_banner', label: '투어 안내 배너', type: 'text', section: '19 예약 전 확인사항', default: '請務必各自投保海外旅遊保險。' },
    { key: 'gerstay_title', label: '게르 숙박 제목', type: 'text', section: '19 예약 전 확인사항', default: '關於旅客用蒙古包住宿' },
    { key: 'gerstay_lead', label: '게르 숙박 강조 문구', type: 'text', section: '19 예약 전 확인사항', default: 'Milkyway Mongolia原則上提供豪華蒙古包，不另加價。' },
    { key: 'gerstay_body', label: '게르 숙박 본문', type: 'textarea', section: '19 예약 전 확인사항', default: '不過，受蒙古當地條件影響，各地住宿設施的設備有所差異，部分地區沒有豪華蒙古包。此時將安排入住一般型蒙古包。' },
    { key: 'gt_head', label: '게르 표 헤더 (| 구분)', type: 'text', section: '19 예약 전 확인사항', default: '蒙古包類型|參考照片|蒙古包設備' },
    { key: 'gt1_name', label: '게르 유형 1 이름', type: 'textarea', section: '19 예약 전 확인사항', default: '旅客用蒙古包\n(一般型)' },
    { key: 'gt1_img', label: '게르 유형 1 사진', type: 'image', section: '19 예약 전 확인사항' },
    { key: 'gt1_spec', label: '게르 유형 1 설비', type: 'textarea', section: '19 예약 전 확인사항', default: '用電：可使用\n淋浴：熱水／戶外共用\n洗手間：坐式／戶外共用\n暖氣：柴火爐取暖' },
    { key: 'gt2_name', label: '게르 유형 2 이름', type: 'textarea', section: '19 예약 전 확인사항', default: '旅客用蒙古包\n(豪華型)' },
    { key: 'gt2_img', label: '게르 유형 2 사진', type: 'image', section: '19 예약 전 확인사항' },
    { key: 'gt2_spec', label: '게르 유형 2 설비', type: 'textarea', section: '19 예약 전 확인사항', default: '用電：可使用\n淋浴：熱水／戶外共用\n洗手間：坐式／戶外共用\n暖氣：完備' },
    { key: 'gt3_name', label: '게르 유형 3 이름', type: 'textarea', section: '19 예약 전 확인사항', default: '現代蒙古包' },
    { key: 'gt3_img', label: '게르 유형 3 사진', type: 'image', section: '19 예약 전 확인사항' },
    { key: 'gt3_spec', label: '게르 유형 3 설비', type: 'textarea', section: '19 예약 전 확인사항', default: '用電：可使用\n淋浴：蒙古包內設有\n洗手間：蒙古包內設有\n暖氣：完備' },
    { key: 'gt4_name', label: '게르 유형 4 이름', type: 'textarea', section: '19 예약 전 확인사항', default: '現代民宿' },
    { key: 'gt4_img', label: '게르 유형 4 사진', type: 'image', section: '19 예약 전 확인사항' },
    { key: 'gt4_spec', label: '게르 유형 4 설비', type: 'textarea', section: '19 예약 전 확인사항', default: '用電：可使用\n淋浴：室內設有\n洗手間：室內設有\n暖氣：完備' },
    { key: 'animal_title', label: '동물 체험 제목', type: 'text', section: '19 예약 전 확인사항', default: '關於動物體驗' },
    { key: 'animal_body', label: '동물 체험 본문 (줄바꿈 구분)', type: 'textarea', section: '19 예약 전 확인사항', default: '・騎駱駝、騎馬體驗時，請特別小心墜落事故。為了安全，請務必遵從導遊指示，避免突然的動作或危險行為。\n・騎乘動物或開始體驗前，請務必確認裝備狀態。尤其拍照時，請特別留意避免突然的動作，以免驚嚇動物。' },

    // ── 20 FAQ ───────────────────────────────────────────────
    { key: 'faq_title', label: '큰 제목', type: 'text', section: '20 FAQ', default: 'FAQ' },
    { key: 'faq_sub', label: '부제', type: 'text', section: '20 FAQ', default: '常見問題' },
    { key: 'faq1_q', label: '질문 1', type: 'text', section: '20 FAQ', default: '可以配合班機抵達時間調整行程嗎？' },
    { key: 'faq1_a', label: '답변 1', type: 'textarea', section: '20 FAQ', default: '可以。\n我們可配合航班時間調整部分行程。\n若您已購買機票， 請務必提供電子機票！' },
    { key: 'faq2_q', label: '질문 2', type: 'text', section: '20 FAQ', default: '行程費用包含機票嗎？' },
    { key: 'faq2_a', label: '답변 2', type: 'textarea', section: '20 FAQ', default: '行程費用原則上不含機票。 建議您自行預訂並開立機票。  本行程為當地全包套裝行程，會配合您的航班時間調整蒙古當地行程。' },
    { key: 'faq3_q', label: '질문 3', type: 'text', section: '20 FAQ', default: '團費如何支付？' },
    { key: 'faq3_a', label: '답변 3', type: 'textarea', section: '20 FAQ', default: '預約時請以PayPal支付訂金。  尾款請於抵達蒙古、到達住宿地點後，以日圓現金支付給負責的導遊。  付款後，請在現金收據上簽名，並務必領取存根。' },
    { key: 'faq4_q', label: '질문 4', type: 'text', section: '20 FAQ', default: '導遊溝通沒問題嗎？' },
    { key: 'faq4_a', label: '답변 4', type: 'textarea', section: '20 FAQ', default: '我們會安排能順利溝通的蒙古當地導遊。  負責導遊的性別為隨機安排。' },
    { key: 'faq5_q', label: '질문 5', type: 'text', section: '20 FAQ', default: '行程是完全專屬包團嗎？' },
    { key: 'faq5_a', label: '답변 5', type: 'textarea', section: '20 FAQ', default: '是的，本公司官網刊登的所有行程，都是不與其他旅客併團的100％專屬包團行程。  不僅行程期間，住宿也不會與其他團體同房，只有您的團隊使用。' },
];

/**
 * 관리자에서 복제·삭제하는 단위인 섹션 목록 (템플릿의 실제 렌더 순서와 같아야 한다).
 * fieldSections는 그 섹션이 포함하는 매니페스트 section 이름 — 복제 시 이 필드들이 함께 복사된다.
 * repeatable: false는 한 상품에 하나만 있는 게 자연스러운 섹션(오프닝/히어로 등).
 */
export const horseTrekSectionDefs: DesignSectionDef[] = [
    { id: '01 오프닝', fieldSections: ['01 오프닝'] },
    { id: '02 별하늘 히어로', fieldSections: ['02 별하늘 히어로'] },
    { id: '03 소개 배너', fieldSections: ['03 소개 배너'] },
    { id: '04 이용자 특전', fieldSections: ['04 이용자 특전'] },
    { id: '05 여행 고민', fieldSections: ['05 여행 고민'] },
    { id: '06 숙소', fieldSections: ['06 숙소'], repeatable: true },
    { id: '14 전용차량', fieldSections: ['14 전용차량'], repeatable: true },
    { id: '15 식사 안내', fieldSections: ['15 식사 안내'], repeatable: true },
    { id: '07 루트/지도', fieldSections: ['07 루트/지도', '08 방문 여행지'] },
    { id: '09 고비 히어로', fieldSections: ['09 고비 히어로'], repeatable: true },
    { id: '10 하이라이트', fieldSections: ['10 하이라이트'], repeatable: true },
    { id: '11 은하수', fieldSections: ['11 은하수'], repeatable: true },
    { id: '12 공항 도착', fieldSections: ['12 공항 도착'] },    { id: '16 여행의 순간들', fieldSections: ['16 여행의 순간들'], repeatable: true },
    { id: '17 포함/불포함', fieldSections: ['17 포함/불포함'] },
    { id: '18 투어 가격', fieldSections: ['18 투어 가격'] },
    { id: '19 예약 전 확인사항', fieldSections: ['19 예약 전 확인사항'] },
    { id: '20 FAQ', fieldSections: ['20 FAQ'] },
];
