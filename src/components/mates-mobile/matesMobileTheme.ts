import { SEED } from '../../design-system';
import type { MateStatus } from '../mates-desktop/matesData';

/**
 * Constants for the 同行者募集 screens (PC and mobile). Colours are design-system (Seed · mint) tokens;
 * data comes from mates-desktop/matesData.
 */

export const LIST_PATH = '/travel-mates';
export const WRITE_PATH = '/travel-mates/write';

/** Dark mint panel ('THIS TRIP', list stats) and the photo fallback. */
export const PANEL_BG = SEED.color.mint800;
const AMBER_50 = 'var(--seed-scale-color-yellow-50)';
const AMBER_INK = 'var(--seed-scale-color-yellow-800)';

/** Status pill on a card photo: [background, text]. */
export const CARD_STATUS_PILL: Record<MateStatus, [string, string]> = {
    open: [SEED.color.primary, SEED.color.onPrimary],
    few: [SEED.color.warning, SEED.color.gray900],
    done: ['rgba(10,31,46,0.72)', SEED.color.gray00],
};

/** Status pill next to the post title: [background, text]. */
export const DETAIL_STATUS_PILL: Record<MateStatus, [string, string]> = {
    open: [SEED.color.mint50, SEED.color.mint700],
    few: [AMBER_50, AMBER_INK],
    done: [SEED.color.gray100, SEED.color.gray600],
};

export const SEAT_FG: Record<MateStatus, string> = { open: SEED.color.mint700, few: AMBER_INK, done: SEED.color.gray500 };

/** Seat dots drawn on a card photo / member circles in the detail panel. */
export const MAX_SEAT_DOTS = 6;

export const STEPS: [string, string, string][] = [
    ['01', '尋找・發布徵旅伴', '可依目的地、日期與旅遊風格，尋找合得來的旅伴。找不到的話，也能免費發布徵旅伴。'],
    ['02', '留言討論', '看到感興趣的徵旅伴，可以留言提問或表達參加意願，輕鬆討論日期與行程。'],
    ['03', '行程安排交給 milkyway', '成員確定後，導遊、車輛、住宿的安排都可以一併向 milkyway 諮詢。'],
];

export const MATE_ICON = {
    search: 'M17.5 11a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0zM16 16l4.5 4.5',
    gender: 'M12 11a4 4 0 100-8 4 4 0 000 8zM5 21c0-4 3.1-7 7-7s7 3 7 7',
    age: 'M5 20h14M6 20v-7h12v7M9 13V10M15 13V10M12 13V9M12 6.5v.5',
    shield: 'M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6zM9 12l2 2 4-4',
    chat: 'M4 5h16v11H9l-5 4z',
    share: 'M20.5 5a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zM8.5 12a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zM20.5 19a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zM8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4',
} as const;
