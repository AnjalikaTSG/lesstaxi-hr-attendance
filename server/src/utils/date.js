const formatter = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Colombo' });

export const toWorkDate = (date) => formatter.format(date);
