import OriginalBlogListPage from '@theme-original/BlogListPage';
import SectionPage from '../../components/SectionPage';

export default function BlogListPage(props) {
  if (props.items.length === 0) {
    return <SectionPage title={props.metadata.blogTitle} />;
  }

  return <OriginalBlogListPage {...props} />;
}