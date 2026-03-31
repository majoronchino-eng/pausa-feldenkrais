import { cookies } from 'next/headers';
import { PrivateContentPageContent } from '../../src/App';

export default async function PrivateContentPage() {
  const cookieStore = await cookies();
  const initialUnlocked = cookieStore.get('mb_private_access')?.value === 'granted';

  return <PrivateContentPageContent initialUnlocked={initialUnlocked} />;
}
