import cx from '@/lib/cx'

export default function ArticleContent({ className = '', children }) {
  return <div className={cx('article-body', className)}>{children}</div>
}
