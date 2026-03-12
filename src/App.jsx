import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import RecordDialog from "./components/RecordDialog";
import Sidebar from "./components/Sidebar";
import Toast from "./components/Toast";
import Topbar from "./components/Topbar";
import { getTodayHeading } from "./lib/date";
import {
  buildDurationTrendData,
  buildInsights,
  buildIntensityData,
  buildLeaderboard,
  buildWeeklyBarData,
  buildWeeklyReport,
  getDashboardStats,
} from "./lib/metrics";
import { loadStoredState } from "./lib/storage";
import ChartsPage from "./pages/ChartsPage";
import DashboardPage from "./pages/DashboardPage";
import DevicesPage from "./pages/DevicesPage";
import LeaderboardPage from "./pages/LeaderboardPage";
import {
  addChartUsageSeconds,
  deleteRecordById,
  incrementLike,
  resetDemoData,
  restoreRecord,
  updateSettings,
  upsertRecord,
} from "./services/sleepLogService";

function App() {
  const [appState, setAppState] = useState(() => loadStoredState());
  const [activeTab, setActiveTab] = useState("dashboard");
  const [dialogState, setDialogState] = useState({ open: false, record: null });
  const [toast, setToast] = useState({ open: false, message: "", showUndo: false });
  const [tooltip, setTooltip] = useState({ visible: false, text: "" });
  const [pendingDeletion, setPendingDeletion] = useState(null);

  const tooltipTimerRef = useRef(null);
  const toastTimerRef = useRef(null);
  const deleteUndoTimerRef = useRef(null);
  const chartStartedAtRef = useRef(null);

  const dashboardStats = useMemo(
    () => getDashboardStats(appState.records, appState.chartUsage),
    [appState.records, appState.chartUsage]
  );
  const insights = useMemo(
    () => buildInsights(dashboardStats.todayRecords, dashboardStats.chartSecondsToday),
    [dashboardStats]
  );
  const weeklyBarData = useMemo(() => buildWeeklyBarData(appState.records), [appState.records]);
  const intensityData = useMemo(() => buildIntensityData(appState.records), [appState.records]);
  const durationTrendData = useMemo(() => buildDurationTrendData(appState.records), [appState.records]);
  const rankings = useMemo(
    () => buildLeaderboard(appState.records, appState.socialLikes, appState.settings),
    [appState.records, appState.settings, appState.socialLikes]
  );
  const weeklyReport = useMemo(() => buildWeeklyReport(appState.records), [appState.records]);
  const profileName = appState.settings.anonymousMode
    ? appState.settings.profile.alias
    : appState.settings.profile.name;

  useEffect(() => {
    document.body.dataset.theme = appState.settings.theme;
  }, [appState.settings.theme]);

  function showTooltip(text) {
    clearTimeout(tooltipTimerRef.current);
    setTooltip({ visible: true, text });
    tooltipTimerRef.current = setTimeout(() => {
      setTooltip({ visible: false, text: "" });
    }, 2200);
  }

  function showToast(message, showUndo = false, keepVisibleMs = 2600) {
    clearTimeout(toastTimerRef.current);
    setToast({ open: true, message, showUndo });

    if (!showUndo) {
      toastTimerRef.current = setTimeout(() => {
        setToast({ open: false, message: "", showUndo: false });
      }, keepVisibleMs);
    }
  }

  function hideToast() {
    clearTimeout(toastTimerRef.current);
    setToast({ open: false, message: "", showUndo: false });
  }

  const flushChartUsage = useCallback(() => {
    if (!chartStartedAtRef.current) {
      return;
    }

    const seconds = Math.max(1, Math.round((Date.now() - chartStartedAtRef.current) / 1000));
    chartStartedAtRef.current = null;
    setAppState((current) => addChartUsageSeconds(current, seconds));
  }, []);

  useEffect(() => {
    function handleVisibilityChange() {
      if (document.hidden) {
        flushChartUsage();
      }
    }

    window.addEventListener("beforeunload", flushChartUsage);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("beforeunload", flushChartUsage);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      clearTimeout(tooltipTimerRef.current);
      clearTimeout(toastTimerRef.current);
      clearTimeout(deleteUndoTimerRef.current);
    };
  }, [flushChartUsage]);

  function handleTabChange(tabName) {
    if (tabName === activeTab) {
      return;
    }

    if (activeTab === "charts") {
      flushChartUsage();
    }

    setActiveTab(tabName);

    if (tabName === "charts") {
      chartStartedAtRef.current = Date.now();
    }
  }

  function handleResetDemo() {
    setAppState((current) => resetDemoData(current));
    showToast("已重置为演示数据");
  }

  function handleSaveRecord(payload) {
    setAppState((current) => upsertRecord(current, payload, dialogState.record?.id));
    setDialogState({ open: false, record: null });
  }

  function handleDeleteRecord(recordId) {
    setAppState((current) => {
      const { nextState, removedRecord } = deleteRecordById(current, recordId);

      if (removedRecord) {
        setPendingDeletion(removedRecord);
        clearTimeout(deleteUndoTimerRef.current);
        deleteUndoTimerRef.current = setTimeout(() => {
          setPendingDeletion(null);
          hideToast();
        }, 5000);
        showToast("记录已删除，可在 5 秒内撤销", true, 5000);
      }

      return nextState;
    });
  }

  function handleUndoDelete() {
    if (!pendingDeletion) {
      return;
    }

    clearTimeout(deleteUndoTimerRef.current);
    setAppState((current) => restoreRecord(current, pendingDeletion));
    setPendingDeletion(null);
    hideToast();
  }

  function handleLike(userId) {
    setAppState((current) => {
      const target = current.socialLikes.find((item) => item.id === userId);
      const nextState = incrementLike(current, userId);
      if (target) {
        showToast(`已为 ${target.name} 点赞`);
      }
      return nextState;
    });
  }

  const pageProps = {
    dashboard: (
      <DashboardPage
        heading={getTodayHeading()}
        insights={insights}
        onDeleteRecord={handleDeleteRecord}
        onEditRecord={(record) => setDialogState({ open: true, record })}
        onShowTooltip={showTooltip}
        records={appState.records}
        stats={dashboardStats}
      />
    ),
    charts: (
      <ChartsPage
        durationTrendData={durationTrendData}
        intensityData={intensityData}
        onShowTooltip={showTooltip}
        weeklyBarData={weeklyBarData}
      />
    ),
    leaderboard: (
      <LeaderboardPage
        enabled={appState.settings.leaderboardEnabled}
        onLike={handleLike}
        rankings={rankings}
        weeklyReport={weeklyReport}
      />
    ),
    devices: <DevicesPage />,
  };

  return (
    <div className="app-shell">
      <Sidebar
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onToggleAnonymous={() => setAppState((current) => updateSettings(current, { anonymousMode: !current.settings.anonymousMode }))}
        onToggleLeaderboard={() =>
          setAppState((current) => updateSettings(current, { leaderboardEnabled: !current.settings.leaderboardEnabled }))
        }
        onToggleTheme={() =>
          setAppState((current) =>
            updateSettings(current, { theme: current.settings.theme === "light" ? "dark" : "light" })
          )
        }
        profileName={profileName}
        settings={appState.settings}
      />

      <main className="main-view">
        <Topbar
          activeTab={activeTab}
          onCreate={() => setDialogState({ open: true, record: null })}
          onSeed={handleResetDemo}
        />

        {pageProps[activeTab]}
      </main>

      <RecordDialog
        key={`${dialogState.record?.id || "new"}-${dialogState.open ? "open" : "closed"}`}
        onClose={() => setDialogState({ open: false, record: null })}
        onSave={handleSaveRecord}
        open={dialogState.open}
        record={dialogState.record}
      />

      <Toast message={toast.message} onUndo={handleUndoDelete} open={toast.open} showUndo={toast.showUndo} />

      {tooltip.visible && <div className="tooltip">{tooltip.text}</div>}
    </div>
  );
}

export default App;
