import type { StrapiApp } from '@strapi/strapi/admin';

function SpeedSliderIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 8h12M6 8a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default {
  config: {
    locales: [],
  },
  register(app: StrapiApp) {
    app.customFields.register({
      name: 'speed-slider',
      type: 'integer',
      intlLabel: {
        id: 'global.speed-slider.label',
        defaultMessage: 'Animation Speed Slider',
      },
      intlDescription: {
        id: 'global.speed-slider.description',
        defaultMessage:
          'Slide to adjust animation speed in seconds (lower is faster).',
      },
      icon: SpeedSliderIcon,
      components: {
        Input: async () => import('./components/SpeedSliderInput'),
      },
      options: {
        base: [
          {
            sectionTitle: {
              id: 'global.speed-slider.range.section',
              defaultMessage: 'Slider Range',
            },
            items: [
              {
                name: 'min',
                type: 'number',
                defaultValue: 4,
                intlLabel: {
                  id: 'global.speed-slider.min.label',
                  defaultMessage: 'Minimum seconds (fastest)',
                },
                description: {
                  id: 'global.speed-slider.min.description',
                  defaultMessage: 'Fastest duration in seconds.',
                },
              },
              {
                name: 'max',
                type: 'number',
                defaultValue: 120,
                intlLabel: {
                  id: 'global.speed-slider.max.label',
                  defaultMessage: 'Maximum seconds (slowest)',
                },
                description: {
                  id: 'global.speed-slider.max.description',
                  defaultMessage: 'Slowest duration in seconds.',
                },
              },
            ],
          },
        ],
        advanced: [
          {
            sectionTitle: {
              id: 'global.settings',
              defaultMessage: 'Settings',
            },
            items: [
              {
                name: 'required',
                type: 'checkbox',
                intlLabel: {
                  id: 'global.speed-slider.required.label',
                  defaultMessage: 'Required field',
                },
                description: {
                  id: 'global.speed-slider.required.description',
                  defaultMessage:
                    "You won't be able to create an entry if this field is empty",
                },
              },
            ],
          },
        ],
      },
    });
  },
  bootstrap() {
    if (typeof window === 'undefined') return;

    const applySeoManagerView = async () => {
      try {
        const token =
          window.sessionStorage.getItem('jwtToken') ||
          window.localStorage.getItem('jwtToken');
        if (!token) return;
        const cleanToken = token.replace(/^"|"$/g, '');
        const res = await fetch('/admin/users/me', {
          headers: { Authorization: `Bearer ${cleanToken}` },
        });
        if (!res.ok) return;
        const json = (await res.json()) as {
          data?: { roles?: Array<{ name?: string; code?: string }> };
        };
        const roles = json?.data?.roles ?? [];
        const isSuperAdmin = roles.some(
          (r) => r.code === 'strapi-super-admin' || r.name?.toLowerCase() === 'super admin'
        );
        const isSeoManager =
          !isSuperAdmin &&
          roles.some(
            (r) =>
              r.code === 'seo-manager' ||
              r.name?.toLowerCase().trim() === 'seo manager'
          );
        if (!isSeoManager) return;

        // Hide all Content Manager form fields except the `seo` component section
        const hideNonSeoFields = () => {
          if (!window.location.pathname.includes('/content-manager/')) return;
          const form = document.querySelector('main form');
          if (!form) return;
          const seoInput = form.querySelector('[name^="seo."]');
          if (!seoInput) return;

          // Walk up from `seoInput` to find its direct child container inside the form grid
          let seoBlock: HTMLElement | null = seoInput as HTMLElement;
          while (seoBlock && seoBlock.parentElement && !seoBlock.parentElement.matches('form')) {
            if (seoBlock.parentElement.children.length > 3) {
              break;
            }
            seoBlock = seoBlock.parentElement;
          }
          if (!seoBlock || !seoBlock.parentElement) return;

          Array.from(seoBlock.parentElement.children).forEach((child) => {
            const el = child as HTMLElement;
            if (el !== seoBlock && !el.contains(seoBlock)) {
              el.style.display = 'none';
            }
          });
        };

        const observer = new MutationObserver(() => hideNonSeoFields());
        observer.observe(document.body, { childList: true, subtree: true });
        hideNonSeoFields();
      } catch {
        // Ignore if user is not logged in yet
      }
    };

    void applySeoManagerView();
  },
};
