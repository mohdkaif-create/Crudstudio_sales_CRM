const TZ = process.env.APP_TIMEZONE || 'Asia/Kolkata';
/** Today's date as YYYY-MM-DD in the company's timezone. */
export const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
