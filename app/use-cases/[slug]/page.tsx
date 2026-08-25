import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { Footer } from "@/components/footer"
import { UseCaseTemplate } from "@/components/use-case-template"

const slugs = ["business", "personal", "government"]

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }))
}

export default async function UseCasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!slugs.includes(slug)) notFound()

  return <><SiteHeader /><UseCaseTemplate slug={slug} /><Footer /></>
}
