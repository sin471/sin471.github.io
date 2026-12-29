/* global CMS, createClass, h */
// 業績の簡易プレビュー。見た目の正確な確認には PR のプレビューを使う
(() => {
  const categoryLabels = {
    journal: '論文誌',
    international: '国際会議',
    domestic: '国内会議',
    other: 'その他',
  };

  CMS.registerPreviewStyle(
    `
    body { font-family: system-ui, sans-serif; padding: 16px; color: #1f2937; background: #fff; }
    .group { font-size: 12px; font-weight: 700; color: #6b7280; }
    .card { border: 1px solid #d1d5db; border-radius: 12px; padding: 16px; }
    .card h4 { margin: 0 0 8px; }
    .card p { margin: 4px 0; font-size: 14px; }
    .meta { display: flex; flex-wrap: wrap; gap: 8px; font-size: 12px; color: #6b7280; }
    .badge { border-radius: 999px; background: #f3f4f6; padding: 0 8px; }
    .award { display: inline-block; border: 1px solid #60a5fa; background: #dbeafe; border-radius: 999px; padding: 0 12px; font-size: 12px; font-weight: 700; }
    `,
    { raw: true },
  );

  CMS.registerPreviewTemplate(
    'publications',
    createClass({
      render: function () {
        const data = this.props.data;
        const authors = (data.authors || []).filter(Boolean).join(', ');
        const venue = [data.venue, data.paperId].filter(Boolean).join(', ');

        return h(
          'div',
          {},
          h('p', { className: 'group' }, data.refereed ? '査読あり' : '査読なし'),
          h(
            'div',
            { className: 'card' },
            h('h4', {}, data.title),
            data.award && h('p', {}, h('span', { className: 'award' }, data.award)),
            h('p', {}, authors),
            h('p', {}, venue),
            h(
              'div',
              { className: 'meta' },
              h('span', {}, data.date),
              h('span', { className: 'badge' }, categoryLabels[data.category]),
              data.presentationType && h('span', { className: 'badge' }, data.presentationType),
            ),
            data.url && h('p', {}, data.url),
          ),
        );
      },
    }),
  );
})();
