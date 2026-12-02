// Case-insensitive search for lists filtered in the browser.
// A query that is a valid regular expression is used as one (e.g. `^orders\.`, `v[12]$`);
// any other query is plain text.
export const textMatcher = (query: string): ((value?: string) => boolean) => {
  const q = query.trim();
  if (!q) return () => true;
  try {
    const re = new RegExp(q, 'i');
    return (value) => !!value && re.test(value);
  } catch {
    const lower = q.toLowerCase();
    return (value) => !!value && value.toLowerCase().includes(lower);
  }
};
