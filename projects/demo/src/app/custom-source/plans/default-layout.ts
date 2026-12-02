import { PageItem, type IPageItem } from 'ngx-page-builder/core';

const PlanTitle: IPageItem = {
  id: 'ppr-kicker',
  tag: 'span',
  canHaveChild: false,
  content: 'Pricing',
  classList: ['blk-ppr-kicker'],
  css: {
    base: 'color:var(--brand,#5b5bf0);font-size:14px;font-weight:800;',
  },
  children: [],
};

const PlanSubTitle: IPageItem = {
  id: 'ppr-title',
  tag: 'h2',
  canHaveChild: false,
  content: 'Simple plans for every stage',
  classList: ['blk-ppr-title'],
  css: {
    base: 'margin:0;color:var(--ink,#0f172a);font-size:40px;font-weight:900;line-height:1.4;',
    breakpoints: {
      sm: {
        base: 'font-size:27px;',
      },
    },
  },
  children: [],
};

const planCard: IPageItem = {
  id: 'ppr-s-card',
  tag: 'article',
  canHaveChild: true,
  classList: ['blk-ppr-s-card'],
  css: {
    base: 'display:flex;flex-direction:column;gap:20px;padding:34px;border-radius:28px;background:#fff;border:1px solid var(--line,#e2e8f0);box-shadow:0 6px 18px -8px rgba(15,23,42,0.18);transition:transform .4s cubic-bezier(.2,.8,.2,1);',
    states: {
      hover: 'transform:translateY(-8px);',
    },
    breakpoints: {
      md: {
        base: 'transform:none;',
        states: {
          hover: 'transform:translateY(-4px);',
        },
      },
      sm: {
        base: 'padding:24px;border-radius:22px;',
      },
    },
  },
  children: [
    {
      id: 'ppr-s-name',
      tag: 'h3',
      canHaveChild: false,
      content: 'Starter',
      classList: ['blk-ppr-s-name'],
      css: {
        base: 'margin:0;color:var(--ink,#0f172a);font-size:21px;font-weight:800;',
      },
      children: [],
    },
    {
      id: 'ppr-s-desc',
      tag: 'p',
      canHaveChild: false,
      content: 'For individuals',
      classList: ['blk-ppr-s-desc'],
      css: {
        base: 'margin:0;color:var(--muted,#64748b);font-size:14.5px;',
      },
      children: [],
    },
    {
      id: 'ppr-s-price',
      tag: 'div',
      canHaveChild: true,
      classList: ['blk-ppr-s-price'],
      css: {
        base: 'display:flex;align-items:baseline;gap:6px;',
      },
      children: [
        {
          id: 'ppr-s-amt',
          tag: 'strong',
          canHaveChild: false,
          content: '$0',
          classList: ['blk-ppr-s-amt'],
          css: {
            base: 'color:var(--ink,#0f172a);font-size:44px;font-weight:900;line-height:1.2;',
            breakpoints: {
              sm: {
                base: 'font-size:36px;',
              },
            },
          },
          children: [],
        },
        {
          id: 'ppr-s-per',
          tag: 'span',
          canHaveChild: false,
          content: '/mo',
          classList: ['blk-ppr-s-per'],
          css: {
            base: 'color:var(--muted,#64748b);font-size:14px;',
          },
          children: [],
        },
      ],
    },
    {
      id: 'ppr-s-list',
      tag: 'ul',
      canHaveChild: true,
      classList: ['blk-ppr-s-list'],
      css: {
        base: 'list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:14px;',
      },
      children: [
        {
          id: 'ppr-s-li0',
          tag: 'li',
          canHaveChild: true,
          classList: ['blk-ppr-s-li0'],
          css: {
            base: 'display:flex;align-items:center;gap:12px;color:var(--ink,#0f172a);font-size:15px;',
          },
          children: [
            {
              id: 'ppr-s-li0-ic',
              tag: 'span',
              canHaveChild: false,
              content:
                '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
              classList: ['blk-ppr-s-li0-ic'],
              css: {
                base: 'display:flex;flex:none;width:24px;height:24px;align-items:center;justify-content:center;border-radius:50%;background:rgba(91,91,240,0.1);color:var(--brand,#5b5bf0);',
              },
              children: [],
            },
            {
              id: 'ppr-s-li0-tx',
              tag: 'span',
              canHaveChild: false,
              content: '1 project',
              classList: ['blk-ppr-s-li0-tx'],
              children: [],
            },
          ],
        },
        {
          id: 'ppr-s-li1',
          tag: 'li',
          canHaveChild: true,
          classList: ['blk-ppr-s-li1'],
          css: {
            base: 'display:flex;align-items:center;gap:12px;color:var(--ink,#0f172a);font-size:15px;',
          },
          children: [
            {
              id: 'ppr-s-li1-ic',
              tag: 'span',
              canHaveChild: false,
              content:
                '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
              classList: ['blk-ppr-s-li1-ic'],
              css: {
                base: 'display:flex;flex:none;width:24px;height:24px;align-items:center;justify-content:center;border-radius:50%;background:rgba(91,91,240,0.1);color:var(--brand,#5b5bf0);',
              },
              children: [],
            },
            {
              id: 'ppr-s-li1-tx',
              tag: 'span',
              canHaveChild: false,
              content: 'Basic blocks',
              classList: ['blk-ppr-s-li1-tx'],
              children: [],
            },
          ],
        },
        {
          id: 'ppr-s-li2',
          tag: 'li',
          canHaveChild: true,
          classList: ['blk-ppr-s-li2'],
          css: {
            base: 'display:flex;align-items:center;gap:12px;color:var(--ink,#0f172a);font-size:15px;',
          },
          children: [
            {
              id: 'ppr-s-li2-ic',
              tag: 'span',
              canHaveChild: false,
              content:
                '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
              classList: ['blk-ppr-s-li2-ic'],
              css: {
                base: 'display:flex;flex:none;width:24px;height:24px;align-items:center;justify-content:center;border-radius:50%;background:rgba(91,91,240,0.1);color:var(--brand,#5b5bf0);',
              },
              children: [],
            },
            {
              id: 'ppr-s-li2-tx',
              tag: 'span',
              canHaveChild: false,
              content: 'Community support',
              classList: ['blk-ppr-s-li2-tx'],
              children: [],
            },
          ],
        },
      ],
    },
    {
      id: 'ppr-s-btn',
      tag: 'a',
      canHaveChild: false,
      content: 'Start free',
      options: {
        attributes: {
          href: '#',
        },
      },
      classList: ['blk-ppr-s-btn'],
      css: {
        base: 'display:flex;align-items:center;justify-content:center;height:52px;border-radius:14px;font-size:15.5px;font-weight:800;text-decoration:none;transition:transform .3s ease,box-shadow .3s ease;background:var(--surface,#f8fafc);color:var(--ink,#0f172a);border:1.5px solid var(--line,#e2e8f0);',
        states: {
          hover: 'transform:translateY(-3px);box-shadow:0 14px 24px -12px rgba(15,23,42,0.4);',
          'focus-visible': 'outline:3px solid rgba(91,91,240,0.4);outline-offset:3px;',
        },
      },
      children: [],
    },
  ],
};

export const PLAN_DEFAULT_LAYOUT: IPageItem = {
  id: 'ppr-plan-root',
  tag: 'section',
  canHaveChild: true,
  classList: ['blk-ppr-root'],
  css: {
    base: 'width:100%;padding:80px 24px;background:var(--surface,#f8fafc);',
    breakpoints: {
      md: {
        base: 'padding:60px 20px;',
      },
      sm: {
        base: 'padding:44px 16px;',
      },
    },
  },
  children: [
    {
      id: 'ppr-wrap',
      tag: 'div',
      canHaveChild: true,
      classList: ['blk-ppr-wrap'],
      css: {
        base: 'max-width:1120px;margin:0 auto;',
      },
      children: [
        // ------------------- Header
        {
          id: 'ppr-head',
          tag: 'div',
          canHaveChild: true,
          classList: ['blk-ppr-head'],
          css: {
            base: 'display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;margin-bottom:48px;',
          },
          children: [PlanTitle, PlanSubTitle],
        },

        // ------------------ Grid
        // {
        //   id: 'ppr-grid',
        //   tag: 'div',
        //   canHaveChild: true,
        //   classList: ['blk-ppr-grid'],
        //   css: {
        //     base: 'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px;align-items:center;',
        //     breakpoints: {
        //       md: {
        //         base: 'grid-template-columns:minmax(0,1fr);max-width:480px;margin:0 auto;',
        //       },
        //     },
        //   },
        //   children: [
        //     {
        //       id: 'ppr-s-card',
        //       tag: 'article',
        //       canHaveChild: true,
        //       classList: ['blk-ppr-s-card'],
        //       css: {
        //         base: 'display:flex;flex-direction:column;gap:20px;padding:34px;border-radius:28px;background:#fff;border:1px solid var(--line,#e2e8f0);box-shadow:0 6px 18px -8px rgba(15,23,42,0.18);transition:transform .4s cubic-bezier(.2,.8,.2,1);',
        //         states: {
        //           hover: 'transform:translateY(-8px);',
        //         },
        //         breakpoints: {
        //           md: {
        //             base: 'transform:none;',
        //             states: {
        //               hover: 'transform:translateY(-4px);',
        //             },
        //           },
        //           sm: {
        //             base: 'padding:24px;border-radius:22px;',
        //           },
        //         },
        //       },
        //       children: [
        //         {
        //           id: 'ppr-s-name',
        //           tag: 'h3',
        //           canHaveChild: false,
        //           content: 'Starter',
        //           classList: ['blk-ppr-s-name'],
        //           css: {
        //             base: 'margin:0;color:var(--ink,#0f172a);font-size:21px;font-weight:800;',
        //           },
        //           children: [],
        //         },
        //         {
        //           id: 'ppr-s-desc',
        //           tag: 'p',
        //           canHaveChild: false,
        //           content: 'For individuals',
        //           classList: ['blk-ppr-s-desc'],
        //           css: {
        //             base: 'margin:0;color:var(--muted,#64748b);font-size:14.5px;',
        //           },
        //           children: [],
        //         },
        //         {
        //           id: 'ppr-s-price',
        //           tag: 'div',
        //           canHaveChild: true,
        //           classList: ['blk-ppr-s-price'],
        //           css: {
        //             base: 'display:flex;align-items:baseline;gap:6px;',
        //           },
        //           children: [
        //             {
        //               id: 'ppr-s-amt',
        //               tag: 'strong',
        //               canHaveChild: false,
        //               content: '$0',
        //               classList: ['blk-ppr-s-amt'],
        //               css: {
        //                 base: 'color:var(--ink,#0f172a);font-size:44px;font-weight:900;line-height:1.2;',
        //                 breakpoints: {
        //                   sm: {
        //                     base: 'font-size:36px;',
        //                   },
        //                 },
        //               },
        //               children: [],
        //             },
        //             {
        //               id: 'ppr-s-per',
        //               tag: 'span',
        //               canHaveChild: false,
        //               content: '/mo',
        //               classList: ['blk-ppr-s-per'],
        //               css: {
        //                 base: 'color:var(--muted,#64748b);font-size:14px;',
        //               },
        //               children: [],
        //             },
        //           ],
        //         },
        //         {
        //           id: 'ppr-s-list',
        //           tag: 'ul',
        //           canHaveChild: true,
        //           classList: ['blk-ppr-s-list'],
        //           css: {
        //             base: 'list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:14px;',
        //           },
        //           children: [
        //             {
        //               id: 'ppr-s-li0',
        //               tag: 'li',
        //               canHaveChild: true,
        //               classList: ['blk-ppr-s-li0'],
        //               css: {
        //                 base: 'display:flex;align-items:center;gap:12px;color:var(--ink,#0f172a);font-size:15px;',
        //               },
        //               children: [
        //                 {
        //                   id: 'ppr-s-li0-ic',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content:
        //                     '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
        //                   classList: ['blk-ppr-s-li0-ic'],
        //                   css: {
        //                     base: 'display:flex;flex:none;width:24px;height:24px;align-items:center;justify-content:center;border-radius:50%;background:rgba(91,91,240,0.1);color:var(--brand,#5b5bf0);',
        //                   },
        //                   children: [],
        //                 },
        //                 {
        //                   id: 'ppr-s-li0-tx',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content: '1 project',
        //                   classList: ['blk-ppr-s-li0-tx'],
        //                   children: [],
        //                 },
        //               ],
        //             },
        //             {
        //               id: 'ppr-s-li1',
        //               tag: 'li',
        //               canHaveChild: true,
        //               classList: ['blk-ppr-s-li1'],
        //               css: {
        //                 base: 'display:flex;align-items:center;gap:12px;color:var(--ink,#0f172a);font-size:15px;',
        //               },
        //               children: [
        //                 {
        //                   id: 'ppr-s-li1-ic',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content:
        //                     '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
        //                   classList: ['blk-ppr-s-li1-ic'],
        //                   css: {
        //                     base: 'display:flex;flex:none;width:24px;height:24px;align-items:center;justify-content:center;border-radius:50%;background:rgba(91,91,240,0.1);color:var(--brand,#5b5bf0);',
        //                   },
        //                   children: [],
        //                 },
        //                 {
        //                   id: 'ppr-s-li1-tx',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content: 'Basic blocks',
        //                   classList: ['blk-ppr-s-li1-tx'],
        //                   children: [],
        //                 },
        //               ],
        //             },
        //             {
        //               id: 'ppr-s-li2',
        //               tag: 'li',
        //               canHaveChild: true,
        //               classList: ['blk-ppr-s-li2'],
        //               css: {
        //                 base: 'display:flex;align-items:center;gap:12px;color:var(--ink,#0f172a);font-size:15px;',
        //               },
        //               children: [
        //                 {
        //                   id: 'ppr-s-li2-ic',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content:
        //                     '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
        //                   classList: ['blk-ppr-s-li2-ic'],
        //                   css: {
        //                     base: 'display:flex;flex:none;width:24px;height:24px;align-items:center;justify-content:center;border-radius:50%;background:rgba(91,91,240,0.1);color:var(--brand,#5b5bf0);',
        //                   },
        //                   children: [],
        //                 },
        //                 {
        //                   id: 'ppr-s-li2-tx',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content: 'Community support',
        //                   classList: ['blk-ppr-s-li2-tx'],
        //                   children: [],
        //                 },
        //               ],
        //             },
        //           ],
        //         },
        //         {
        //           id: 'ppr-s-btn',
        //           tag: 'a',
        //           canHaveChild: false,
        //           content: 'Start free',
        //           options: {
        //             attributes: {
        //               href: '#',
        //             },
        //           },
        //           classList: ['blk-ppr-s-btn'],
        //           css: {
        //             base: 'display:flex;align-items:center;justify-content:center;height:52px;border-radius:14px;font-size:15.5px;font-weight:800;text-decoration:none;transition:transform .3s ease,box-shadow .3s ease;background:var(--surface,#f8fafc);color:var(--ink,#0f172a);border:1.5px solid var(--line,#e2e8f0);',
        //             states: {
        //               hover:
        //                 'transform:translateY(-3px);box-shadow:0 14px 24px -12px rgba(15,23,42,0.4);',
        //               'focus-visible': 'outline:3px solid rgba(91,91,240,0.4);outline-offset:3px;',
        //             },
        //           },
        //           children: [],
        //         },
        //       ],
        //     },
        //     {
        //       id: 'ppr-p-card',
        //       tag: 'article',
        //       canHaveChild: true,
        //       classList: ['blk-ppr-p-card'],
        //       css: {
        //         base: 'display:flex;flex-direction:column;gap:20px;padding:34px;border-radius:28px;background:linear-gradient(160deg,#1e1b4b,var(--brand,#5b5bf0));border:1px solid transparent;box-shadow:0 18px 40px -18px rgba(15,23,42,0.28);transition:transform .4s cubic-bezier(.2,.8,.2,1);transform:scale(1.04);',
        //         states: {
        //           hover: 'transform:translateY(-8px) scale(1.04);',
        //         },
        //         breakpoints: {
        //           md: {
        //             base: 'transform:none;',
        //             states: {
        //               hover: 'transform:translateY(-4px);',
        //             },
        //           },
        //           sm: {
        //             base: 'padding:24px;border-radius:22px;',
        //           },
        //         },
        //       },
        //       children: [
        //         {
        //           id: 'ppr-p-tag',
        //           tag: 'span',
        //           canHaveChild: false,
        //           content: 'Most popular',
        //           classList: ['blk-ppr-p-tag'],
        //           css: {
        //             base: 'align-self:flex-start;padding:5px 14px;border-radius:999px;background:var(--accent,#22d3ee);color:#0f172a;font-size:12.5px;font-weight:800;',
        //           },
        //           children: [],
        //         },
        //         {
        //           id: 'ppr-p-name',
        //           tag: 'h3',
        //           canHaveChild: false,
        //           content: 'Pro',
        //           classList: ['blk-ppr-p-name'],
        //           css: {
        //             base: 'margin:0;color:#ffffff;font-size:21px;font-weight:800;',
        //           },
        //           children: [],
        //         },
        //         {
        //           id: 'ppr-p-desc',
        //           tag: 'p',
        //           canHaveChild: false,
        //           content: 'For growing teams',
        //           classList: ['blk-ppr-p-desc'],
        //           css: {
        //             base: 'margin:0;color:rgba(255,255,255,0.75);font-size:14.5px;',
        //           },
        //           children: [],
        //         },
        //         {
        //           id: 'ppr-p-price',
        //           tag: 'div',
        //           canHaveChild: true,
        //           classList: ['blk-ppr-p-price'],
        //           css: {
        //             base: 'display:flex;align-items:baseline;gap:6px;',
        //           },
        //           children: [
        //             {
        //               id: 'ppr-p-amt',
        //               tag: 'strong',
        //               canHaveChild: false,
        //               content: '$29',
        //               classList: ['blk-ppr-p-amt'],
        //               css: {
        //                 base: 'color:#ffffff;font-size:44px;font-weight:900;line-height:1.2;',
        //                 breakpoints: {
        //                   sm: {
        //                     base: 'font-size:36px;',
        //                   },
        //                 },
        //               },
        //               children: [],
        //             },
        //             {
        //               id: 'ppr-p-per',
        //               tag: 'span',
        //               canHaveChild: false,
        //               content: '/mo',
        //               classList: ['blk-ppr-p-per'],
        //               css: {
        //                 base: 'color:rgba(255,255,255,0.75);font-size:14px;',
        //               },
        //               children: [],
        //             },
        //           ],
        //         },
        //         {
        //           id: 'ppr-p-list',
        //           tag: 'ul',
        //           canHaveChild: true,
        //           classList: ['blk-ppr-p-list'],
        //           css: {
        //             base: 'list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:14px;',
        //           },
        //           children: [
        //             {
        //               id: 'ppr-p-li0',
        //               tag: 'li',
        //               canHaveChild: true,
        //               classList: ['blk-ppr-p-li0'],
        //               css: {
        //                 base: 'display:flex;align-items:center;gap:12px;color:#ffffff;font-size:15px;',
        //               },
        //               children: [
        //                 {
        //                   id: 'ppr-p-li0-ic',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content:
        //                     '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
        //                   classList: ['blk-ppr-p-li0-ic'],
        //                   css: {
        //                     base: 'display:flex;flex:none;width:24px;height:24px;align-items:center;justify-content:center;border-radius:50%;background:rgba(255,255,255,0.18);color:#fff;',
        //                   },
        //                   children: [],
        //                 },
        //                 {
        //                   id: 'ppr-p-li0-tx',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content: 'Unlimited projects',
        //                   classList: ['blk-ppr-p-li0-tx'],
        //                   children: [],
        //                 },
        //               ],
        //             },
        //             {
        //               id: 'ppr-p-li1',
        //               tag: 'li',
        //               canHaveChild: true,
        //               classList: ['blk-ppr-p-li1'],
        //               css: {
        //                 base: 'display:flex;align-items:center;gap:12px;color:#ffffff;font-size:15px;',
        //               },
        //               children: [
        //                 {
        //                   id: 'ppr-p-li1-ic',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content:
        //                     '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
        //                   classList: ['blk-ppr-p-li1-ic'],
        //                   css: {
        //                     base: 'display:flex;flex:none;width:24px;height:24px;align-items:center;justify-content:center;border-radius:50%;background:rgba(255,255,255,0.18);color:#fff;',
        //                   },
        //                   children: [],
        //                 },
        //                 {
        //                   id: 'ppr-p-li1-tx',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content: 'All premium blocks',
        //                   classList: ['blk-ppr-p-li1-tx'],
        //                   children: [],
        //                 },
        //               ],
        //             },
        //             {
        //               id: 'ppr-p-li2',
        //               tag: 'li',
        //               canHaveChild: true,
        //               classList: ['blk-ppr-p-li2'],
        //               css: {
        //                 base: 'display:flex;align-items:center;gap:12px;color:#ffffff;font-size:15px;',
        //               },
        //               children: [
        //                 {
        //                   id: 'ppr-p-li2-ic',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content:
        //                     '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
        //                   classList: ['blk-ppr-p-li2-ic'],
        //                   css: {
        //                     base: 'display:flex;flex:none;width:24px;height:24px;align-items:center;justify-content:center;border-radius:50%;background:rgba(255,255,255,0.18);color:#fff;',
        //                   },
        //                   children: [],
        //                 },
        //                 {
        //                   id: 'ppr-p-li2-tx',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content: 'Priority support',
        //                   classList: ['blk-ppr-p-li2-tx'],
        //                   children: [],
        //                 },
        //               ],
        //             },
        //             {
        //               id: 'ppr-p-li3',
        //               tag: 'li',
        //               canHaveChild: true,
        //               classList: ['blk-ppr-p-li3'],
        //               css: {
        //                 base: 'display:flex;align-items:center;gap:12px;color:#ffffff;font-size:15px;',
        //               },
        //               children: [
        //                 {
        //                   id: 'ppr-p-li3-ic',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content:
        //                     '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
        //                   classList: ['blk-ppr-p-li3-ic'],
        //                   css: {
        //                     base: 'display:flex;flex:none;width:24px;height:24px;align-items:center;justify-content:center;border-radius:50%;background:rgba(255,255,255,0.18);color:#fff;',
        //                   },
        //                   children: [],
        //                 },
        //                 {
        //                   id: 'ppr-p-li3-tx',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content: 'Custom domain',
        //                   classList: ['blk-ppr-p-li3-tx'],
        //                   children: [],
        //                 },
        //               ],
        //             },
        //           ],
        //         },
        //         {
        //           id: 'ppr-p-btn',
        //           tag: 'a',
        //           canHaveChild: false,
        //           content: 'Get Pro',
        //           options: {
        //             attributes: {
        //               href: '#',
        //             },
        //           },
        //           classList: ['blk-ppr-p-btn'],
        //           css: {
        //             base: 'display:flex;align-items:center;justify-content:center;height:52px;border-radius:14px;font-size:15.5px;font-weight:800;text-decoration:none;transition:transform .3s ease,box-shadow .3s ease;background:#fff;color:var(--brand,#5b5bf0);',
        //             states: {
        //               hover:
        //                 'transform:translateY(-3px);box-shadow:0 14px 24px -12px rgba(15,23,42,0.4);',
        //               'focus-visible': 'outline:3px solid rgba(91,91,240,0.4);outline-offset:3px;',
        //             },
        //           },
        //           children: [],
        //         },
        //       ],
        //     },
        //     {
        //       id: 'ppr-e-card',
        //       tag: 'article',
        //       canHaveChild: true,
        //       classList: ['blk-ppr-e-card'],
        //       css: {
        //         base: 'display:flex;flex-direction:column;gap:20px;padding:34px;border-radius:28px;background:#fff;border:1px solid var(--line,#e2e8f0);box-shadow:0 6px 18px -8px rgba(15,23,42,0.18);transition:transform .4s cubic-bezier(.2,.8,.2,1);',
        //         states: {
        //           hover: 'transform:translateY(-8px);',
        //         },
        //         breakpoints: {
        //           md: {
        //             base: 'transform:none;',
        //             states: {
        //               hover: 'transform:translateY(-4px);',
        //             },
        //           },
        //           sm: {
        //             base: 'padding:24px;border-radius:22px;',
        //           },
        //         },
        //       },
        //       children: [
        //         {
        //           id: 'ppr-e-name',
        //           tag: 'h3',
        //           canHaveChild: false,
        //           content: 'Enterprise',
        //           classList: ['blk-ppr-e-name'],
        //           css: {
        //             base: 'margin:0;color:var(--ink,#0f172a);font-size:21px;font-weight:800;',
        //           },
        //           children: [],
        //         },
        //         {
        //           id: 'ppr-e-desc',
        //           tag: 'p',
        //           canHaveChild: false,
        //           content: 'For large companies',
        //           classList: ['blk-ppr-e-desc'],
        //           css: {
        //             base: 'margin:0;color:var(--muted,#64748b);font-size:14.5px;',
        //           },
        //           children: [],
        //         },
        //         {
        //           id: 'ppr-e-price',
        //           tag: 'div',
        //           canHaveChild: true,
        //           classList: ['blk-ppr-e-price'],
        //           css: {
        //             base: 'display:flex;align-items:baseline;gap:6px;',
        //           },
        //           children: [
        //             {
        //               id: 'ppr-e-amt',
        //               tag: 'strong',
        //               canHaveChild: false,
        //               content: '$99',
        //               classList: ['blk-ppr-e-amt'],
        //               css: {
        //                 base: 'color:var(--ink,#0f172a);font-size:44px;font-weight:900;line-height:1.2;',
        //                 breakpoints: {
        //                   sm: {
        //                     base: 'font-size:36px;',
        //                   },
        //                 },
        //               },
        //               children: [],
        //             },
        //             {
        //               id: 'ppr-e-per',
        //               tag: 'span',
        //               canHaveChild: false,
        //               content: '/mo',
        //               classList: ['blk-ppr-e-per'],
        //               css: {
        //                 base: 'color:var(--muted,#64748b);font-size:14px;',
        //               },
        //               children: [],
        //             },
        //           ],
        //         },
        //         {
        //           id: 'ppr-e-list',
        //           tag: 'ul',
        //           canHaveChild: true,
        //           classList: ['blk-ppr-e-list'],
        //           css: {
        //             base: 'list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:14px;',
        //           },
        //           children: [
        //             {
        //               id: 'ppr-e-li0',
        //               tag: 'li',
        //               canHaveChild: true,
        //               classList: ['blk-ppr-e-li0'],
        //               css: {
        //                 base: 'display:flex;align-items:center;gap:12px;color:var(--ink,#0f172a);font-size:15px;',
        //               },
        //               children: [
        //                 {
        //                   id: 'ppr-e-li0-ic',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content:
        //                     '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
        //                   classList: ['blk-ppr-e-li0-ic'],
        //                   css: {
        //                     base: 'display:flex;flex:none;width:24px;height:24px;align-items:center;justify-content:center;border-radius:50%;background:rgba(91,91,240,0.1);color:var(--brand,#5b5bf0);',
        //                   },
        //                   children: [],
        //                 },
        //                 {
        //                   id: 'ppr-e-li0-tx',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content: 'SSO & roles',
        //                   classList: ['blk-ppr-e-li0-tx'],
        //                   children: [],
        //                 },
        //               ],
        //             },
        //             {
        //               id: 'ppr-e-li1',
        //               tag: 'li',
        //               canHaveChild: true,
        //               classList: ['blk-ppr-e-li1'],
        //               css: {
        //                 base: 'display:flex;align-items:center;gap:12px;color:var(--ink,#0f172a);font-size:15px;',
        //               },
        //               children: [
        //                 {
        //                   id: 'ppr-e-li1-ic',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content:
        //                     '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
        //                   classList: ['blk-ppr-e-li1-ic'],
        //                   css: {
        //                     base: 'display:flex;flex:none;width:24px;height:24px;align-items:center;justify-content:center;border-radius:50%;background:rgba(91,91,240,0.1);color:var(--brand,#5b5bf0);',
        //                   },
        //                   children: [],
        //                 },
        //                 {
        //                   id: 'ppr-e-li1-tx',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content: 'Dedicated manager',
        //                   classList: ['blk-ppr-e-li1-tx'],
        //                   children: [],
        //                 },
        //               ],
        //             },
        //             {
        //               id: 'ppr-e-li2',
        //               tag: 'li',
        //               canHaveChild: true,
        //               classList: ['blk-ppr-e-li2'],
        //               css: {
        //                 base: 'display:flex;align-items:center;gap:12px;color:var(--ink,#0f172a);font-size:15px;',
        //               },
        //               children: [
        //                 {
        //                   id: 'ppr-e-li2-ic',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content:
        //                     '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
        //                   classList: ['blk-ppr-e-li2-ic'],
        //                   css: {
        //                     base: 'display:flex;flex:none;width:24px;height:24px;align-items:center;justify-content:center;border-radius:50%;background:rgba(91,91,240,0.1);color:var(--brand,#5b5bf0);',
        //                   },
        //                   children: [],
        //                 },
        //                 {
        //                   id: 'ppr-e-li2-tx',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content: '99.9% SLA',
        //                   classList: ['blk-ppr-e-li2-tx'],
        //                   children: [],
        //                 },
        //               ],
        //             },
        //             {
        //               id: 'ppr-e-li3',
        //               tag: 'li',
        //               canHaveChild: true,
        //               classList: ['blk-ppr-e-li3'],
        //               css: {
        //                 base: 'display:flex;align-items:center;gap:12px;color:var(--ink,#0f172a);font-size:15px;',
        //               },
        //               children: [
        //                 {
        //                   id: 'ppr-e-li3-ic',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content:
        //                     '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
        //                   classList: ['blk-ppr-e-li3-ic'],
        //                   css: {
        //                     base: 'display:flex;flex:none;width:24px;height:24px;align-items:center;justify-content:center;border-radius:50%;background:rgba(91,91,240,0.1);color:var(--brand,#5b5bf0);',
        //                   },
        //                   children: [],
        //                 },
        //                 {
        //                   id: 'ppr-e-li3-tx',
        //                   tag: 'span',
        //                   canHaveChild: false,
        //                   content: 'Audit logs',
        //                   classList: ['blk-ppr-e-li3-tx'],
        //                   children: [],
        //                 },
        //               ],
        //             },
        //           ],
        //         },
        //         {
        //           id: 'ppr-e-btn',
        //           tag: 'a',
        //           canHaveChild: false,
        //           content: 'Contact sales',
        //           options: {
        //             attributes: {
        //               href: '#',
        //             },
        //           },
        //           classList: ['blk-ppr-e-btn'],
        //           css: {
        //             base: 'display:flex;align-items:center;justify-content:center;height:52px;border-radius:14px;font-size:15.5px;font-weight:800;text-decoration:none;transition:transform .3s ease,box-shadow .3s ease;background:var(--surface,#f8fafc);color:var(--ink,#0f172a);border:1.5px solid var(--line,#e2e8f0);',
        //             states: {
        //               hover:
        //                 'transform:translateY(-3px);box-shadow:0 14px 24px -12px rgba(15,23,42,0.4);',
        //               'focus-visible': 'outline:3px solid rgba(91,91,240,0.4);outline-offset:3px;',
        //             },
        //           },
        //           children: [],
        //         },
        //       ],
        //     },
        //   ],
        // },
      ],
    },
  ],
};
