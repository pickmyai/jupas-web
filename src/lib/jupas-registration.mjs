// Official JUPAS 2027 application period and fee; all boundaries are Hong Kong time.
export const registrationDates = Object.freeze({
    regularOpens: Date.parse('2026-10-07T09:00:00+08:00'),
    regularEnds: Date.parse('2026-12-02T17:00:00+08:00'),
    lateOpens: Date.parse('2026-12-04T09:00:00+08:00'),
    lateEnds: Date.parse('2027-01-13T17:00:00+08:00'),
});

export function registrationState(now) {
    const { regularOpens, regularEnds, lateOpens, lateEnds } = registrationDates;
    if (!Number.isFinite(now) || now < regularOpens || now >= lateEnds) return 'reference';
    if (now < regularEnds) return 'regular';
    if (now < lateOpens) return 'gap';
    return 'late';
}
