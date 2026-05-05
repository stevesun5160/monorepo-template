import { useEffect, useRef, useState } from 'react';

import { Skeleton } from '@/components/ui/skeleton';
import { useCampaigns } from '@/features/campaigns/hooks/use-campaigns';
import { useDebounce } from '@/features/campaigns/hooks/use-debounce';

import { CampaignCard } from './campaign-card';

type CampaignsPageProps = {
  q?: string;
  onSearch?: (value: string) => void;
};

function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <Skeleton
          key={i}
          data-testid="campaign-skeleton"
          className="h-40 w-full"
        />
      ))}
    </div>
  );
}

export function CampaignsPage({ q = '', onSearch }: CampaignsPageProps) {
  const [inputValue, setInputValue] = useState(q);
  const debouncedQ = useDebounce(inputValue, 300);

  const { data, isLoading, isError } = useCampaigns(debouncedQ);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setInputValue(e.target.value);
  }

  const onSearchRef = useRef(onSearch);
  onSearchRef.current = onSearch;
  useEffect(() => {
    onSearchRef.current?.(debouncedQ);
  }, [debouncedQ]);

  if (isLoading)
    return (
      <>
        <SearchInput
          value={inputValue}
          onChange={handleChange}
        />
        <LoadingSkeleton />
      </>
    );
  if (isError)
    return (
      <>
        <SearchInput
          value={inputValue}
          onChange={handleChange}
        />
        <p>載入失敗，請稍後再試</p>
      </>
    );

  if (!data || data.length === 0) {
    const emptyMessage = debouncedQ ? `找不到含有「${debouncedQ}」的廣告活動` : '目前沒有任何活動';
    return (
      <>
        <SearchInput
          value={inputValue}
          onChange={handleChange}
        />
        <p>{emptyMessage}</p>
      </>
    );
  }

  return (
    <>
      <SearchInput
        value={inputValue}
        onChange={handleChange}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((campaign) => (
          <CampaignCard
            key={campaign.id}
            campaign={campaign}
          />
        ))}
      </div>
    </>
  );
}

function SearchInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <input
      type="search"
      role="searchbox"
      placeholder="搜尋廣告活動"
      value={value}
      onChange={onChange}
      className="mb-4 w-full rounded border px-3 py-2"
    />
  );
}
