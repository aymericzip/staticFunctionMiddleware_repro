/* AUTO-GENERATED – DO NOT EDIT */
/* REGENERATE USING `pnpm prepare` */
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join, dirname as pathDirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getPackageJsonPath, getProjectRequire } from '@intlayer/config/utils';
import type { LocalesValues } from '@intlayer/types/module_augmentation';

// Robustly resolve the base directory of the @intlayer/docs package in both
// bundled environments (Next.js) and standalone CLIs (MCP via npx).
const currentDir =
  typeof __dirname !== 'undefined'
    ? __dirname
    : pathDirname(fileURLToPath(import.meta.url));

let baseDir: string;
try {
  // Prefer resolving from the location of this file (works for CLIs).
  const projectRequire = getProjectRequire(currentDir);
  const docEntryPath = projectRequire.resolve('@intlayer/docs');
  baseDir = getPackageJsonPath(docEntryPath).baseDir;
} catch {
  try {
    // Fallback: resolve from the consumer project (works for apps/bundlers).
    const projectRequire = getProjectRequire();
    const docEntryPath = projectRequire.resolve('@intlayer/docs');
    baseDir = getPackageJsonPath(docEntryPath).baseDir;
  } catch {
    // Last resort: walk up from currentDir (useful when executed inside @intlayer/docs).
    baseDir = getPackageJsonPath(currentDir).baseDir;
  }
}

const readLocale = (
  relativeAfterLocale: string,
  locale: LocalesValues
): Promise<string> => {
  const target1 = join(
    baseDir,
    `./frequent_questions/${locale}/${relativeAfterLocale}`
  );
  if (existsSync(target1)) {
    return readFile(target1, 'utf8');
  }
  const target2 = join(
    baseDir,
    `./frequent_questions/en/${relativeAfterLocale}`
  );
  if (existsSync(target2)) {
    return readFile(target2, 'utf8');
  }

  return Promise.reject(
    new Error(
      `[docs] File not found: ${relativeAfterLocale} - locale: ${locale} - path: ${target1} - path: ${target2}`
    )
  );
};

export const frequentQuestionsEntry = {
  './frequent_questions/en/SSR_Next_no_[locale].md': {
    en: readLocale('SSR_Next_no_[locale].md', 'en'),
    fr: readLocale('SSR_Next_no_[locale].md', 'fr'),
  } as unknown as Record<LocalesValues, Promise<string>>,
  './frequent_questions/en/array_as_content_declaration.md': {
    en: readLocale('array_as_content_declaration.md', 'en'),
    fr: readLocale('array_as_content_declaration.md', 'fr'),
  } as unknown as Record<LocalesValues, Promise<string>>,
  './frequent_questions/en/build_dictionaries.md': {
    en: readLocale('build_dictionaries.md', 'en'),
    fr: readLocale('build_dictionaries.md', 'fr'),
  } as unknown as Record<LocalesValues, Promise<string>>,
  './frequent_questions/en/build_error_CI_CD.md': {
    en: readLocale('build_error_CI_CD.md', 'en'),
    fr: readLocale('build_error_CI_CD.md', 'fr'),
  } as unknown as Record<LocalesValues, Promise<string>>,
  './frequent_questions/en/bun_set_up.md': {
    en: readLocale('bun_set_up.md', 'en'),
    fr: readLocale('bun_set_up.md', 'fr'),
  } as unknown as Record<LocalesValues, Promise<string>>,
  './frequent_questions/en/customized_locale_list.md': {
    en: readLocale('customized_locale_list.md', 'en'),
    fr: readLocale('customized_locale_list.md', 'fr'),
  } as unknown as Record<LocalesValues, Promise<string>>,
  './frequent_questions/en/domain_routing.md': {
    en: readLocale('domain_routing.md', 'en'),
    fr: readLocale('domain_routing.md', 'fr'),
  } as unknown as Record<LocalesValues, Promise<string>>,
  './frequent_questions/en/error-vite-env-only.md': {
    en: readLocale('error-vite-env-only.md', 'en'),
    fr: readLocale('error-vite-env-only.md', 'fr'),
  } as unknown as Record<LocalesValues, Promise<string>>,
  './frequent_questions/en/esbuild_error.md': {
    en: readLocale('esbuild_error.md', 'en'),
    fr: readLocale('esbuild_error.md', 'fr'),
  } as unknown as Record<LocalesValues, Promise<string>>,
  './frequent_questions/en/get_locale_cookie.md': {
    en: readLocale('get_locale_cookie.md', 'en'),
    fr: readLocale('get_locale_cookie.md', 'fr'),
  } as unknown as Record<LocalesValues, Promise<string>>,
  './frequent_questions/en/intlayerNode.md': {
    en: readLocale('intlayerNode.md', 'en'),
    fr: readLocale('intlayerNode.md', 'fr'),
  } as unknown as Record<LocalesValues, Promise<string>>,
  './frequent_questions/en/intlayer_command_undefined.md': {
    en: readLocale('intlayer_command_undefined.md', 'en'),
    fr: readLocale('intlayer_command_undefined.md', 'fr'),
  } as unknown as Record<LocalesValues, Promise<string>>,
  './frequent_questions/en/locale_incorect_in_url.md': {
    en: readLocale('locale_incorect_in_url.md', 'en'),
    fr: readLocale('locale_incorect_in_url.md', 'fr'),
  } as unknown as Record<LocalesValues, Promise<string>>,
  './frequent_questions/en/package_version_error.md': {
    en: readLocale('package_version_error.md', 'en'),
    fr: readLocale('package_version_error.md', 'fr'),
  } as unknown as Record<LocalesValues, Promise<string>>,
  './frequent_questions/en/static_rendering.md': {
    en: readLocale('static_rendering.md', 'en'),
    fr: readLocale('static_rendering.md', 'fr'),
  } as unknown as Record<LocalesValues, Promise<string>>,
  './frequent_questions/en/translated_path_url.md': {
    en: readLocale('translated_path_url.md', 'en'),
    fr: readLocale('translated_path_url.md', 'fr'),
  } as unknown as Record<LocalesValues, Promise<string>>,
  './frequent_questions/en/unknown_command.md': {
    en: readLocale('unknown_command.md', 'en'),
    fr: readLocale('unknown_command.md', 'fr'),
  } as unknown as Record<LocalesValues, Promise<string>>,
} as const;
