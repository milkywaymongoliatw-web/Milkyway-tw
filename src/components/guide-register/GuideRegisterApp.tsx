import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import imageCompression from 'browser-image-compression';
import {
    ActionSheet, AlertDialog, BoxButton, Callout, ChipRadioGroup, ChipToggleButton, MultilineTextField, SEED, TextField,
} from '../../design-system';
import { MW_FONT_EN } from '../desktop-primitives/mwTokens';
import logoSquare from '../../assets/new_logo_2026_144.png';
import { SIcon } from '../common-shell/ShellIcons';
import { JLPT_LABEL_JA, JLPT_LEVELS, MAX_VEHICLE_PHOTOS, type GuideRole, type JlptLevel } from '../../lib/guideProfile';
import './guideRegister.css';

/**
 * 가이드 모바일 등록 화면(/guide-register) — 2026-12-12 오너 요청(당근 앱 스타일, 일본어).
 * 로그인 없이 링크만으로 열림. 보내는 곳은 기존 공개 신청 API POST /api/tour-guides/apply(사진은 multipart).
 * ?invite=<토큰>(관리자 「가이드 등록 링크 복사」) 이면 서버가 바로 'active' 로 저장, 없거나 만료면 'pending'(승인 대기).
 * 언어 · 지역 칩 값은 일본어 그대로 guides.languages / specialties 에 저장된다.
 * 2026-12-12 추가: 일본어 능력(JLPT N1~N5 · 資格なし) · 역할(ガイドのみ / ガイド兼ドライバー) 필수,
 * 가이드 겸 기사면 차종(필수) · 차량 사진 1~3장(필수) · 손님 인원(선택). 저장 칸은 src/lib/guideProfile.ts.
 */

const GUIDE_LANGUAGES = ['日文', '蒙古文', '英文', '韓文', '中文'];
const GUIDE_SPECIALTIES = ['戈壁沙漠', '特勒吉', '庫蘇古爾', '哈拉和林', '騎馬', '觀星', '遊牧文化體驗', '攝影'];
/** 경력 칩 — 저장 값은 그 구간의 아래 끝 연수(guides.experience_years) */
const EXPERIENCE = [
    { value: '0', label: '未滿1年' },
    { value: '1', label: '1～2年' },
    { value: '3', label: '3～4年' },
    { value: '5', label: '5～9年' },
    { value: '10', label: '10年以上' },
];

const JLPT_ITEMS = JLPT_LEVELS.map((v) => ({ value: v, label: JLPT_LABEL_JA[v] }));
const ROLE_ITEMS: { value: GuideRole; label: string }[] = [
    { value: 'guide', label: '僅導遊' },
    { value: 'guide_driver', label: '導遊兼司機' },
];
/** 손님 인원 칩 — 저장 값은 그 구간의 최대 인원(guides.vehicle_seats) */
const SEAT_ITEMS = [
    { value: '3', label: '～3人' },
    { value: '6', label: '4～6人' },
    { value: '8', label: '7人以上' },
];

const PHOTO_TYPES = ['image/webp', 'image/jpeg', 'image/png'];
const PERSON = 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 20c0-3.3 3.6-6 8-6s8 2.7 8 6';
const CAMERA = 'M4 8.5h3l1.8-2.5h6.4L17 8.5h3V19H4zM12 16.2a3.2 3.2 0 100-6.4 3.2 3.2 0 000 6.4z';
const CHECK = 'M5 12.5l4.5 4.5L19 7.5';
const CLOSE = 'M6 6l12 12M18 6L6 18';

type InviteState = 'none' | 'checking' | 'valid' | 'used' | 'expired' | 'unknown';
type Errors = Partial<Record<'photo' | 'name' | 'phone' | 'bio' | 'languages' | 'jlpt' | 'role' | 'vehicleModel' | 'vehiclePhotos', string>>;

/** 제출할 때 빠진 필수 항목을 팝업에 보여 줄 이름(화면 순서) */
const REQUIRED_LABELS: { key: keyof Errors; label: string }[] = [
    { key: 'photo', label: '個人照片' },
    { key: 'name', label: '姓名' },
    { key: 'phone', label: '電話號碼' },
    { key: 'bio', label: '自我介紹' },
    { key: 'languages', label: '可服務語言' },
    { key: 'jlpt', label: '日文能力（JLPT）' },
    { key: 'role', label: '負責內容（僅導遊・導遊兼司機）' },
    { key: 'vehicleModel', label: '車款（車輛型號）' },
    { key: 'vehiclePhotos', label: '車輛照片' },
];

const phoneDigits = (v: string) => v.replace(/\D/g, '').length;

function useInvite(): [string, InviteState] {
    const [token] = useState(() => (typeof window === 'undefined' ? '' : new URLSearchParams(window.location.search).get('invite') || '').trim());
    const [state, setState] = useState<InviteState>(token ? 'checking' : 'none');
    useEffect(() => {
        if (!token) return;
        let alive = true;
        fetch(`/api/tour-guides/invite/${encodeURIComponent(token)}`)
            .then((r) => (r.ok ? r.json() : { state: 'unknown' }))
            .then((d) => { if (alive) setState((['valid', 'used', 'expired'].includes(d?.state) ? d.state : 'unknown') as InviteState); })
            .catch(() => { if (alive) setState('unknown'); });
        return () => { alive = false; };
    }, [token]);
    return [token, state];
}

/** 상단 고정 헤더 — 사이트 로고(모바일 헤더와 같은 로고 · 글꼴) + 화면 이름 */
function GrHeader() {
    return (
        <header className="gr-header">
            <span className="gr-header__brand">
                <img src={logoSquare} alt="" width={30} height={30} className="gr-header__logo" />
                <span style={{ fontFamily: MW_FONT_EN }}>
                    Milkyway<span style={{ color: SEED.color.mint500 }}> Mongolia</span>
                </span>
            </span>
            <h1>導遊登錄</h1>
        </header>
    );
}

export function GuideRegisterApp() {
    const [invite, inviteState] = useInvite();
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [bio, setBio] = useState('');
    const [languages, setLanguages] = useState<string[]>(['日文']);
    const [experience, setExperience] = useState<string | undefined>(undefined);
    const [specialties, setSpecialties] = useState<string[]>([]);
    const [jlpt, setJlpt] = useState<JlptLevel | undefined>(undefined);
    const [role, setRole] = useState<GuideRole | undefined>(undefined);
    const [vehicleModel, setVehicleModel] = useState('');
    /** 차량 사진(가이드 겸 기사) — 줄인 파일과 미리보기 주소 */
    const [carPhotos, setCarPhotos] = useState<{ file: File; url: string }[]>([]);
    const [carPreparing, setCarPreparing] = useState(false);
    const carRef = useRef<HTMLInputElement>(null);
    const [seats, setSeats] = useState<string | undefined>(undefined);
    const [photo, setPhoto] = useState<File | null>(null);
    const [preview, setPreview] = useState('');
    const [preparing, setPreparing] = useState(false);
    const [sheetOpen, setSheetOpen] = useState(false);
    const [errors, setErrors] = useState<Errors>({});
    const [formError, setFormError] = useState('');
    const [sending, setSending] = useState(false);
    const [done, setDone] = useState<null | 'active' | 'pending'>(null);
    /** 등록 직후 한 번 띄우는 완료 팝업(오너 요청) — 닫으면 아래 완료 화면이 남는다 */
    const [doneDialog, setDoneDialog] = useState(false);
    /** 제출했는데 필수 항목이 빠졌을 때 — 빠진 항목 이름들(팝업) */
    const [missing, setMissing] = useState<string[]>([]);
    const cameraRef = useRef<HTMLInputElement>(null);
    const albumRef = useRef<HTMLInputElement>(null);

    useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

    /** 차량 사진 고르기 — 여러 장을 한 번에 골라도 되고, 최대 3장. 각각 800px WebP 로 줄임 */
    const onCarPhotos = async (e: ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []).slice(0, MAX_VEHICLE_PHOTOS - carPhotos.length);
        e.target.value = '';
        if (!files.length) return;
        setCarPreparing(true);
        setErrors((x) => ({ ...x, vehiclePhotos: undefined }));
        const added: { file: File; url: string }[] = [];
        let failed = false;
        for (const f of files) {
            try {
                const blob = await imageCompression(f, { maxWidthOrHeight: 800, maxSizeMB: 0.35, fileType: 'image/webp', initialQuality: 0.82, useWebWorker: true });
                if (!PHOTO_TYPES.includes(blob.type) || blob.size > 1.5 * 1024 * 1024) throw new Error('unsupported');
                added.push({ file: new File([blob], 'car.webp', { type: blob.type }), url: URL.createObjectURL(blob) });
            } catch { failed = true; }
        }
        setCarPhotos((list) => [...list, ...added].slice(0, MAX_VEHICLE_PHOTOS));
        if (failed) setErrors((x) => ({ ...x, vehiclePhotos: '有照片無法讀取，請選擇其他照片。' }));
        setCarPreparing(false);
    };
    const removeCarPhoto = (url: string) => {
        URL.revokeObjectURL(url);
        setCarPhotos((list) => list.filter((p) => p.url !== url));
    };

    const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
        set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

    const onPhoto = async (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (!file) return;
        setPreparing(true);
        setErrors((x) => ({ ...x, photo: undefined }));
        try {
            // 서버 한도(1.5MB) 안에 충분히 들어가는 800px WebP 로 줄여서 보냄
            const blob = await imageCompression(file, { maxWidthOrHeight: 800, maxSizeMB: 0.4, fileType: 'image/webp', initialQuality: 0.85, useWebWorker: true });
            if (!PHOTO_TYPES.includes(blob.type) || blob.size > 1.5 * 1024 * 1024) throw new Error('unsupported');
            setPhoto(new File([blob], 'photo.webp', { type: blob.type }));
            setPreview(URL.createObjectURL(blob));
        } catch {
            setPhoto(null);
            setPreview('');
            setErrors((x) => ({ ...x, photo: '無法讀取照片，請選擇其他照片。' }));
        } finally {
            setPreparing(false);
        }
    };

    const validate = (): Errors => {
        const next: Errors = {};
        if (!photo) next.photo = '請上傳個人照片。';
        if (!name.trim()) next.name = '請輸入姓名。';
        if (!phone.trim()) next.phone = '請輸入電話號碼。';
        else if (phoneDigits(phone) < 8 || phoneDigits(phone) > 15) next.phone = '請輸入正確的電話號碼（含國碼共8～15碼）。';
        if (!bio.trim()) next.bio = '請填寫自我介紹。';
        if (languages.length === 0) next.languages = '請至少選擇1種可服務語言。';
        if (!jlpt) next.jlpt = '請選擇日本語能力試驗（JLPT）的級數。若未取得，請選擇「無證照」。';
        if (!role) next.role = '請選擇僅擔任導遊，或導遊兼司機。';
        if (role === 'guide_driver') {
            if (!vehicleModel.trim()) next.vehicleModel = '請填寫車款（車輛型號）。';
            if (carPhotos.length === 0) next.vehiclePhotos = '請至少上傳1張車輛照片。';
        }
        return next;
    };

    /** 빠진 항목 팝업을 닫으면 첫 번째 빠진 칸으로 스크롤 */
    const closeMissing = () => {
        setMissing([]);
        requestAnimationFrame(() => {
            document.querySelector('.gr-body [aria-invalid="true"], .gr-body [data-invalid], .gr-section__error')
                ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    };

    const submit = async (e?: FormEvent) => {
        e?.preventDefault();
        if (preparing || carPreparing) { setFormError('請等待照片準備完成。'); return; }
        const next = validate();
        setErrors(next);
        if (Object.keys(next).length) {
            setFormError('有項目尚未填寫，請確認以紅色顯示的項目。');
            setMissing(REQUIRED_LABELS.filter(({ key }) => next[key]).map(({ label }) => label));
            return;
        }
        setSending(true);
        setFormError('');
        try {
            const body = new FormData();
            body.append('name', name.trim());
            body.append('phone', phone.trim());
            body.append('bio', bio.trim());
            body.append('experience_years', experience ?? '0');
            body.append('languages', JSON.stringify(languages));
            body.append('specialties', JSON.stringify(specialties));
            body.append('jlpt_level', jlpt ?? '');
            body.append('guide_role', role ?? '');
            if (role === 'guide_driver') {
                body.append('vehicle_model', vehicleModel.trim());
                body.append('vehicle_seats', seats ?? '0');
                carPhotos.forEach((p, i) => body.append(`vehicle_photo_${i}`, p.file));
            }
            if (invite) body.append('invite', invite);
            if (photo) body.append('photo', photo);
            const res = await fetch('/api/tour-guides/apply', { method: 'POST', body });
            const data = await res.json().catch(() => null);
            if (!res.ok) {
                const code = data?.code;
                throw new Error(
                    code === 'MISSING_FIELDS' ? '有項目尚未填寫，請填寫所有必填項目。'
                        : code === 'RATE_LIMITED' ? '短時間內收到大量登錄，請稍後再試。'
                        : code === 'BAD_PHOTO' || code === 'TOO_LARGE' ? '照片傳送失敗，請選擇其他照片。'
                            : '傳送失敗。請確認網路連線後再試一次。',
                );
            }
            setDone(data?.status === 'pending' ? 'pending' : 'active');
            setDoneDialog(true);
            window.scrollTo({ top: 0 });
        } catch (err) {
            setFormError((err instanceof Error && err.message) || '傳送失敗，請再試一次。');
        } finally {
            setSending(false);
        }
    };

    if (done) {
        return (
            <div className="gr-stage">
                <div className="gr-root">
                    <GrHeader />
                    <div className="gr-done" role="status">
                        <span className="gr-done__mark"><SIcon d={CHECK} size={34} width={2.4} /></span>
                        <h2>{done === 'active' ? '登錄完成' : '已受理登錄'}</h2>
                        <p>
                            {name.trim()} 您好，感謝您的登錄。
                        </p>
                        <div className="gr-done__card">
                            {done === 'active'
                                ? '您已登錄為導遊。有行程委託時，專人將以電話或訊息與您聯絡。'
                                : '專人將確認您的個人檔案。確認完成後，會致電您登錄的電話號碼與您聯絡。'}
                        </div>
                        <p className="gr-note">如需變更內容，請告知專人。</p>
                    </div>
                    <AlertDialog
                        open={doneDialog}
                        title="登錄完成"
                        description={done === 'active'
                            ? '您已登錄為導遊。有行程委託時，專人將與您聯絡。'
                            : '專人確認您的個人檔案後，將與您聯絡。'}
                        primaryLabel="關閉"
                        onPrimaryAction={() => setDoneDialog(false)}
                        onClose={() => setDoneDialog(false)}
                    />
                </div>
            </div>
        );
    }


    return (
        <div className="gr-stage">
            <div className="gr-root">
                <GrHeader />

                <form className="gr-body" onSubmit={submit} noValidate>
                    <div className="gr-intro">
                        <h2>請登錄您的<br />導遊個人檔案</h2>
                        <p>您登錄的內容將用於安排行程導遊。</p>
                    </div>


                    <div className="gr-photo">
                        <button
                            type="button"
                            className="gr-photo__btn"
                            data-invalid={errors.photo ? '' : undefined}
                            aria-label={preview ? '更換個人照片' : '上傳個人照片'}
                            aria-describedby="gr-photo-hint"
                            onClick={() => setSheetOpen(true)}
                            disabled={preparing}
                        >
                            {preview
                                ? <img className="gr-photo__img" src={preview} alt="個人照片預覽" />
                                : <span className="gr-photo__empty"><SIcon d={PERSON} size={44} width={1.6} /></span>}
                            <span className="gr-photo__badge"><SIcon d={CAMERA} size={18} width={1.8} /></span>
                        </button>
                        <span id="gr-photo-hint" className="gr-photo__hint" style={errors.photo ? { color: 'var(--seed-semantic-color-danger)' } : undefined}>
                            {preparing ? '照片準備中…' : errors.photo || (preview ? '點擊即可更換照片' : '請選擇臉部清晰的照片')}
                        </span>
                        <input ref={cameraRef} type="file" accept="image/*" capture="user" onChange={onPhoto} tabIndex={-1} aria-hidden="true" style={{ display: 'none' }} />
                        <input ref={albumRef} type="file" accept="image/*" onChange={onPhoto} tabIndex={-1} aria-hidden="true" style={{ display: 'none' }} />
                    </div>

                    <TextField
                        size="large"
                        label="姓名"
                        indicator="必填"
                        value={name}
                        onChange={(e) => { setName(e.target.value); if (errors.name) setErrors((x) => ({ ...x, name: undefined })); }}
                        placeholder="例）Batbayar"
                        description="這是會告知旅客的姓名。"
                        autoComplete="name"
                        maxLength={80}
                        showCounter={false}
                        invalid={!!errors.name}
                        errorMessage={errors.name}
                    />

                    <TextField
                        size="large"
                        label="電話號碼"
                        indicator="必填"
                        type="tel"
                        inputMode="tel"
                        value={phone}
                        onChange={(e) => { setPhone(e.target.value); if (errors.phone) setErrors((x) => ({ ...x, phone: undefined })); }}
                        placeholder="例）+976 9911 2233"
                        description="日本・蒙古的號碼皆可登錄。請從國碼（+81・+976）開始輸入。"
                        autoComplete="tel"
                        maxLength={40}
                        showCounter={false}
                        invalid={!!errors.phone}
                        errorMessage={errors.phone}
                    />

                    <MultilineTextField
                        label="自我介紹"
                        indicator="必填"
                        value={bio}
                        onChange={(e) => { setBio(e.target.value); if (errors.bio) setErrors((x) => ({ ...x, bio: undefined })); }}
                        placeholder="請填寫導遊經歷、擅長的地區、導覽風格、日文學習經歷等。"
                        rows={5}
                        maxLength={2000}
                        invalid={!!errors.bio}
                        errorMessage={errors.bio}
                    />

                    <hr className="gr-divider" />

                    <div className="gr-section">
                        <span id="gr-lang" className="gr-section__label">可服務語言<small>可複選</small></span>
                        <div role="group" aria-labelledby="gr-lang" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                            {GUIDE_LANGUAGES.map((l) => (
                                <ChipToggleButton key={l} selected={languages.includes(l)} onSelectedChange={() => {
                                    toggle(languages, setLanguages, l);
                                    if (errors.languages) setErrors((x) => ({ ...x, languages: undefined }));
                                }}>{l}</ChipToggleButton>
                            ))}
                        </div>
                        {errors.languages && <p className="gr-section__error" role="alert">{errors.languages}</p>}
                    </div>

                    <div className="gr-section">
                        <span id="gr-jlpt" className="gr-section__label">日文能力（JLPT）<small>必填</small></span>
                        <ChipRadioGroup aria-label="日文能力（JLPT）" items={JLPT_ITEMS} value={jlpt} onValueChange={(v) => {
                            setJlpt(v);
                            if (errors.jlpt) setErrors((x) => ({ ...x, jlpt: undefined }));
                        }} />
                        <p className="gr-section__hint">請選擇您已通過的日本語能力試驗級數。</p>
                        {errors.jlpt && <p className="gr-section__error" role="alert">{errors.jlpt}</p>}
                    </div>

                    <div className="gr-section">
                        <span id="gr-role" className="gr-section__label">負責內容<small>必填</small></span>
                        <ChipRadioGroup aria-label="負責內容" items={ROLE_ITEMS} value={role} onValueChange={(v) => {
                            setRole(v);
                            if (errors.role) setErrors((x) => ({ ...x, role: undefined }));
                        }} />
                        <p className="gr-section__hint">導遊兼司機是指以自己的車輛載送旅客，同時負責駕駛與導覽的人員。</p>
                        {errors.role && <p className="gr-section__error" role="alert">{errors.role}</p>}
                    </div>

                    {role === 'guide_driver' && (
                        <div className="gr-sub">
                            <TextField
                                size="large"
                                label="車款（車輛型號）"
                                indicator="必填"
                                value={vehicleModel}
                                onChange={(e) => { setVehicleModel(e.target.value); if (errors.vehicleModel) setErrors((x) => ({ ...x, vehicleModel: undefined })); }}
                                placeholder="例）Toyota Land Cruiser 200"
                                description="請填寫行程中駕駛車輛的廠牌與型號。"
                                maxLength={80}
                                showCounter={false}
                                invalid={!!errors.vehicleModel}
                                errorMessage={errors.vehicleModel}
                            />
                            <div className="gr-section">
                                <span id="gr-car-photos" className="gr-section__label">車輛照片<small>必填・最多{MAX_VEHICLE_PHOTOS}張</small></span>
                                <div className="gr-cars" role="group" aria-labelledby="gr-car-photos" data-invalid={errors.vehiclePhotos ? '' : undefined}>
                                    {carPhotos.map((p, i) => (
                                        <span key={p.url} className="gr-cars__item">
                                            <img src={p.url} alt={`車輛照片 ${i + 1}`} />
                                            <button type="button" className="gr-cars__remove" aria-label={`刪除車輛照片 ${i + 1}`} onClick={() => removeCarPhoto(p.url)}>
                                                <SIcon d={CLOSE} size={14} width={2.2} />
                                            </button>
                                        </span>
                                    ))}
                                    {carPhotos.length < MAX_VEHICLE_PHOTOS && (
                                        <button type="button" className="gr-cars__add" onClick={() => carRef.current?.click()} disabled={carPreparing}>
                                            <SIcon d={CAMERA} size={22} width={1.8} />
                                            <span>{carPreparing ? '準備中…' : '新增照片'}</span>
                                        </button>
                                    )}
                                </div>
                                <input ref={carRef} type="file" accept="image/*" multiple onChange={onCarPhotos} tabIndex={-1} aria-hidden="true" style={{ display: 'none' }} />
                                <p className="gr-section__hint">請選擇能看清車輛外觀的照片（正面・側面・車內等）。</p>
                                {errors.vehiclePhotos && <p className="gr-section__error" role="alert">{errors.vehiclePhotos}</p>}
                            </div>
                            <div className="gr-section">
                                <span id="gr-seats" className="gr-section__label">可載送的旅客人數<small>選填</small></span>
                                <ChipRadioGroup aria-label="可載送的旅客人數" items={SEAT_ITEMS} value={seats} onValueChange={setSeats} />
                            </div>
                        </div>
                    )}

                    <div className="gr-section">
                        <span id="gr-exp" className="gr-section__label">導遊經歷<small>選填</small></span>
                        <ChipRadioGroup aria-label="導遊經歷" items={EXPERIENCE} value={experience} onValueChange={setExperience} />
                    </div>

                    <div className="gr-section">
                        <span id="gr-spec" className="gr-section__label">擅長的地區・主題<small>選填・可複選</small></span>
                        <div role="group" aria-labelledby="gr-spec" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                            {GUIDE_SPECIALTIES.map((s) => (
                                <ChipToggleButton key={s} selected={specialties.includes(s)} onSelectedChange={() => toggle(specialties, setSpecialties, s)}>{s}</ChipToggleButton>
                            ))}
                        </div>
                    </div>

                    {formError && (
                        <div role="alert"><Callout variant="danger" title={formError} /></div>
                    )}

                    <p className="gr-note">
                        關於登錄內容的處理方式，請參閱<a href="/privacy-policy" target="_blank" rel="noopener">隱私權政策</a>。
                    </p>

                    <div className="gr-cta" data-mw-actionbar="">
                        <BoxButton type="submit" size="large" fullWidth loading={sending} disabled={preparing || carPreparing || inviteState === 'checking'}>
                            登錄
                        </BoxButton>
                    </div>
                </form>

                <AlertDialog
                    open={missing.length > 0}
                    title="有項目尚未填寫"
                    description={(
                        <>
                            請填寫以下項目。
                            {missing.map((label) => (<span key={label}><br />・{label}</span>))}
                        </>
                    )}
                    primaryLabel="前往填寫"
                    onPrimaryAction={closeMissing}
                    onClose={closeMissing}
                />

                <ActionSheet
                    open={sheetOpen}
                    onClose={() => setSheetOpen(false)}
                    title="個人照片"
                    actions={[
                        { label: '以相機拍攝', onClick: () => cameraRef.current?.click() },
                        { label: '從相簿選擇', onClick: () => albumRef.current?.click() },
                        ...(preview ? [{ label: '刪除照片', destructive: true, onClick: () => { setPhoto(null); setPreview(''); } }] : []),
                    ]}
                />
            </div>
        </div>
    );
}
