import ArticleCard from './ArticleCard'

export default function ArticleList({ articles, headingLevel = 3, label }) {
  return (
    <ul aria-label={label}>
      {articles.map((article) => (
        <li
          key={article.slug}
          className="border-b border-border py-8 first:pt-0 last:border-b-0"
        >
          <ArticleCard article={article} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  )
}
