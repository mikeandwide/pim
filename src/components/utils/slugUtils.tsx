/**
 * Utility functions for generating URL-friendly slugs from category names
 */

/**
 * Converts a category name to a URL-friendly slug
 * @param name - The category name to convert
 * @returns A URL-friendly slug
 */
export function generateCategorySlug(name: string): string {
  if (!name || typeof name !== 'string') {
    return '';
  }

  return name
    .trim()                           // Remove leading/trailing whitespace
    .toLowerCase()                    // Convert to lowercase
    .replace(/[^\w\s-]/g, '')        // Remove special characters except spaces and hyphens
    .replace(/[\s_]+/g, '-')         // Replace spaces and underscores with hyphens
    .replace(/-+/g, '-')             // Replace multiple hyphens with single hyphen
    .replace(/^-+|-+$/g, '');        // Remove leading/trailing hyphens
}

/**
 * Generates a full category URL from a category name
 * @param name - The category name
 * @param baseUrl - The base URL (optional, defaults to the standard base)
 * @returns The complete category URL
 */
export function generateCategoryUrl(name: string, baseUrl: string = 'https://mikeandwide.com/ols/categories/'): string {
  const slug = generateCategorySlug(name);
  return slug ? `${baseUrl}${slug}` : baseUrl;
}

/**
 * Validates if a slug is URL-friendly
 * @param slug - The slug to validate
 * @returns boolean indicating if the slug is valid
 */
export function isValidSlug(slug: string): boolean {
  if (!slug || typeof slug !== 'string') {
    return false;
  }
  
  // Check if slug contains only valid characters
  const validSlugRegex = /^[a-z0-9-]+$/;
  return validSlugRegex.test(slug) && 
         !slug.startsWith('-') && 
         !slug.endsWith('-') && 
         !slug.includes('--');
}

/**
 * Sanitizes a manually entered slug
 * @param slug - The manually entered slug
 * @returns A sanitized version of the slug
 */
export function sanitizeSlug(slug: string): string {
  if (!slug || typeof slug !== 'string') {
    return '';
  }

  return slug
    .trim()
    .toLowerCase()
    .replace(/[^\w-]/g, '')          // Remove all characters except letters, numbers, and hyphens
    .replace(/-+/g, '-')             // Replace multiple hyphens with single hyphen
    .replace(/^-+|-+$/g, '');        // Remove leading/trailing hyphens
}

/**
 * Gets a preview of how a category name will look as a slug
 * @param name - The category name
 * @returns Object with the slug and full URL
 */
export function getCategoryUrlPreview(name: string): { slug: string; fullUrl: string } {
  const slug = generateCategorySlug(name);
  const fullUrl = generateCategoryUrl(name);
  
  return { slug, fullUrl };
}