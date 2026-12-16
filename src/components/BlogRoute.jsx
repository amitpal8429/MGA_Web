import { Navigate, useParams } from 'react-router-dom';
import { getRedirectSlug } from '../redirects.js';
import BlogPost from '../pages/BlogPost.jsx';

export default function BlogRoute() {
  const { slug } = useParams();

  // Dono forms check karein: "blog/xyz" aur "xyz"
  const target =
    getRedirectSlug(`blog/${slug}`) ?? getRedirectSlug(slug);

  if (target !== null) {
    return <Navigate to={`/${target}`} replace />;
  }

  return <BlogPost />;
}