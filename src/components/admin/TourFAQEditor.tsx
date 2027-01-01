import React, { useEffect, useState } from 'react';
import { Icon } from './console/Icon';
import { api } from '../../lib/api';

/**
 * Editor for the site-wide "tour common FAQ" — the FAQ block displayed at
 * the bottom of every product detail page. Rendered as a tab inside
 * AdminFAQManage so the admin sees one unified "FAQ 관리" menu instead of
 * two confusing entries. No sidebar / header chrome — that's the host
 * page's job.
 */

interface FAQRow {
    id?: string;
    question: string;
    answer: string;
}

const STARTER_ROWS: FAQRow[] = [
    { question: '出發前需要準備什麼？', answer: '需要準備國際線機票、護照 (效期6個月以上) 與蒙古簽證。本公司也可協助申請簽證。由於溫差大，不分季節都務必攜帶外套。' },
    { question: '請問取消規定為何？', answer: '訂金將用於預付飯店及住宿設施費用，因此取消行程時恕不退還。如需取消或變更日程，請儘早透過LINE或電子郵件與我們聯絡。' },
    { question: '入住蒙古包有提供寢具嗎？', answer: '所有蒙古包營地皆備有床鋪、床墊、毛毯與毛巾。冬季另提供電熱毯。' },
    { question: '一個人也可以參加嗎？', answer: '當然可以。單人參加需加收 NT$3,700 (單人房差額)。也歡迎利用徵旅伴留言板。' },
    { question: '可以配合食物過敏需求嗎？', answer: '只要事先告知，我們會針對食物過敏或宗教飲食限制個別安排。也可提供素食、純素餐點。' },
    { question: '當地的通訊方式？', answer: '烏蘭巴托市區全面支援4G。戈壁與特勒吉部分地區訊號較弱。導遊持有衛星電話，可進行緊急聯絡。' },
];

export const TourFAQEditor: React.FC = () => {
    const [rows, setRows] = useState<FAQRow[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [savedAt, setSavedAt] = useState<string | null>(null);

    useEffect(() => {
        (async () => {
            try {
                const data = await api.tourFaqs.list();
                if (Array.isArray(data) && data.length > 0) {
                    setRows(data.map((d) => ({ id: d.id, question: d.question, answer: d.answer })));
                } else {
                    setRows(STARTER_ROWS);
                }
            } catch (e) {
                console.error('Tour FAQ load failed:', e);
                setRows(STARTER_ROWS);
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const update = (idx: number, patch: Partial<FAQRow>) => {
        setRows((rs) => rs.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
    };
    const move = (idx: number, dir: -1 | 1) => {
        setRows((rs) => {
            const next = [...rs];
            const j = idx + dir;
            if (j < 0 || j >= next.length) return rs;
            [next[idx], next[j]] = [next[j], next[idx]];
            return next;
        });
    };
    const removeRow = (idx: number) => {
        if (!confirm('이 질문을 삭제하시겠습니까?')) return;
        setRows((rs) => rs.filter((_, i) => i !== idx));
    };
    const addRow = () => {
        setRows((rs) => [...rs, { question: '', answer: '' }]);
    };

    const handleSave = async () => {
        const clean = rows
            .map((r) => ({ id: r.id, question: r.question.trim(), answer: r.answer.trim() }))
            .filter((r) => r.question || r.answer);
        if (clean.length === 0) {
            if (!confirm('등록된 FAQ가 없습니다. 빈 상태로 저장하시면 상품 상세 페이지에 기본 FAQ가 표시됩니다. 계속하시겠습니까?')) return;
        }
        setSaving(true);
        try {
            await api.tourFaqs.saveBulk(clean);
            setSavedAt(new Date().toLocaleTimeString('zh-TW'));
            const refreshed = await api.tourFaqs.list();
            if (Array.isArray(refreshed)) {
                setRows(refreshed.map((d) => ({ id: d.id, question: d.question, answer: d.answer })));
            }
        } catch (e: any) {
            alert('저장 실패: ' + (e?.message || '알 수 없는 오류'));
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="py-20 text-center text-[color:var(--mw-muted)]">불러오는 중...</div>;
    }

    return (
        <div className="space-y-4">
            <div className="flex items-start justify-between gap-4 p-4 rounded-lg bg-[var(--mw-gray-100)] border border-[color:var(--mw-line)]">
                <div className="flex gap-3 items-start text-sm text-[color:var(--mw-gray-800)]">
                    <Icon name="info" className="text-base mt-0.5" />
                    <div>
                        <div className="font-bold mb-1">상품 페이지 하단 FAQ — 한 번 작성하면 모든 상품에 적용</div>
                        <ul className="space-y-1 text-xs leading-relaxed">
                            <li>• 여기에 등록한 FAQ 가 <strong>모든 상품 상세 페이지</strong>의 「ご注意・よくある質問」섹션에 자동으로 표시됩니다.</li>
                            <li>• 특정 상품에만 다른 FAQ 를 보여주려면 해당 상품 편집 페이지에서 별도로 입력 (그 상품에서는 우선 적용).</li>
                            <li>• 「FAQ 목록」/「카테고리 관리」 탭은 <strong>고객센터 페이지(/faq)</strong> 콘텐츠를 다룹니다. 서로 다릅니다.</li>
                        </ul>
                    </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                    {savedAt && (
                        <span className="text-xs text-[color:var(--mw-green-700)]">
                            저장됨 ({savedAt})
                        </span>
                    )}
                    <button
                        type="button"
                        onClick={handleSave}
                        disabled={saving}
                        className="px-4 py-2 text-sm font-bold bg-[var(--mw-primary)] hover:bg-[var(--mw-primary-hover)] disabled:opacity-50 text-[color:var(--mw-on-primary)] rounded-lg transition-colors"
                    >
                        {saving ? '저장 중...' : '전체 저장'}
                    </button>
                </div>
            </div>

            <div className="space-y-3">
                {rows.map((row, i) => (
                    <div
                        key={i}
                        className="bg-[var(--mw-surface)] border border-[color:var(--mw-line)] rounded-lg p-5"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold text-[color:var(--mw-green-700)]">
                                Q{i + 1}.
                            </span>
                            <div className="flex items-center gap-1">
                                <button
                                    type="button"
                                    onClick={() => move(i, -1)}
                                    disabled={i === 0}
                                    className="w-8 h-8 rounded-lg hover:bg-[var(--mw-gray-100)] disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center"
                                    title="위로"
                                >
                                    <Icon name="arrow_upward" className="text-base" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => move(i, 1)}
                                    disabled={i === rows.length - 1}
                                    className="w-8 h-8 rounded-lg hover:bg-[var(--mw-gray-100)] disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center"
                                    title="아래로"
                                >
                                    <Icon name="arrow_downward" className="text-base" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => removeRow(i)}
                                    className="w-8 h-8 rounded-lg hover:bg-[var(--mw-error-soft)] text-[color:var(--mw-error-ink)] flex items-center justify-center"
                                    title="삭제"
                                >
                                    <Icon name="delete" className="text-base" />
                                </button>
                            </div>
                        </div>

                        <label className="block text-xs font-normal text-[color:var(--mw-muted)] mb-1.5">
                            질문 (일본어)
                        </label>
                        <input
                            type="text"
                            value={row.question}
                            onChange={(e) => update(i, { question: e.target.value })}
                            placeholder="例) 出發前需要準備什麼？"
                            className="w-full px-3 py-2 mb-3 border border-[color:var(--mw-line)] rounded-lg bg-[var(--mw-surface)] text-sm focus:ring-2 focus:ring-[color:var(--mw-green-700)] outline-none"
                        />

                        <label className="block text-xs font-normal text-[color:var(--mw-muted)] mb-1.5">
                            답변 (일본어)
                        </label>
                        <textarea
                            value={row.answer}
                            onChange={(e) => update(i, { answer: e.target.value })}
                            rows={3}
                            placeholder="例) 需要準備國際線機票、護照 (效期6個月以上) 與蒙古簽證..."
                            className="w-full px-3 py-2 border border-[color:var(--mw-line)] rounded-lg bg-[var(--mw-surface)] text-sm focus:ring-2 focus:ring-[color:var(--mw-green-700)] outline-none resize-y min-h-[80px]"
                        />
                    </div>
                ))}

                {rows.length === 0 && (
                    <div className="text-center py-12 text-[color:var(--mw-gray-500)] bg-[var(--mw-gray-50)] rounded-lg border border-dashed border-[color:var(--mw-gray-300)]">
                        등록된 FAQ 가 없습니다. 아래 "질문 추가" 버튼으로 시작하세요.
                    </div>
                )}

                <button
                    type="button"
                    onClick={addRow}
                    className="w-full py-4 border-2 border-dashed border-[color:var(--mw-gray-300)] rounded-lg text-sm font-normal text-[color:var(--mw-muted)] hover:border-[color:var(--mw-green-700)] hover:text-[color:var(--mw-green-700)] hover:bg-[var(--mw-green-50)] transition-colors flex items-center justify-center gap-2"
                >
                    <Icon name="add" className="text-base" />
                    질문 추가
                </button>
            </div>
        </div>
    );
};

export default TourFAQEditor;
