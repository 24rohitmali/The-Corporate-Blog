module.exports = [
  '[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)',
  (__turbopack_context__, module, exports) => {
    const mod = __turbopack_context__.x('next/dist/shared/lib/no-fallback-error.external.js', () =>
      require('next/dist/shared/lib/no-fallback-error.external.js'),
    );

    module.exports = mod;
  },
  '[project]/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)',
  (__turbopack_context__) => {
    __turbopack_context__.n(
      __turbopack_context__.i('[project]/app/layout.tsx [app-rsc] (ecmascript)'),
    );
  },
  '[project]/lib/sampleBlogs.ts [app-rsc] (ecmascript)',
  (__turbopack_context__) => {
    'use strict';

    // Sample blog data for showcase
    __turbopack_context__.s(['sampleBlogs', () => sampleBlogs]);
    const sampleBlogs = [
      {
        id: 1,
        slug: 'welcome-to-tcb',
        title: 'Welcome to TCB Blog',
        author: 'Admin',
        date: '2026-03-07',
        content:
          'This is your production-ready corporate blog. Explore features, settings, and publish your first post!',
      },
      {
        id: 2,
        slug: 'project-showcase',
        title: 'Project Showcase: TCB',
        author: 'Admin',
        date: '2026-03-07',
        content:
          'TCB is built with Next.js, Express, and Prisma. It supports SEO, CMS, and scalable architecture.',
      },
      {
        id: 3,
        slug: 'customize-your-blog',
        title: 'Customize Your Blog',
        author: 'Admin',
        date: '2026-03-07',
        content: 'Change font, size, and theme in settings. Make your blog unique and engaging!',
      },
    ];
  },
  '[project]/components/BlogPostCard.tsx [app-rsc] (ecmascript)',
  (__turbopack_context__) => {
    'use strict';

    // Blog post card for list views
    __turbopack_context__.s(['default', () => BlogPostCard]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        '[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)',
      );
    function BlogPostCard({ post }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        'jsxDEV'
      ])(
        'article',
        {
          style: {
            border: '1px solid #ddd',
            borderRadius: 8,
            padding: 16,
            marginBottom: 16,
          },
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              'jsxDEV'
            ])(
              'h2',
              {
                style: {
                  fontSize: '1.5rem',
                  marginBottom: 8,
                },
                children: post.title,
              },
              void 0,
              false,
              {
                fileName: '[project]/components/BlogPostCard.tsx',
                lineNumber: 5,
                columnNumber: 7,
              },
              this,
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              'jsxDEV'
            ])(
              'div',
              {
                style: {
                  color: '#888',
                  fontSize: '0.9rem',
                  marginBottom: 8,
                },
                children: ['By ', post.author, ' · ', post.date],
              },
              void 0,
              true,
              {
                fileName: '[project]/components/BlogPostCard.tsx',
                lineNumber: 6,
                columnNumber: 7,
              },
              this,
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              'jsxDEV'
            ])(
              'p',
              {
                children: [post.content.slice(0, 120), '...'],
              },
              void 0,
              true,
              {
                fileName: '[project]/components/BlogPostCard.tsx',
                lineNumber: 9,
                columnNumber: 7,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: '[project]/components/BlogPostCard.tsx',
          lineNumber: 4,
          columnNumber: 5,
        },
        this,
      );
    }
  },
  '[project]/app/blog/page.tsx [app-rsc] (ecmascript)',
  (__turbopack_context__) => {
    'use strict';

    __turbopack_context__.s(['default', () => BlogHome]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        '[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)',
      );
    function BlogHome() {
      // Import sample blogs and BlogPostCard
      const sampleBlogs = __turbopack_context__.r(
        '[project]/lib/sampleBlogs.ts [app-rsc] (ecmascript)',
      ).sampleBlogs;
      const BlogPostCard = __turbopack_context__.r(
        '[project]/components/BlogPostCard.tsx [app-rsc] (ecmascript)',
      ).default;
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
        'jsxDEV'
      ])(
        'main',
        {
          style: {
            maxWidth: 700,
            margin: '0 auto',
            padding: 24,
          },
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              'jsxDEV'
            ])(
              'h1',
              {
                style: {
                  fontSize: '2rem',
                  marginBottom: 16,
                },
                children: 'Blog Home',
              },
              void 0,
              false,
              {
                fileName: '[project]/app/blog/page.tsx',
                lineNumber: 7,
                columnNumber: 7,
              },
              this,
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
              'jsxDEV'
            ])(
              'p',
              {
                style: {
                  marginBottom: 24,
                },
                children: 'Showcasing published posts:',
              },
              void 0,
              false,
              {
                fileName: '[project]/app/blog/page.tsx',
                lineNumber: 8,
                columnNumber: 7,
              },
              this,
            ),
            sampleBlogs.map((post) =>
              /*#__PURE__*/ (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__[
                'jsxDEV'
              ])(
                BlogPostCard,
                {
                  post: post,
                },
                post.id,
                false,
                {
                  fileName: '[project]/app/blog/page.tsx',
                  lineNumber: 10,
                  columnNumber: 9,
                },
                this,
              ),
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: '[project]/app/blog/page.tsx',
          lineNumber: 6,
          columnNumber: 5,
        },
        this,
      );
    }
  },
  '[project]/app/blog/page.tsx [app-rsc] (ecmascript, Next.js Server Component)',
  (__turbopack_context__) => {
    __turbopack_context__.n(
      __turbopack_context__.i('[project]/app/blog/page.tsx [app-rsc] (ecmascript)'),
    );
  },
];

//# sourceMappingURL=%5Broot-of-the-server%5D__eae7d773._.js.map
