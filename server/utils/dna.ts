import { createHash } from "crypto";

/**
 * Base32 encoder for DNA ID generation
 */
function base32_6(bytes: Buffer): string {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  let result = "";
  let bits = 0;
  let value = 0;
  
  for (const byte of bytes) {
    value = (value << 8) | byte;
    bits += 8;
    
    while (bits >= 5) {
      result += alphabet[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  
  if (bits > 0) {
    result += alphabet[(value << (5 - bits)) & 31];
  }
  
  return result.substring(0, 6);
}

/**
 * Generate a unique Property DNA ID
 * Format: PDNA-{country}-{municipality}-{parcel}-[{unit}-]{year}-{hash}
 */
export function makeDnaId(
  country: string,
  municipality: string,
  parcel: string,
  unit?: string,
  deed?: string
): string {
  // Create seed from property identifiers
  const identifiers = [country, municipality, parcel, unit || '', deed || ''];
  const seed = identifiers.join('|');
  
  // Generate 6-character hash from seed
  const hash = createHash('sha256').update(seed).digest();
  const shortHash = base32_6(hash);
  
  // Get current year
  const year = new Date().getFullYear();
  
  // Build DNA ID parts
  const parts = ['PDNA', country.toUpperCase(), municipality.toUpperCase(), parcel.toUpperCase()];
  
  // Add unit if provided
  if (unit && unit.trim()) {
    parts.push(unit.toUpperCase());
  }
  
  // Add year and hash
  parts.push(year.toString(), shortHash);
  
  return parts.join('-');
}

/**
 * Validate DNA ID format
 */
export function validateDnaId(dnaId: string): boolean {
  const pattern = /^PDNA-[A-Z]{2,3}-[A-Z0-9]+(-[A-Z0-9]+)*-\d{4}-[A-Z0-9]{6}$/;
  return pattern.test(dnaId);
}

/**
 * Parse DNA ID into components
 */
export function parseDnaId(dnaId: string): {
  country: string;
  municipality: string;
  parcel: string;
  unit?: string;
  year: string;
  hash: string;
} | null {
  if (!validateDnaId(dnaId)) {
    return null;
  }
  
  const parts = dnaId.split('-');
  if (parts.length < 6) {
    return null;
  }
  
  // Remove 'PDNA' prefix
  parts.shift();
  
  // Extract hash (last part)
  const hash = parts.pop()!;
  
  // Extract year (second to last part)
  const year = parts.pop()!;
  
  // Extract country (first part)
  const country = parts.shift()!;
  
  // Extract municipality (second part)  
  const municipality = parts.shift()!;
  
  // Extract parcel (third part)
  const parcel = parts.shift()!;
  
  // Remaining parts are unit (if any)
  const unit = parts.length > 0 ? parts.join('-') : undefined;
  
  return {
    country,
    municipality,
    parcel,
    unit,
    year,
    hash,
  };
}
