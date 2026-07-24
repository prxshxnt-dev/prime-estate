import { getAppearance } from '@/lib/queries/settings';
/** Injects appearance-driven CSS variables so admin theme changes go live. */
export async function ThemeStyle() {
  const a = await getAppearance();
  const css = `:root{--accent:${a.theme.accent};} .dark{--accent:${a.theme.accent};}`;
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}
