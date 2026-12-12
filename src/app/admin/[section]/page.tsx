import { AdminSectionView } from "@/components/admin/AdminSectionView";

export default async function AdminSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  return <AdminSectionView section={section} />;
}