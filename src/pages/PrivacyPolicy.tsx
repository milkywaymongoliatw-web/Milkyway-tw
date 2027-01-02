import { useTranslation } from 'react-i18next';
import { SEO } from '../components/seo/SEO';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { InfoLayoutDesktop } from '../components/info/InfoLayoutDesktop';
import { InfoLayoutMobile } from '../components/info/InfoLayoutMobile';
import { LegalArticle, LegalDoc } from '../components/info/LegalDoc';

// プライバシーポリシー — legal text. Layout only: do not reword the articles below.
const PrivacyJa = () => (
    <>
        <p className="mw-legal__intro">
            Milkyway Mongolia（以下稱「公司」）依據個人資料保護法等相關法令，為保護使用者的個人資料，並迅速妥善處理相關申訴，特制定並公開以下隱私權政策。
        </p>

        <LegalArticle no="01" title="第1條 (個人資料的利用目的)">
            <p>
                公司基於以下目的處理個人資料。所處理的個人資料不會用於下列目的以外之用途；如利用目的有所變更，將採取另行取得同意等必要措施。
            </p>
            <ul className="mw-legal__plain">
                <li>
                    <strong>1. 會員註冊及管理</strong>
                    <ul className="mw-legal__plain mw-legal__sub">
                        <li>- 確認註冊會員的意願、提供會員制服務時的本人識別與驗證</li>
                        <li>- 維持與管理會員資格、防止服務遭不當使用</li>
                    </ul>
                </li>
                <li>
                    <strong>2. 提供服務</strong>
                    <ul className="mw-legal__plain mw-legal__sub">
                        <li>- 提供旅遊資訊、提供預約仲介服務</li>
                        <li>- 提供客製化服務、本人驗證</li>
                    </ul>
                </li>
                <li>
                    <strong>3. 處理申訴</strong>
                    <ul className="mw-legal__plain mw-legal__sub">
                        <li>- 確認申訴人身分、確認申訴事項、為調查事實而聯絡及通知</li>
                        <li>- 通知處理結果</li>
                    </ul>
                </li>
            </ul>
        </LegalArticle>

        <LegalArticle no="02" title="第2條 (處理的個人資料項目)">
            <p>公司處理以下個人資料項目。</p>
            <ul className="mw-legal__plain">
                <li>
                    <strong>1. 必要項目</strong><br />
                    - Google 帳號資訊：姓名、電子郵件、個人頭像
                </li>
                <li>
                    <strong>2. 自動蒐集項目</strong><br />
                    - 服務使用紀錄、存取紀錄、Cookie、存取 IP 資訊
                </li>
            </ul>
        </LegalArticle>

        <LegalArticle no="03" title="第3條 (個人資料的處理及保存期間)">
            <p>
                1. 公司於法令規定的個人資料保存與利用期間內，或向當事人蒐集個人資料時經同意的保存與利用期間內，處理並保存個人資料。
            </p>
            <p>
                2. 各項個人資料的處理及保存期間如下：
            </p>
            <ul>
                <li>會員註冊及管理：至會員退出時為止</li>
                <li>但因違反相關法令而正在進行偵查或調查等時，至該偵查或調查結束為止</li>
            </ul>
            <p>3. 依相關法令保存：</p>
            <ul>
                <li>契約或撤回申請等相關紀錄：5年（電子商務交易法）</li>
                <li>付款及商品等供給相關紀錄：5年（電子商務交易法）</li>
                <li>消費者申訴或爭議處理相關紀錄：3年（電子商務交易法）</li>
            </ul>
        </LegalArticle>

        <LegalArticle no="04" title="第4條 (向第三方提供個人資料)">
            <p>
                公司原則上僅於第1條（個人資料的利用目的）所載範圍內處理使用者的個人資料，未經使用者事先同意，不會超出原定範圍處理或提供給第三方。
            </p>
            <p>但下列情況除外：</p>
            <ol>
                <li>使用者已事先同意時</li>
                <li>依法令規定，或基於偵查目的，偵查機關依法令所定程序與方法提出要求時</li>
            </ol>
        </LegalArticle>

        <LegalArticle no="05" title="第5條 (個人資料處理的委託)">
            <p>為使個人資料業務順利進行，公司將個人資料處理業務委託如下：</p>
            <ul className="mw-legal__plain">
                <li>
                    <strong>1. 提供雲端服務</strong>
                    <ul className="mw-legal__plain mw-legal__sub">
                        <li>- 受託業者：Cloudflare, Inc.</li>
                        <li>- 委託業務內容：伺服器代管及資料儲存</li>
                        <li>- 保存及利用期間：至會員退出或委託契約終止時為止</li>
                    </ul>
                </li>
            </ul>
        </LegalArticle>

        <LegalArticle no="06" title="第6條 (當事人的權利、義務及行使方式)">
            <p>1. 當事人得隨時向公司行使下列各項個人資料保護相關權利：</p>
            <ul>
                <li>要求查閱個人資料</li>
                <li>有錯誤等情形時要求更正</li>
                <li>要求刪除</li>
                <li>要求停止處理</li>
            </ul>
            <p>2. 權利得以書面、電話、電子郵件等方式向公司行使，公司將立即採取相應措施。</p>
            <p>3. 當事人要求更正或刪除個人資料的錯誤等內容時，公司於完成更正或刪除前，不會利用或提供該個人資料。</p>
        </LegalArticle>

        <LegalArticle no="07" title="第7條 (個人資料的銷毀)">
            <p>1. 個人資料因保存期間屆滿、利用目的達成等而不再需要時，公司將立即銷毀該個人資料。</p>
            <p>2. 銷毀程序及方法：</p>
            <ul>
                <li>銷毀程序：不再需要的個人資料將移至另外的資料庫，依內部方針及相關法令保存一定期間後銷毀。</li>
                <li>銷毀方法：電子檔案形式的資訊，將採用無法還原紀錄的技術方法銷毀。</li>
            </ul>
        </LegalArticle>

        <LegalArticle no="08" title="第8條 (確保個人資料安全的措施)">
            <p>公司採取以下措施，以確保個人資料的安全：</p>
            <ol>
                <li><strong>管理措施：</strong>制定並執行內部管理計畫、定期員工教育訓練</li>
                <li><strong>技術措施：</strong>管理個人資料處理系統等的存取權限、設置存取控制系統、加密固有識別資訊等、安裝安全防護程式</li>
                <li><strong>實體措施：</strong>管制機房、資料保管室等的進出</li>
            </ol>
        </LegalArticle>

        <LegalArticle no="09" title="第9條 (個人資料自動蒐集裝置的設置、運用及拒絕相關事項)">
            <p>1. 為向使用者提供個別客製化服務，公司使用會儲存使用資訊並隨時讀取的「Cookie（cookie）」。</p>
            <p>2. Cookie 是用於營運網站的伺服器傳送至使用者電腦瀏覽器的少量資訊，有時也會儲存在使用者電腦的硬碟中。</p>
            <p>3. Cookie 的設置、運用及拒絕：</p>
            <ul>
                <li>您可以透過網頁瀏覽器上方的工具 ＞ 網際網路選項 ＞ 隱私權選單中的選項設定，拒絕儲存 Cookie。</li>
                <li>若拒絕儲存 Cookie，可能難以使用客製化服務。</li>
            </ul>
        </LegalArticle>

        <LegalArticle no="10" title="第10條 (個人資料保護負責人)">
            <p>
                公司為統籌並負責個人資料處理相關業務，以及處理當事人的相關申訴與損害救濟等，指定以下個人資料保護負責人。
            </p>
            <div className="mw-legal__box">
                <p className="mw-legal__label">▶ 個人資料保護負責人</p>
                <ul className="mw-legal__plain">
                    <li>- 姓名：Chu Sujeong</li>
                    <li>- 職稱：旅遊規劃師</li>
                    <li>- 聯絡方式：<a href="mailto:milkywaymongoliatw@gmail.com">milkywaymongoliatw@gmail.com</a></li>
                </ul>
                <p className="mw-legal__note">※ 將為您轉接至個人資料保護負責部門。</p>
            </div>
        </LegalArticle>

        <LegalArticle no="11" title="第11條 (隱私權政策的變更)">
            <p>
                本隱私權政策自2026年1月23日起適用。若依法令及方針而有新增、刪除或修正，將於變更事項施行7天前透過公告通知。
            </p>
        </LegalArticle>

        <LegalArticle no="12" title="第12條 (權益受侵害的救濟方式)">
            <p>當事人可就個人資料遭侵害的損害救濟、諮詢等事宜，向以下機構洽詢。（※均為韓國機構）</p>

            <div className="mw-legal__cols">
                <div className="mw-legal__box">
                    <p className="mw-legal__label">▶ 個人資料侵害申報中心（韓國網際網路振興院 營運）</p>
                    <ul className="mw-legal__plain">
                        <li>- 主管業務：受理個人資料侵害事實申報、諮詢申請</li>
                        <li>- 網站：<a href="https://privacy.kisa.or.kr" target="_blank" rel="noopener noreferrer">privacy.kisa.or.kr</a></li>
                        <li>- 電話：（免區碼）118</li>
                    </ul>
                </div>
                <div className="mw-legal__box">
                    <p className="mw-legal__label">▶ 個人資料爭議調解委員會</p>
                    <ul className="mw-legal__plain">
                        <li>- 主管業務：受理個人資料爭議調解申請、集體爭議調解（民事解決）</li>
                        <li>- 網站：<a href="https://www.kopico.go.kr" target="_blank" rel="noopener noreferrer">www.kopico.go.kr</a></li>
                        <li>- 電話：（免區碼）1833-6972</li>
                    </ul>
                </div>
            </div>
        </LegalArticle>

        <div className="mw-legal__box">
            <p className="mw-legal__label">附則</p>
            <p>本政策自2026年1月23日起施行。</p>
        </div>
    </>
);

// Korean text, shown only when the UI language is not Japanese.
const PrivacyKo = () => (
    <>
        <p className="mw-legal__intro">
            몽골리아 은하수(이하 "회사")는 개인정보 보호법 등 관련 법령에 따라 이용자의 개인정보를 보호하고,
            이와 관련한 고충을 신속하고 원활하게 처리할 수 있도록 다음과 같이 개인정보처리방침을 수립·공개합니다.
        </p>

        <LegalArticle no="01" title="제1조 (개인정보의 처리 목적)">
            <p>
                회사는 다음의 목적을 위하여 개인정보를 처리합니다. 처리하고 있는 개인정보는 다음의 목적 이외의 용도로는 이용되지 않으며,
                이용 목적이 변경되는 경우에는 별도의 동의를 받는 등 필요한 조치를 이행할 예정입니다.
            </p>
            <ul className="mw-legal__plain">
                <li>
                    <strong>1. 회원 가입 및 관리</strong>
                    <ul className="mw-legal__plain mw-legal__sub">
                        <li>- 회원 가입의사 확인, 회원제 서비스 제공에 따른 본인 식별·인증</li>
                        <li>- 회원자격 유지·관리, 서비스 부정이용 방지</li>
                    </ul>
                </li>
                <li>
                    <strong>2. 서비스 제공</strong>
                    <ul className="mw-legal__plain mw-legal__sub">
                        <li>- 여행 정보 제공, 예약 중개 서비스 제공</li>
                        <li>- 맞춤형 서비스 제공, 본인인증</li>
                    </ul>
                </li>
                <li>
                    <strong>3. 고충처리</strong>
                    <ul className="mw-legal__plain mw-legal__sub">
                        <li>- 민원인의 신원 확인, 민원사항 확인, 사실조사를 위한 연락·통지</li>
                        <li>- 처리결과 통보</li>
                    </ul>
                </li>
            </ul>
        </LegalArticle>

        <LegalArticle no="02" title="제2조 (처리하는 개인정보의 항목)">
            <p>회사는 다음의 개인정보 항목을 처리하고 있습니다.</p>
            <ul className="mw-legal__plain">
                <li>
                    <strong>1. 필수항목</strong><br />
                    - Google 계정 정보: 이름, 이메일 주소, 프로필 사진
                </li>
                <li>
                    <strong>2. 자동 수집 항목</strong><br />
                    - 서비스 이용기록, 접속 로그, 쿠키, 접속 IP 정보
                </li>
            </ul>
        </LegalArticle>

        <LegalArticle no="03" title="제3조 (개인정보의 처리 및 보유기간)">
            <p>
                1. 회사는 법령에 따른 개인정보 보유·이용기간 또는 정보주체로부터 개인정보를 수집 시에 동의받은 개인정보 보유·이용기간 내에서 개인정보를 처리·보유합니다.
            </p>
            <p>
                2. 각각의 개인정보 처리 및 보유 기간은 다음과 같습니다:
            </p>
            <ul>
                <li>회원 가입 및 관리: 회원 탈퇴 시까지</li>
                <li>단, 관계 법령 위반에 따른 수사·조사 등이 진행중인 경우에는 해당 수사·조사 종료 시까지</li>
            </ul>
            <p>3. 관계 법령에 따른 보존:</p>
            <ul>
                <li>계약 또는 청약철회 등에 관한 기록: 5년 (전자상거래법)</li>
                <li>대금결제 및 재화 등의 공급에 관한 기록: 5년 (전자상거래법)</li>
                <li>소비자의 불만 또는 분쟁처리에 관한 기록: 3년 (전자상거래법)</li>
            </ul>
        </LegalArticle>

        <LegalArticle no="04" title="제4조 (개인정보의 제3자 제공)">
            <p>
                회사는 원칙적으로 이용자의 개인정보를 제1조(개인정보의 처리 목적)에서 명시한 범위 내에서만 처리하며,
                이용자의 사전 동의 없이는 본래의 범위를 초과하여 처리하거나 제3자에게 제공하지 않습니다.
            </p>
            <p>단, 다음의 경우에는 예외로 합니다:</p>
            <ol>
                <li>이용자가 사전에 동의한 경우</li>
                <li>법령의 규정에 의거하거나, 수사 목적으로 법령에 정해진 절차와 방법에 따라 수사기관의 요구가 있는 경우</li>
            </ol>
        </LegalArticle>

        <LegalArticle no="05" title="제5조 (개인정보처리의 위탁)">
            <p>회사는 원활한 개인정보 업무처리를 위하여 다음과 같이 개인정보 처리업무를 위탁하고 있습니다:</p>
            <ul className="mw-legal__plain">
                <li>
                    <strong>1. 클라우드 서비스 제공</strong>
                    <ul className="mw-legal__plain mw-legal__sub">
                        <li>- 수탁업체: Cloudflare, Inc.</li>
                        <li>- 위탁업무 내용: 서버 호스팅 및 데이터 저장</li>
                        <li>- 보유 및 이용기간: 회원 탈퇴 시 또는 위탁계약 종료 시까지</li>
                    </ul>
                </li>
            </ul>
        </LegalArticle>

        <LegalArticle no="06" title="제6조 (정보주체의 권리·의무 및 행사방법)">
            <p>1. 정보주체는 회사에 대해 언제든지 다음 각 호의 개인정보 보호 관련 권리를 행사할 수 있습니다:</p>
            <ul>
                <li>개인정보 열람 요구</li>
                <li>오류 등이 있을 경우 정정 요구</li>
                <li>삭제 요구</li>
                <li>처리정지 요구</li>
            </ul>
            <p>2. 권리 행사는 회사에 대해 서면, 전화, 전자우편 등을 통하여 하실 수 있으며, 회사는 이에 대해 지체없이 조치하겠습니다.</p>
            <p>3. 정보주체가 개인정보의 오류 등에 대한 정정 또는 삭제를 요구한 경우에는 회사는 정정 또는 삭제를 완료할 때까지 당해 개인정보를 이용하거나 제공하지 않습니다.</p>
        </LegalArticle>

        <LegalArticle no="07" title="제7조 (개인정보의 파기)">
            <p>1. 회사는 개인정보 보유기간의 경과, 처리목적 달성 등 개인정보가 불필요하게 되었을 때에는 지체없이 해당 개인정보를 파기합니다.</p>
            <p>2. 파기 절차 및 방법:</p>
            <ul>
                <li>파기절차: 불필요하게 된 개인정보는 별도의 DB로 옮겨져 내부 방침 및 관련 법령에 따라 일정기간 저장된 후 파기됩니다.</li>
                <li>파기방법: 전자적 파일 형태의 정보는 기록을 재생할 수 없는 기술적 방법을 사용합니다.</li>
            </ul>
        </LegalArticle>

        <LegalArticle no="08" title="제8조 (개인정보의 안전성 확보조치)">
            <p>회사는 개인정보의 안전성 확보를 위해 다음과 같은 조치를 취하고 있습니다:</p>
            <ol>
                <li><strong>관리적 조치:</strong> 내부관리계획 수립·시행, 정기적 직원 교육</li>
                <li><strong>기술적 조치:</strong> 개인정보처리시스템 등의 접근권한 관리, 접근통제시스템 설치, 고유식별정보 등의 암호화, 보안프로그램 설치</li>
                <li><strong>물리적 조치:</strong> 전산실, 자료보관실 등의 접근통제</li>
            </ol>
        </LegalArticle>

        <LegalArticle no="09" title="제9조 (개인정보 자동 수집 장치의 설치·운영 및 거부에 관한 사항)">
            <p>1. 회사는 이용자에게 개별적인 맞춤서비스를 제공하기 위해 이용정보를 저장하고 수시로 불러오는 '쿠키(cookie)'를 사용합니다.</p>
            <p>2. 쿠키는 웹사이트를 운영하는데 이용되는 서버가 이용자의 컴퓨터 브라우저에게 보내는 소량의 정보이며 이용자의 PC 컴퓨터내의 하드디스크에 저장되기도 합니다.</p>
            <p>3. 쿠키 설치·운영 및 거부:</p>
            <ul>
                <li>웹브라우저 상단의 도구 &gt; 인터넷 옵션 &gt; 개인정보 메뉴의 옵션 설정을 통해 쿠키 저장을 거부할 수 있습니다.</li>
                <li>쿠키 저장을 거부할 경우 맞춤형 서비스 이용에 어려움이 발생할 수 있습니다.</li>
            </ul>
        </LegalArticle>

        <LegalArticle no="10" title="제10조 (개인정보 보호책임자)">
            <p>
                회사는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보 처리와 관련한 정보주체의 불만처리 및 피해구제 등을 위하여 아래와 같이 개인정보 보호책임자를 지정하고 있습니다.
            </p>
            <div className="mw-legal__box">
                <p className="mw-legal__label">▶ 개인정보 보호책임자</p>
                <ul className="mw-legal__plain">
                    <li>- 성명: 주수정</li>
                    <li>- 직책: 여행 플래너</li>
                    <li>- 연락처: <a href="mailto:milkywaymongoliatw@gmail.com">milkywaymongoliatw@gmail.com</a></li>
                </ul>
                <p className="mw-legal__note">※ 개인정보 보호 담당부서로 연결됩니다.</p>
            </div>
        </LegalArticle>

        <LegalArticle no="11" title="제11조 (개인정보 처리방침의 변경)">
            <p>
                이 개인정보 처리방침은 2026년 1월 23일부터 적용되며, 법령 및 방침에 따른 변경내용의 추가, 삭제 및 정정이 있는 경우에는 변경사항의 시행 7일 전부터 공지사항을 통하여 고지할 것입니다.
            </p>
        </LegalArticle>

        <LegalArticle no="12" title="제12조 (권익침해 구제방법)">
            <p>정보주체는 아래의 기관에 대해 개인정보 침해에 대한 피해구제, 상담 등을 문의하실 수 있습니다.</p>

            <div className="mw-legal__cols">
                <div className="mw-legal__box">
                    <p className="mw-legal__label">▶ 개인정보 침해신고센터 (한국인터넷진흥원 운영)</p>
                    <ul className="mw-legal__plain">
                        <li>- 소관업무: 개인정보 침해사실 신고, 상담 신청</li>
                        <li>- 홈페이지: <a href="https://privacy.kisa.or.kr" target="_blank" rel="noopener noreferrer">privacy.kisa.or.kr</a></li>
                        <li>- 전화: (국번없이) 118</li>
                        <li>- 주소: (05717) 서울시 송파구 중대로 135 한국인터넷진흥원 개인정보침해신고센터</li>
                    </ul>
                </div>
                <div className="mw-legal__box">
                    <p className="mw-legal__label">▶ 개인정보 분쟁조정위원회</p>
                    <ul className="mw-legal__plain">
                        <li>- 소관업무: 개인정보 분쟁조정신청, 집단분쟁조정 (민사적 해결)</li>
                        <li>- 홈페이지: <a href="https://www.kopico.go.kr" target="_blank" rel="noopener noreferrer">www.kopico.go.kr</a></li>
                        <li>- 전화: (국번없이) 1833-6972</li>
                        <li>- 주소: (03171) 서울특별시 종로구 세종대로 209 정부서울청사 4층</li>
                    </ul>
                </div>
            </div>
        </LegalArticle>

        <div className="mw-legal__box">
            <p className="mw-legal__label">부칙</p>
            <p>본 방침은 2026년 1월 23일부터 시행됩니다.</p>
        </div>
    </>
);

export const PrivacyPolicy = () => {
    const { i18n } = useTranslation();
    const isDesktop = useIsDesktop();
    const isJapanese = i18n.language === 'ja' || i18n.language === 'zh-TW';

    const seo = isJapanese ? (
        <SEO
            title="隱私權政策"
            description="Milkyway Mongolia的隱私權政策（個人資料保護方針）。"
        />
    ) : (
        <SEO
            title="개인정보처리방침"
            description="몽골리아 은하수의 개인정보처리방침입니다."
        />
    );

    const doc = (
        <LegalDoc
            compact={!isDesktop}
            effective={isJapanese ? '施行日期：2026年1月23日' : '시행일: 2026년 1월 23일'}
        >
            {isJapanese ? <PrivacyJa /> : <PrivacyKo />}
        </LegalDoc>
    );

    if (isDesktop) {
        return (
            <>
                {seo}
                <InfoLayoutDesktop page="privacyDoc">{doc}</InfoLayoutDesktop>
            </>
        );
    }

    return (
        <>
            {seo}
            <InfoLayoutMobile page="privacyDoc">{doc}</InfoLayoutMobile>
        </>
    );
};

export default PrivacyPolicy;
