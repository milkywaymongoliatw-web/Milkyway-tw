import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { api, type MateJoinRequests } from '../../lib/api';

/**
 * 参加リクエスト on a travel-mate post, shared by the PC and mobile detail screens.
 * A request only notifies the host: it never changes the post's member count or status.
 */

export const JOIN_CANCEL_CONFIRM = '確定要取消參加申請嗎？';

/** The line under the request button: what a request does, for each state of the visitor. */
export const joinNote = (s: { host: boolean; closed: boolean; mine: boolean }) =>
    s.host
        ? '這是您發布的徵旅伴。參加申請不會自動計入參加人數。請透過留言或訊息討論，成員確定後，再到會員中心截止徵伴。'
        : s.closed
            ? '此徵旅伴已停止受理參加申請。如有疑問，可透過頁面下方的留言告訴發起人。'
            : s.mine
                ? '已將您的申請通知發起人。是否參加由雙方溝通後決定，您可以從「傳訊息給發起人」直接討論。'
                : '您的申請會通知發起人。是否參加由雙方溝通後決定。如有疑問，請於頁面下方留言。';

export interface JoinRequester {
    id: string;
    name: string;
    at?: string;
}

const NONE: MateJoinRequests = { count: 0, mine: false };
/** Server messages meant for the visitor are Japanese; anything else gets a generic line. */
const HAS_JA = /[぀-ヿ一-鿿]/;

const normalize = (raw: unknown): MateJoinRequests => {
    const r = (raw && typeof raw === 'object' ? raw : {}) as Partial<MateJoinRequests>;
    return {
        count: Math.max(0, Number(r.count) || 0),
        mine: !!r.mine,
        requesters: Array.isArray(r.requesters) ? r.requesters : undefined,
    };
};

/**
 * @param userId signed-in user (null when logged out) — part of the cache key so `mine` follows the session.
 * @param ready  false while the session is still being resolved.
 */
export function useJoinRequest(postId: string | undefined, userId: string | null, ready = true) {
    const queryClient = useQueryClient();
    const key = ['travelMate', postId, 'requests', userId];
    const { data = NONE } = useQuery<MateJoinRequests>({
        queryKey: key,
        enabled: !!postId && ready,
        staleTime: 0,
        queryFn: () => api.travelMates.requests(postId as string).then(normalize).catch(() => NONE),
    });
    const [busy, setBusy] = useState(false);

    // Optimistic: the button flips at once and is rolled back when the server refuses.
    const change = async (want: boolean) => {
        if (!postId || !userId || busy) return;
        const prev = queryClient.getQueryData<MateJoinRequests>(key) ?? NONE;
        if (prev.mine === want) return;
        setBusy(true);
        await queryClient.cancelQueries({ queryKey: key });
        queryClient.setQueryData<MateJoinRequests>(key, { ...prev, mine: want, count: Math.max(0, prev.count + (want ? 1 : -1)) });
        try {
            const res = want ? await api.travelMates.requestJoin(postId) : await api.travelMates.cancelJoin(postId);
            queryClient.setQueryData<MateJoinRequests>(key, (cur = NONE) => ({ ...cur, mine: want, count: typeof res?.count === 'number' ? res.count : cur.count }));
            // An admin sees the requester list too; reload it after their own change.
            if (prev.requesters) queryClient.invalidateQueries({ queryKey: key });
        } catch (e) {
            queryClient.setQueryData<MateJoinRequests>(key, prev);
            // The post may have been closed meanwhile (mobile keeps it in this query).
            queryClient.invalidateQueries({ queryKey: ['travelMate', postId], exact: true });
            const message = e instanceof Error ? e.message : '';
            alert(HAS_JA.test(message)
                ? message
                : want
                    ? '無法送出參加申請，請稍後再試。'
                    : '無法取消參加申請，請稍後再試。');
        } finally {
            setBusy(false);
        }
    };

    const requesters: JoinRequester[] | undefined = data.requesters?.map((r) => ({
        id: r.user_id,
        name: (r.user_name || '').trim() || '匿名',
        at: r.created_at,
    }));

    return {
        count: data.count,
        mine: data.mine,
        /** Only defined for the post's host or an admin. */
        requesters,
        busy,
        ask: () => change(true),
        withdraw: () => change(false),
    };
}

export type JoinRequestState = ReturnType<typeof useJoinRequest>;
