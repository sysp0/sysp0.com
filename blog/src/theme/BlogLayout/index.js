import React from 'react';
import Layout from '@theme/Layout';
import {useLocation} from '@docusaurus/router';

export default function BlogLayout({children, toc}) {
  const path = useLocation().pathname.replace(/\/$/, '');
  const last = path.lastIndexOf('/');
  return <Layout><div className="sysp0-article-grid">
    <p className="sysp0-path" dir="ltr">sysp0.com{path.slice(0, last)}<span>{path.slice(last)}</span></p>
    <main>{children}</main>
    {toc && <aside>{toc}</aside>}
  </div></Layout>;
}
