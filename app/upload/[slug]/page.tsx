import { UploadClient } from '@/components/upload/UploadClient';
import { hasUploadAuthorization } from '@/lib/upload-auth';

export default async function UploadSlugPage({ params }: PageProps<'/upload/[slug]'>) {
  const { slug } = await params;
  const isAuthorized = slug === 'vault' && (await hasUploadAuthorization());

  return <UploadClient isAuthorized={isAuthorized} slug={slug} />;
}
