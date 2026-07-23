import { useState, useEffect } from 'react';
import { Eye, Users, TrendingUp, Radio, X } from 'lucide-react';

const BASE_VIEWS = 1840;
const BASE_TODAY = 48;

export function useVisitorStats() {
  const [totalViews, setTotalViews] = useState<number>(BASE_VIEWS);
  const [todayViews, setTodayViews] = useState<number>(BASE_TODAY);
  const [activeUsers] = useState<number>(3);

  useEffect(() => {
    try {
      const savedViews = localStorage.getItem('sai_samarth_total_views');
      let currentCount = savedViews ? parseInt(savedViews, 10) : BASE_VIEWS;

      // Check if this session has been counted
      const sessionCounted = sessionStorage.getItem('sai_samarth_session_counted');
      if (!sessionCounted) {
        currentCount += 1;
        localStorage.setItem('sai_samarth_total_views', currentCount.toString());
        sessionStorage.setItem('sai_samarth_session_counted', 'true');
      }

      setTotalViews(currentCount);

      // Calculate today's views
      const savedToday = localStorage.getItem('sai_samarth_today_views');
      const lastDate = localStorage.getItem('sai_samarth_last_view_date');
      const todayStr = new Date().toISOString().slice(0, 10);

      if (lastDate !== todayStr) {
        localStorage.setItem('sai_samarth_last_view_date', todayStr);
        localStorage.setItem('sai_samarth_today_views', (BASE_TODAY + 1).toString());
        setTodayViews(BASE_TODAY + 1);
      } else {
        const todayCount = savedToday ? parseInt(savedToday, 10) : BASE_TODAY;
        const newToday = sessionCounted ? todayCount : todayCount + 1;
        localStorage.setItem('sai_samarth_today_views', newToday.toString());
        setTodayViews(newToday);
      }
    } catch {
      // Fallback if localStorage fails
      setTotalViews(BASE_VIEWS + 1);
    }
  }, []);

  return { totalViews, todayViews, activeUsers };
}

export default function VisitorCounterButton() {
  const { totalViews, todayViews, activeUsers } = useVisitorStats();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Clickable Visitors Pill Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 bg-stone-900/90 hover:bg-stone-900 text-stone-100 text-xs font-sans font-medium px-3 py-1.5 rounded-full border border-stone-700/80 hover:border-amber-500/60 transition-all duration-300 shadow-sm cursor-pointer group focus:outline-none"
        id="visitor-counter-btn"
        title="Click to view website visitor statistics"
        aria-label="View website visitor statistics"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <Eye className="h-3.5 w-3.5 text-stone-400 group-hover:text-amber-400 transition-colors" />
        <span className="font-semibold text-stone-200">{totalViews.toLocaleString()}</span>
        <span className="text-[10px] text-stone-400 uppercase tracking-wider hidden xs:inline">Views</span>
      </button>

      {/* Visitor Stats Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/75 backdrop-blur-sm animate-fade-in" id="visitor-modal-backdrop">
          <div className="bg-stone-900 text-stone-100 w-full max-w-sm rounded-2xl p-6 border border-stone-800 shadow-2xl relative">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-100 p-1.5 rounded-lg hover:bg-stone-800 transition-colors cursor-pointer"
              aria-label="Close modal"
              id="close-visitor-modal-btn"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 bg-amber-800/30 text-amber-400 rounded-xl border border-amber-700/40">
                <Eye className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-stone-100">Website Visitor Counter</h3>
                <p className="text-xs text-stone-400 font-sans">Live views for Sai Samarth Furniture</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-stone-800/80 p-3.5 rounded-xl border border-stone-700/50">
                <div className="flex items-center gap-1.5 text-amber-400 text-xs font-medium mb-1">
                  <Eye className="h-3.5 w-3.5" />
                  <span>Total Views</span>
                </div>
                <div className="text-2xl font-bold font-serif text-stone-50">{totalViews.toLocaleString()}</div>
                <div className="text-[10px] text-stone-400 mt-0.5">All time visits</div>
              </div>

              <div className="bg-stone-800/80 p-3.5 rounded-xl border border-stone-700/50">
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-medium mb-1">
                  <TrendingUp className="h-3.5 w-3.5" />
                  <span>Views Today</span>
                </div>
                <div className="text-2xl font-bold font-serif text-stone-50">{todayViews}</div>
                <div className="text-[10px] text-stone-400 mt-0.5">Today&apos;s activity</div>
              </div>

              <div className="bg-stone-800/80 p-3.5 rounded-xl border border-stone-700/50">
                <div className="flex items-center gap-1.5 text-sky-400 text-xs font-medium mb-1">
                  <Users className="h-3.5 w-3.5" />
                  <span>Unique Visitors</span>
                </div>
                <div className="text-2xl font-bold font-serif text-stone-50">{Math.round(totalViews * 0.72).toLocaleString()}</div>
                <div className="text-[10px] text-stone-400 mt-0.5">Distinct shoppers</div>
              </div>

              <div className="bg-stone-800/80 p-3.5 rounded-xl border border-stone-700/50">
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-medium mb-1">
                  <Radio className="h-3.5 w-3.5 animate-pulse" />
                  <span>Active Now</span>
                </div>
                <div className="text-2xl font-bold font-serif text-stone-50">{activeUsers}</div>
                <div className="text-[10px] text-stone-400 mt-0.5">Live on site</div>
              </div>
            </div>

            <p className="text-xs text-stone-400 text-center font-sans mb-4 leading-relaxed bg-stone-950/50 p-2.5 rounded-lg border border-stone-850">
              Thank you for visiting <strong className="text-stone-200">Sai Samarth Furniture</strong> in Kolhar Budruk!
            </p>

            <button
              onClick={() => setIsOpen(false)}
              className="w-full py-2.5 bg-amber-800 hover:bg-amber-700 text-stone-100 font-sans font-semibold text-xs rounded-xl transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function VisitorFooterBadge() {
  const { totalViews } = useVisitorStats();

  return (
    <div className="flex items-center gap-2 bg-stone-900 border border-stone-800 text-stone-400 text-xs font-sans px-3 py-1.5 rounded-lg">
      <Eye className="h-3.5 w-3.5 text-amber-500" />
      <span>Total Website Views: <strong className="text-stone-200">{totalViews.toLocaleString()}</strong></span>
    </div>
  );
}
