import { useEffect, useState } from 'react';
import { registrationDates, registrationState } from '../lib/jupas-registration.mjs';

const copy = {
    'zh-HK': {
        label: '2027 JUPAS 報名',
        regular: '正式申請及付款：12 月 2 日下午 5 時截止（香港時間）。',
        gap: '正式報名已截止；逾期申請於 12 月 4 日上午 9 時開始（香港時間）。',
        late: '逾期申請及付款：2027 年 1 月 13 日下午 5 時截止（香港時間）。',
        apply: '前往 JUPAS 官方申請指引',
        details: '查看逾期申請安排',
        dates: '查看完整時間表',
    },
    'zh-CN': {
        label: '2027 JUPAS 报名',
        regular: '正常申请及付款：12 月 2 日下午 5 时截止（香港时间）。',
        gap: '正常报名已截止；逾期申请于 12 月 4 日上午 9 时开始（香港时间）。',
        late: '逾期申请及付款：2027 年 1 月 13 日下午 5 时截止（香港时间）。',
        apply: '前往 JUPAS 官方申请指引',
        details: '查看逾期申请安排',
        dates: '查看完整时间表',
    },
    en: {
        label: '2027 JUPAS applications',
        regular: 'Apply and pay by 5 pm on 2 December (Hong Kong time).',
        gap: 'Regular applications have closed. Late applications open at 9 am on 4 December (Hong Kong time).',
        late: 'Apply late and pay by 5 pm on 13 January 2027 (Hong Kong time).',
        apply: 'Official JUPAS application guide',
        details: 'See late application arrangements',
        dates: 'See the full schedule',
    },
};

const officialProcedure = (lang, section) =>
    `https://www.jupas.edu.hk/${lang}/application-procedures/application-other-submission-deadline/${section}/`;

export default function JupasRegistrationNotice({ lang = 'zh-HK', placement }) {
    // Static HTML is deliberately evergreen. Otherwise a cached build can
    // continue advertising an expired deadline or unopened application window.
    const [phase, setPhase] = useState('reference');
    useEffect(() => {
        let timer;
        function refresh() {
            clearTimeout(timer);
            const now = Date.now();
            setPhase(registrationState(now));
            const next = Object.values(registrationDates).find(time => time > now);
            if (next) timer = setTimeout(refresh, Math.min(next - now, 2_147_000_000));
        }
        refresh();
        window.addEventListener('pageshow', refresh);
        document.addEventListener('visibilitychange', refresh);
        return () => {
            clearTimeout(timer);
            window.removeEventListener('pageshow', refresh);
            document.removeEventListener('visibilitychange', refresh);
        };
    }, []);

    const t = copy[lang] ?? copy.en;
    const officialLang = lang === 'en' ? 'en' : 'tc';
    const applicationOpen = phase === 'regular' || phase === 'late';
    const officialHref = phase === 'gap'
        ? officialProcedure(officialLang, 'application-period-and-fee')
        : officialProcedure(officialLang, 'application-key-dates-and-deadlines');

    return (
        <aside aria-label={t.label} data-jupas-notice={placement} data-registration-phase={phase}
            className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-slate-800">
            <p className="m-0"><strong>{t.label}</strong>{phase !== 'reference' && <>{lang === 'en' ? ': ' : '：'}{t[phase]}</>}</p>
            <div className="mt-1 flex flex-wrap items-center gap-x-5">
                {phase !== 'reference' && (
                    <a className="inline-flex min-h-[44px] items-center font-semibold text-amber-900 underline"
                        href={officialHref} rel="external" data-jupas-action={applicationOpen ? 'official-application' : 'late-application-info'}>
                        {applicationOpen ? t.apply : t.details}
                    </a>
                )}
                <a className="inline-flex min-h-[44px] items-center text-slate-700 underline" href="/jupas-key-dates/"
                    hrefLang="zh-HK" data-jupas-action="schedule">{t.dates}</a>
            </div>
        </aside>
    );
}
