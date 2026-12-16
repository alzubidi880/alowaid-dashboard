import { describe, expect, it } from 'vitest';
import { hashToPath, pathToHash } from '@/router';

describe('مزامنة المسار مع الرابط في وضع المعاينة', () => {
  it('يحوّل المسار إلى #name والعكس', () => {
    expect(pathToHash('/marketing')).toBe('marketing');
    expect(pathToHash('/')).toBe('');
    expect(hashToPath('#agents')).toBe('/agents');
    expect(hashToPath('')).toBe('/');
  });
  it('يرفض القيم غير الآمنة', () => {
    expect(hashToPath('#/x/y')).toBe('/');
    expect(hashToPath('#a=b')).toBe('/');
    expect(hashToPath('#<script>')).toBe('/');
  });
});
