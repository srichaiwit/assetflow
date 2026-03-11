import BlogDetail from '@/app/(landing)/blog/[id]/BlogDetail'

export const dynamic = 'force-dynamic'

export default async function BlogDetailPage(
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  return <BlogDetail id={id} />
}
