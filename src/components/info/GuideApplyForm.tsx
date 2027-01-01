import { useRef, useState, type ChangeEvent, type CSSProperties, type FormEvent } from 'react';
import imageCompression from 'browser-image-compression';
import { BoxButton, Callout, ChipToggleButton, MultilineTextField, SEED, TextField } from '../../design-system';
import { SIcon } from '../common-shell/ShellIcons';

const LANGUAGES = ['日文', '英文', '蒙古文', '中文', '韓文'];
const SPECIALTIES = ['戈壁沙漠', '庫蘇古爾', '特勒吉', '騎馬', '文化體驗', '攝影'];

const PERSON = 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 20c0-3.3 3.6-6 8-6s8 2.7 8 6';
const UPLOAD = 'M12 16V4M7 9l5-5 5 5M5 20h14';
const PHOTO_TYPES = ['image/webp', 'image/jpeg', 'image/png'];
const CHECK = 'M5 12.5l4.5 4.5L19 7.5';

const labelText: CSSProperties = { fontSize: 14, fontWeight: 700, color: SEED.color.gray900 };

function Chips({ id, label, options, selected, onToggle }: { id: string; label: string; options: string[]; selected: string[]; onToggle: (v: string) => void }) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span id={id} style={labelText}>{label}</span>
            <div role="group" aria-labelledby={id} style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {options.map((o) => (
                    <ChipToggleButton key={o} size="small" selected={selected.includes(o)} onSelectedChange={() => onToggle(o)}>
                        {o}
                    </ChipToggleButton>
                ))}
            </div>
        </div>
    );
}

/** ガイド登録申請 form (POST /api/tour-guides/apply). `compact` = mobile paddings. */
export function GuideApplyForm({ compact = false }: { compact?: boolean }) {
    const [form, setForm] = useState({
        name: '',
        phone: '',
        bio: '',
        experience_years: '',
        languages: [] as string[],
        specialties: [] as string[],
    });
    const [imagePreview, setImagePreview] = useState('');
    // Sent with the application itself (the page has no sign-in, so /api/upload is not used).
    const [photo, setPhoto] = useState<File | null>(null);
    const [imageUploading, setImageUploading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const fileRef = useRef<HTMLInputElement>(null);

    const toggle = (field: 'languages' | 'specialties', value: string) => {
        setForm((prev) => ({
            ...prev,
            [field]: prev[field].includes(value)
                ? prev[field].filter((v) => v !== value)
                : [...prev[field], value],
        }));
    };

    const handleImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (!file) return;
        setError('');
        setImageUploading(true);
        try {
            // A small WebP is enough for a profile photo and stays well under the server limit (1.5MB).
            const blob = await imageCompression(file, { maxWidthOrHeight: 800, maxSizeMB: 0.4, fileType: 'image/webp', initialQuality: 0.85, useWebWorker: true });
            if (!PHOTO_TYPES.includes(blob.type) || blob.size > 1.5 * 1024 * 1024) throw new Error('unsupported');
            setPhoto(new File([blob], 'photo.webp', { type: blob.type }));
            setImagePreview(URL.createObjectURL(blob));
        } catch {
            setPhoto(null);
            setImagePreview('');
            setError('無法讀取照片。請選擇JPG・PNG・WEBP 格式的照片。');
        } finally {
            setImageUploading(false);
        }
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!form.name.trim() || !form.phone.trim()) {
            setError('姓名與電話號碼為必填項目。');
            return;
        }
        if (imageUploading) {
            setError('請等待照片準備完成。');
            return;
        }
        setLoading(true);
        setError('');
        try {
            const body = new FormData();
            body.append('name', form.name.trim());
            body.append('phone', form.phone.trim());
            body.append('bio', form.bio);
            body.append('experience_years', form.experience_years || '0');
            body.append('languages', JSON.stringify(form.languages));
            body.append('specialties', JSON.stringify(form.specialties));
            if (photo) body.append('photo', photo);
            const res = await fetch('/api/tour-guides/apply', { method: 'POST', body });
            if (!res.ok) {
                const code = (await res.json().catch(() => null))?.code;
                throw new Error(
                    code === 'RATE_LIMITED' ? '短時間內收到大量申請，請稍後再試。'
                        : code === 'BAD_PHOTO' || code === 'TOO_LARGE' ? '照片傳送失敗，請選擇其他照片。'
                            : '送出失敗。',
                );
            }
            setSubmitted(true);
        } catch (err) {
            setError((err instanceof Error && err.message) || '送出失敗，請再試一次。');
        } finally {
            setLoading(false);
        }
    };

    const card: CSSProperties = {
        maxWidth: 640, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 20, padding: compact ? '22px 18px' : 28,
        border: `1px solid ${SEED.color.gray200}`, borderRadius: 8, background: SEED.color.gray00, color: SEED.color.gray900,
    };

    if (submitted) {
        return (
            <div role="status" style={{ ...card, alignItems: 'center', gap: 12, padding: '40px 24px', textAlign: 'center' }}>
                <span style={{ width: 56, height: 56, borderRadius: '50%', background: SEED.color.mint100, color: SEED.color.mint700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <SIcon d={CHECK} size={26} width={2.2} />
                </span>
                <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>已收到您的申請</h2>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.85, color: SEED.color.gray600 }}>
                    感謝您的申請。<br />
                    專人確認內容後，將於<strong style={{ color: SEED.color.gray900, fontWeight: 700 }}>2～3個工作天內</strong>與您聯絡。
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} noValidate style={card}>
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700 }}>導遊登錄申請</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <span style={labelText}>個人照片</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <span style={{ position: 'relative', width: 80, height: 80, borderRadius: '50%', overflow: 'hidden', background: SEED.color.gray100, color: SEED.color.gray400, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {imagePreview
                            ? <img src={imagePreview} alt="個人照片預覽" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                            : <SIcon d={PERSON} size={30} width={1.8} />}
                    </span>
                    <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6 }}>
                        <BoxButton
                            size="small"
                            variant="outlined"
                            loading={imageUploading}
                            onClick={() => fileRef.current?.click()}
                            prefix={<SIcon d={UPLOAD} size={16} width={1.8} />}
                        >
                            選擇照片
                        </BoxButton>
                        <input ref={fileRef} type="file" accept="image/*" onChange={handleImageChange} disabled={imageUploading} tabIndex={-1} aria-hidden="true" style={{ display: 'none' }} />
                        <span style={{ fontSize: 12, color: SEED.color.gray600 }}>
                            {imageUploading ? '照片準備中…' : '支援 JPG、PNG、WEBP'}
                        </span>
                    </div>
                </div>
            </div>

            <TextField
                label="姓名"
                indicator="必填"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="王 小明"
                autoComplete="name"
                required
            />

            <TextField
                label="電話號碼"
                indicator="必填"
                type="tel"
                inputMode="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="090-0000-0000"
                autoComplete="tel"
                required
            />

            <TextField
                label="導遊年資"
                type="number"
                min={0}
                max={50}
                inputMode="numeric"
                value={form.experience_years}
                onChange={(e) => setForm({ ...form, experience_years: e.target.value })}
                placeholder="0"
                suffix="年"
                style={{ maxWidth: 160 }}
            />

            <MultilineTextField
                label="自我介紹"
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                placeholder="請填寫導遊經驗、擅長地區、相關證照等"
                rows={4}
            />

            <Chips id="guide-languages" label="可服務語言" options={LANGUAGES} selected={form.languages} onToggle={(v) => toggle('languages', v)} />
            <Chips id="guide-specialties" label="專業領域" options={SPECIALTIES} selected={form.specialties} onToggle={(v) => toggle('specialties', v)} />

            {error && (
                <div role="alert">
                    <Callout variant="danger" title={error} />
                </div>
            )}

            <BoxButton type="submit" size="large" fullWidth loading={loading} disabled={imageUploading}>
                送出申請
            </BoxButton>
        </form>
    );
}
