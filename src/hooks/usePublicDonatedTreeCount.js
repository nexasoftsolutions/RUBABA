import { useEffect, useState } from 'react';
import { supabase } from '../lib/supaBaseClient';

export function usePublicDonatedTreeCount(enabled = true) {
  const [donatedTreeCount, setDonatedTreeCount] = useState(null);
  const [treeCountError, setTreeCountError] = useState('');

  useEffect(() => {
    if (!enabled) return undefined;

    let isMounted = true;

    async function fetchDonatedTreeCount() {
      try {
        const { data, error } = await supabase.rpc('get_public_donated_tree_count');
        if (!isMounted) return;

        if (error) {
          console.error('Error fetching donated tree total:', error.message);
          setTreeCountError('Tree total is temporarily unavailable.');
          return;
        }

        const total = Number(data);
        if (!Number.isSafeInteger(total) || total < 0) {
          console.error('Supabase returned an invalid donated tree total.');
          setTreeCountError('Tree total is temporarily unavailable.');
          return;
        }

        setDonatedTreeCount(total);
        setTreeCountError('');
      } catch (error) {
        if (!isMounted) return;
        console.error('Error fetching donated tree total:', error);
        setTreeCountError('Tree total is temporarily unavailable.');
      }
    }

    void fetchDonatedTreeCount();

    return () => {
      isMounted = false;
    };
  }, [enabled]);

  return { donatedTreeCount, treeCountError };
}
