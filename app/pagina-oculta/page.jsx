import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { HiddenPageContent } from '../../src/App';

export default async function HiddenPage() {
  const cookieStore = await cookies();
  const unlocked = cookieStore.get('mb_private_access')?.value === 'granted';

  if (!unlocked) {
    redirect('/contenido-privado');
  }

  return <HiddenPageContent />;
}
