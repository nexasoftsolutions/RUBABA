import { Helmet } from 'react-helmet-async';

export default function PageSeo({ title, description, noindex = false }) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={noindex ? 'noindex, nofollow' : 'index, follow'}
      />
    </Helmet>
  );
}
