import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { GuidePageContent } from '../../src/App';

export default async function GuidePage() {
  const cookieStore = await cookies();
  const unlocked = cookieStore.get('mb_private_access')?.value === 'granted';

  if (!unlocked) {
    redirect('/contenido-privado');
  }

  return <GuidePageContent />;
}
