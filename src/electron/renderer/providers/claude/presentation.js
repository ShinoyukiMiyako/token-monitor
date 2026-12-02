// @ts-check
'use strict';

(function expose(/** @type {any} */ root, factory) {
  const policy = factory();
  if (typeof module === 'object' && module.exports) module.exports = policy;
  if (root) (root.TokenMonitorProviderPresentationPolicies ||= {})['claude'] = policy;
})(typeof window !== 'undefined' ? window : null, function createPolicy() {
  /** @param {any} value */
  function normalizeId(value) { return String(value || '').trim().toLowerCase(); }

  return /** @satisfies {import('../../limits/presentationPolicies').PresentationPolicy} */ ({
    linked: source => source === 'web',
    // Without Session the Fable pool reaches the compact slots, and both pools
    // are weekly. Home backfills an empty label with the kind, which must fall
    // through to the localized name.
    compactWindowLabel: window => {
      if (normalizeId(window?.kind) !== 'weekly') return '';
      const label = String(window?.label || '').trim();
      return normalizeId(label) === 'weekly' ? '' : label;
    }
  });
});
