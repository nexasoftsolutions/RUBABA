import { ArrowLeft, ArrowRight, Trees, MapPin, Sprout, ShieldCheck } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { useRouteId } from '../hooks/useRouteId';
import { supabase } from '../lib/supaBaseClient';
import { useQuery } from '@tanstack/react-query';
import { useState, useMemo } from 'react';
import PageSeo from './PageSeo';
import Footer from './Footer';

export default function SelectAreaPage() {

  const routeId = useRouteId();
  const location = useLocation();

  const [selectedUcId, setSelectedUcId] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');

  const areasQuery = useQuery({
    queryKey: ['union-councils', 'Punjab'],
    staleTime: 5 * 60 * 1000,
    retry: false,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('union_councils')
        .select('id, uc_code, uc_name, tehsil, district, province')
        .eq('province', 'Punjab');

      if (error) throw error;

      const rows = (data || [])
        .map((row) => {
          const district = row.district?.trim();
          const tehsil = row.tehsil?.trim();
          const name = row.uc_name?.trim();

          if (!district || !tehsil || !name) return null;

          return {
            id: String(row.id),
            code: row.uc_code,
            district,
            tehsil,
            name,
          };
        })
        .filter(Boolean)
        .sort(
          (left, right) =>
            left.district.localeCompare(right.district) ||
            left.tehsil.localeCompare(right.tehsil) ||
            left.name.localeCompare(right.name),
        );

      if (rows.length === 0) {
        throw new Error(
          'No district, tehsil, and union council records were found.',
        );
      }

      return rows;
    },
  });

  const areas = areasQuery.data || [];
  const districts = useMemo(
    () => [...new Set(areas.map((area) => area.district))],
    [areas],
  );
  const activeDistrict = selectedDistrict || districts[0] || '';
  const councilsInDistrict = useMemo(
    () => areas.filter((area) => area.district === activeDistrict),
    [activeDistrict, areas],
  );
  const currentUc =
    councilsInDistrict.find((area) => area.id === selectedUcId) ||
    councilsInDistrict[0] ||
    null;

  const treeCountQuery = useQuery({
    queryKey: [
      'union-council-tree-count',
      currentUc?.id,
      currentUc?.district,
      currentUc?.name,
      currentUc?.tehsil,
    ],
    enabled: Boolean(currentUc),
    staleTime: 60 * 1000,
    retry: false,
    queryFn: async () => {
      const { data, error } = await supabase.rpc(
        'get_union_council_tree_count',
        {
          p_union_council: currentUc.name,
          p_tehsil: currentUc.tehsil,
        },
      );

      if (error) throw error;

      const count = Number(data);
      if (!Number.isFinite(count)) {
        throw new Error('Supabase returned an invalid tree count.');
      }

      return count;
    },
  });

  const treesInUc = treeCountQuery.data ?? 0;
  const isLoadingAreas = areasQuery.isLoading;
  const isLoadingTreeCount = treeCountQuery.isFetching;
  const treeCountError = treeCountQuery.error?.message || '';
  const areasError = areasQuery.error?.message || '';

  const handleDistrictChange = (event) => {
    const district = event.target.value;
    const firstCouncil = areas.find((area) => area.district === district);
    setSelectedDistrict(district);
    setSelectedUcId(firstCouncil?.id || '');
  };

  const nextStepState = {
    ...location.state,
    city: currentUc?.district || '',
    district: currentUc?.district || '',
    tehsil: currentUc?.tehsil || '',
    unionCouncil: currentUc?.name || '',
    unionCouncilCode: currentUc?.code || '',
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface antialiased">
      <PageSeo
        title="Select Planting Area | RUBABA"
        description="Choose a district and Union Council for your RUBABA tree planting order."
        noindex
      />
      <header className="sticky top-0 z-30 bg-surface-lowest/95 backdrop-blur-sm border-b border-outline-variant">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-3">
            <Link
              to={`/add-to-cart/${routeId}`}
              aria-label="Back to previous step"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low text-on-surface-container hover:bg-primary-container transition-colors duration-150"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </Link>

            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-flex items-center gap-1.5 text-primary font-headline text-sm font-bold">
                <Trees className="w-4 h-4" aria-hidden="true" />
                <span>Sabz Civic</span>
              </span>
              <span className="hidden sm:inline text-outline-variant">•</span>
              <span className="font-label text-xs sm:text-sm font-semibold text-primary tabular-nums">
                Step 2 of 4: Area
              </span>
            </div>

            <span className="w-10" aria-hidden="true" />
          </div>

          <div
            className="w-full h-1.5 rounded-full bg-surface-container-low overflow-hidden"
            role="progressbar"
            aria-valuenow={50}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Step 2 of 4: Area"
          >
            <div className="h-full w-1/2 rounded-full bg-primary transition-all duration-300" />
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 lg:pt-12 pb-32 sm:pb-16 flex flex-col gap-6 sm:gap-8">
        <section className="flex flex-col gap-2">
          <h1 className="font-headline text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary text-balance">
            Where should we plant?
          </h1>
          <p className="font-body text-sm sm:text-base text-on-surface-variant text-pretty max-w-2xl">
            Choose your Union Council so our local nursery partner
            plants your tree in your neighbourhood.
          </p>
        </section>

        <section className="bg-surface-lowest rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-outline-variant/60 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-5">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="district-select"
                className="font-label text-xs sm:text-sm font-semibold text-on-surface"
              >
                Select District
              </label>
              <select
                id="district-select"
                value={activeDistrict}
                onChange={handleDistrictChange}
                disabled={isLoadingAreas || districts.length === 0}
                className="w-full min-h-13 px-4 py-3 rounded-xl bg-surface border border-outline-variant text-on-surface font-body text-base focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              >
                {districts.map((district) => (
                  <option key={district} value={district}>
                    {district}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="uc-select"
                className="font-label text-xs sm:text-sm font-semibold text-on-surface"
              >
                Select Union Council
              </label>
              <select
                id="uc-select"
                value={currentUc?.id || ''}
                onChange={(event) => setSelectedUcId(event.target.value)}
                disabled={isLoadingAreas || councilsInDistrict.length === 0}
                className="w-full min-h-13 px-4 py-3 rounded-xl bg-surface border border-outline-variant text-on-surface font-body text-base focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              >
                {councilsInDistrict.map((uc) => (
                  <option key={uc.id} value={uc.id}>
                    {uc.code ? `${uc.code} — ${uc.name}` : uc.name}
                  </option>
                ))}
              </select>
            </div>

            {(isLoadingAreas || areasError) && (
              <p
                role={areasError ? 'alert' : 'status'}
                className={`text-sm ${areasError ? 'text-red-700' : 'text-on-surface-variant'}`}
              >
                {isLoadingAreas
                  ? 'Loading districts and union councils...'
                  : areasError}
              </p>
            )}

            <div className="hidden sm:block md:col-span-2 lg:col-span-1 pt-2">
              <Link
                to={`/select-details/${routeId}`}
                state={nextStepState}
                aria-disabled={!currentUc || isLoadingAreas}
                onClick={(event) => {
                  if (!currentUc || isLoadingAreas) event.preventDefault();
                }}
                className={`w-full inline-flex items-center justify-center gap-2 min-h-13 px-6 py-3 rounded-xl bg-primary text-on-primary font-label text-base font-semibold hover:bg-primary-hover active:scale-[0.99] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary shadow-[0_4px_20px_rgba(0,0,0,0.08)] ${!currentUc || isLoadingAreas ? 'pointer-events-none opacity-50' : ''}`}
              >
                <span>Next: Your Details</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-5 flex flex-col gap-4">
            <div
              className="rounded-xl bg-primary-container text-on-primary-container p-5 sm:p-6 flex items-start gap-3.5"
              role="status"
            >
              <span className="w-11 h-11 rounded-full bg-surface-lowest text-primary flex items-center justify-center shrink-0 shadow-xs">
                <Trees className="w-5 h-5" aria-hidden="true" />
              </span>

              <div className="flex flex-col gap-1">
                <p className="font-title text-base sm:text-lg font-bold text-primary tabular-nums">
                  {treeCountError
                    ? 'Tree count unavailable'
                    : isLoadingTreeCount
                      ? 'Loading tree count...'
                      : `${treesInUc.toLocaleString('en-US')} ${treesInUc === 1 ? 'tree' : 'trees'} already pledged`}
                </p>
                <p className="font-body text-sm text-on-primary-container text-pretty">
                  {currentUc
                    ? <>in <span className="font-semibold">{currentUc.name}</span> ({currentUc.tehsil}, {currentUc.district}) this season.</>
                    : 'Select a district and union council to see planting totals.'}
                </p>
                {treeCountError && (
                  <p role="alert" className="text-xs text-red-700">
                    {treeCountError}
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-xl bg-surface-container-low border border-outline-variant/60 p-4 sm:p-5 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-primary font-label text-xs font-bold uppercase tracking-wider">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Local Nursery Allocation</span>
              </div>
              <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Your pledge is automatically grouped under{' '}
                <span className="font-semibold text-on-surface">
                  {currentUc?.name || 'your selected union council'}
                </span>{' '}
                in {currentUc?.tehsil || 'your selected tehsil'} so local
                plantation volunteers receive the exact sapling count for your
                area.
              </p>
              <div className="flex items-center gap-4 pt-1 text-xs font-label font-medium text-on-surface-variant">
                <span className="inline-flex items-center gap-1">
                  <Sprout className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  Native Species
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  Verified UC Team
                </span>
              </div>
            </div>
          </aside>
        </section>
      </main>

      <footer className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-surface-lowest/95 backdrop-blur-sm border-t border-outline-variant">
        <div className="px-4 py-3">
          <Link
            to={`/select-details/${routeId}`}
            state={nextStepState}
            aria-disabled={!currentUc || isLoadingAreas}
            onClick={(event) => {
              if (!currentUc || isLoadingAreas) event.preventDefault();
            }}
            className="w-full inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3 rounded-xl bg-primary text-on-primary font-label text-[15px] font-semibold hover:bg-primary-hover active:scale-[0.99] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
          >
            <span>Next: Your Details</span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
        </div>
      </footer>
      <Footer/>
    </div>
  );
}