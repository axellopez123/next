import Link from 'next/link'

export default function Page() {
  const posts = [
    { slug: 1, title: "Post 1" },
    { slug: 2, title: "Post 2" },
    { slug: 3, title: "Post 3" }
  ]
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/property/${post.slug}`}>{post.title}</Link>
        </li>
      ))}
    </ul>
  )}