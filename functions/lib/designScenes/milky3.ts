// 자동 생성 파일 — node scripts/import-design.mjs milky3 <아티팩트 폴더> 로 다시 만들 것(손으로 고치지 말 것)
import type { DesignSceneSet } from './types';

/** 은하수 대자연 만끽 3박4일 — 일차 장면의 글(상품 첫 HTML 의 검색엔진용 숨은 칸). 일정 탭에서 장면을 고른 일차에 쓴다 */
export const MILKY3: DesignSceneSet = {
    "templateId": "milky-summer-4d",
    "defaultScenes": [
        "milky3-ub-arrival",
        "milky3-elsen",
        "milky3-terelj",
        "milky3-departure"
    ],
    "scenes": [
        {
            "id": "milky3-ub-arrival",
            "region": "烏蘭巴托",
            "subtitle": "蒙古首都 烏蘭巴托",
            "desc": "在成吉思汗國際機場與手持「MILKYWAY」接機牌的導遊會合。\n隨後前往飯店，在四星級飯店悠閒度過第一晚。",
            "defaults": {
                "move": "車程 約1小時",
                "breakfast": "-",
                "lunch": "-",
                "dinner": "三明治·漢堡",
                "stay": "四星級飯店",
                "stay_title": "Grand Hill Mongolia",
                "stay_desc": "請在烏蘭巴托市區的四星級飯店好好休息。",
                "room": "",
                "stay_note": "可淋浴·充電",
                "lines": "抵達成吉思汗國際機場・與導遊會合\n市區觀光（下午4～5點抵達時）\n前往飯店\n晚餐（三明治·漢堡）\n入住四星級飯店\n在飯店休息"
            }
        },
        {
            "id": "milky3-elsen",
            "region": "艾森塔薩爾海",
            "subtitle": "前往草原與沙漠交會的迷你戈壁",
            "desc": "沿途欣賞窗外遼闊的大草原，前往艾森塔薩爾海。\n在迷你戈壁騎駱駝、滑沙，並欣賞夕陽與滿天星斗。",
            "defaults": {
                "move": "車程 約5小時",
                "breakfast": "飯店餐",
                "lunch": "當地餐",
                "dinner": "營地餐",
                "stay": "現代蒙古包",
                "stay_title": "艾森塔薩爾海 現代蒙古包",
                "stay_desc": "蒙古包內設有附洗手間與淋浴的專用衛浴，是舒適的新型蒙古包。4人1室。\n只有您的團隊入住，4人1室",
                "room": "",
                "stay_note": "可淋浴·充電",
                "lines": "早餐後與導遊集合\n前往艾森塔薩爾海（約5小時）\n沿途欣賞車窗外的大草原風光\n午餐（當地餐）\n騎駱駝・滑沙・沙漠漫步\n欣賞夕陽染紅的大草原\n晚餐・在營地觀星"
            }
        },
        {
            "id": "milky3-terelj",
            "region": "特勒吉國家公園",
            "subtitle": "從烏龜岩到騎馬，特勒吉的一天",
            "desc": "前往特勒吉國家公園，走訪敖包、阿里亞巴爾寺與烏龜岩。\n體驗騎馬與牧民生活後，以石頭燜羊肉（Khorkhog）晚餐、星空與營火度過最後一晚。",
            "defaults": {
                "move": "移動 約5～6小時",
                "breakfast": "營地餐",
                "lunch": "當地餐",
                "dinner": "石頭燜羊肉（Khorkhog）",
                "stay": "現代蒙古包",
                "stay_title": "特勒吉 現代蒙古包",
                "stay_desc": "蒙古包內設有附洗手間與淋浴的專用衛浴，是舒適的新型蒙古包。4人1室。\n只有您的團隊入住，4人1室",
                "room": "",
                "stay_note": "可淋浴·充電",
                "lines": "早餐後與導遊集合\n前往特勒吉國家公園\n午餐（當地餐）\n參觀成吉思汗騎馬雕像內部\n敖包・阿里亞巴爾寺・烏龜岩\n騎馬體驗・牧民生活體驗\n晚餐（石頭燜羊肉（Khorkhog））・觀星\n營火・入住蒙古包"
            }
        },
        {
            "id": "milky3-departure",
            "region": "機場",
            "subtitle": "期待有一天，在蒙古大地再相會。",
            "desc": "在蒙古包營地用完早餐後，前往國際機場（約1小時）。\n為這趟短暫卻難忘的蒙古之旅畫下句點。",
            "defaults": {
                "move": "車程 約1小時",
                "breakfast": "營地餐",
                "lunch": "",
                "dinner": "",
                "stay": "",
                "stay_title": "",
                "stay_desc": "",
                "room": "",
                "stay_note": "",
                "lines": "早餐（營地餐）\n前往機場\n辦理登機・出境審查"
            }
        }
    ]
};
