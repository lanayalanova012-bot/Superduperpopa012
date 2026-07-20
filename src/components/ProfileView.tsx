import React from "react";
import { User, AlertTriangle, RefreshCw } from "lucide-react";
import { UserProfile } from "../types";

interface ProfileViewProps {
  userProfile: UserProfile | null;
  profileDetailedAnalysis: string;
  profileImageSceneDescription: string;
  profilePlotContext: string;
  openEditProfile: () => void;
  handleResetData: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  userProfile,
  profileDetailedAnalysis,
  profileImageSceneDescription,
  profilePlotContext,
  openEditProfile,
  handleResetData
}) => {
  if (!userProfile) return null;

  return (
    <div id="profile-view-container" className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 bg-neutral-950">
      <div className="max-w-xl mx-auto space-y-5">
        
        {/* Title */}
        <div id="profile-title-section" className="space-y-1.5 text-left">
          <div className="flex items-center gap-2 text-indigo-400">
            <User className="w-5 h-5 text-indigo-400" />
            <span className="font-bold uppercase tracking-wider text-xs">Личный кабинет Героя</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">Профиль и Настройки</h2>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Здесь вы можете просмотреть свои параметры, изменить внешность главного героя или полностью перезапустить симуляцию.
          </p>
        </div>

        {/* Main Profile Info Card */}
        <div id="profile-main-card" className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 space-y-4 shadow-xl relative overflow-hidden">
          {/* Decorative radial gradient */}
          <div className="absolute -right-24 -top-24 w-48 h-48 rounded-full bg-indigo-600/10 blur-3xl pointer-events-none"></div>
          
          <div className="flex items-start gap-4">
            {userProfile.photo ? (
              <img 
                src={userProfile.photo} 
                alt={userProfile.name} 
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-xl object-cover border border-neutral-700/60 shadow-inner"
              />
            ) : (
              <div className="w-14 h-14 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center font-black text-lg text-white shadow-md shadow-indigo-950/30">
                {userProfile.name ? userProfile.name.charAt(0).toUpperCase() : "Г"}
              </div>
            )}
            
            <div className="space-y-1 text-left min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-neutral-100 truncate">{userProfile.name}</h3>
                <span className="bg-indigo-500/10 text-indigo-400 text-[10px] px-2 py-0.5 rounded-full font-bold border border-indigo-500/10">{userProfile.age} лет</span>
              </div>
              <p className="text-xs text-neutral-400 font-semibold">{userProfile.gender}</p>
            </div>
          </div>

          <div className="border-t border-neutral-800/80 pt-4 space-y-3.5 text-left text-xs">
            <div>
              <span className="font-bold text-[9px] text-neutral-500 uppercase tracking-wider block mb-1">🎭 Черты характера:</span>
              <div className="flex flex-wrap gap-1">
                {(userProfile.traits || "").split(",").filter(Boolean).map((trait, idx) => (
                  <span key={idx} className="bg-neutral-950 border border-neutral-800 text-neutral-300 px-2.5 py-1 rounded-lg text-[10px] font-medium">
                    ✨ {trait.trim()}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="font-bold text-[9px] text-neutral-500 uppercase tracking-wider block mb-1">📖 Короткая Биография:</span>
              <p className="text-neutral-300 leading-relaxed bg-neutral-950/50 p-2.5 border border-neutral-800/30 rounded-xl">
                {userProfile.bio}
              </p>
            </div>
          </div>
        </div>

        {/* Physical traits and appearance */}
        <div id="profile-appearance-card" className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 space-y-4 shadow-xl text-left">
          <h3 className="font-bold text-xs text-neutral-200 uppercase tracking-wider flex items-center gap-1.5 border-b border-neutral-800 pb-2">
            <span>🍓 Параметры Внешности:</span>
          </h3>

          {/* Привлекательность ГГ */}
          <div className="bg-gradient-to-r from-rose-950/20 to-indigo-950/20 border border-rose-500/10 p-4 rounded-xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                <span>🔥</span> Уровень Привлекательности ГГ
              </span>
              <span className="text-sm font-extrabold text-rose-400">{userProfile.attractiveness ?? 80}%</span>
            </div>
            <div className="w-full bg-neutral-950 h-2 rounded-full overflow-hidden border border-neutral-800">
              <div 
                className="bg-gradient-to-r from-rose-500 to-indigo-500 h-full transition-all duration-300" 
                style={{ width: `${userProfile.attractiveness ?? 80}%` }}
              ></div>
            </div>
            <p className="text-[10px] text-neutral-400 leading-normal">
              Барометр красоты вашей героини. Высокий балл (75-100%) вызывает у мужских персонажей непреодолимое вожделение и откровенный, нефильтрованный флирт, а муж Макс начинает безумно ревновать. Вы можете настроить этот балл при редактировании анкеты.
            </p>
          </div>

          <div className="grid grid-cols-2 xs:grid-cols-3 gap-2.5 text-center">
            {userProfile.appearance?.face && (
              <div className="bg-neutral-950 border border-neutral-800/60 p-2.5 rounded-xl">
                <span className="text-[9px] text-neutral-500 uppercase font-semibold block">Лицо</span>
                <span className="text-xs font-bold text-neutral-200">{userProfile.appearance.face}</span>
              </div>
            )}
            {userProfile.appearance?.chest && (
              <div className="bg-neutral-950 border border-neutral-800/60 p-2.5 rounded-xl">
                <span className="text-[9px] text-neutral-500 uppercase font-semibold block">Грудь</span>
                <span className="text-xs font-bold text-neutral-200">{userProfile.appearance.chest}</span>
              </div>
            )}
            {userProfile.appearance?.waist && (
              <div className="bg-neutral-950 border border-neutral-800/60 p-2.5 rounded-xl">
                <span className="text-[9px] text-neutral-500 uppercase font-semibold block">Талия</span>
                <span className="text-xs font-bold text-neutral-200">{userProfile.appearance.waist}</span>
              </div>
            )}
            {userProfile.appearance?.hips && (
              <div className="bg-neutral-950 border border-neutral-800/60 p-2.5 rounded-xl">
                <span className="text-[9px] text-neutral-500 uppercase font-semibold block">Бёдра</span>
                <span className="text-xs font-bold text-neutral-200">{userProfile.appearance.hips}</span>
              </div>
            )}
            {userProfile.appearance?.intimate && (
              <div className="bg-neutral-950 border border-neutral-800/60 p-2.5 rounded-xl">
                <span className="text-[9px] text-neutral-500 uppercase font-semibold block">Интим. зоны</span>
                <span className="text-xs font-bold text-neutral-200">{userProfile.appearance.intimate}</span>
              </div>
            )}
            {userProfile.appearance?.legs && (
              <div className="bg-neutral-950 border border-neutral-800/60 p-2.5 rounded-xl">
                <span className="text-[9px] text-neutral-500 uppercase font-semibold block">Ноги</span>
                <span className="text-xs font-bold text-neutral-200">{userProfile.appearance.legs}</span>
              </div>
            )}
          </div>

          {userProfile.appearance?.overall && (
            <div className="bg-neutral-950 border border-neutral-800/60 p-3 rounded-xl space-y-1">
              <span className="text-[9px] text-neutral-500 uppercase font-semibold block">Общее состояние:</span>
              <p className="text-xs text-neutral-300 leading-relaxed">{userProfile.appearance.overall}</p>
            </div>
          )}

          {/* Button to open edit modal */}
          <button
            id="open-edit-profile-button"
            onClick={openEditProfile}
            className="w-full mt-2 py-3 bg-neutral-950 hover:bg-neutral-850 border border-neutral-800 rounded-xl text-indigo-400 font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-[0.98]"
          >
            <span>📝 Редактировать анкету и фото</span>
          </button>
        </div>

        {/* AI Detailed Analysis section on mobile profile */}
        {(profileDetailedAnalysis || profileImageSceneDescription || profilePlotContext) && (
          <div id="ai-analysis-card" className="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl space-y-4 text-left">
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-neutral-800 pb-2">
              <span>🔮 Углубленный ИИ-Анализ Внешности:</span>
            </span>
            
            <div className="space-y-3">
              {profileDetailedAnalysis && (
                <div className="bg-indigo-950/20 border border-indigo-900/30 p-3.5 rounded-xl space-y-1">
                  <span className="font-bold text-[9px] text-indigo-300 uppercase tracking-wider block">🎨 Психофизический Анализ & Харизма:</span>
                  <p className="text-neutral-300 text-[11px] leading-relaxed whitespace-pre-wrap">{profileDetailedAnalysis}</p>
                </div>
              )}

              {profileImageSceneDescription && (
                <div className="bg-purple-950/20 border border-purple-900/30 p-3.5 rounded-xl space-y-1">
                  <span className="font-bold text-[9px] text-purple-300 uppercase tracking-wider block">📸 Описание сцены & одежды на фото:</span>
                  <p className="text-neutral-300 text-[11px] leading-relaxed whitespace-pre-wrap">{profileImageSceneDescription}</p>
                </div>
              )}

              {profilePlotContext && (
                <div className="bg-rose-950/20 border border-rose-900/30 p-3.5 rounded-xl space-y-1">
                  <span className="font-bold text-[9px] text-rose-300 uppercase tracking-wider block">📖 Влияние на Сюжет & Реакции Окружающих:</span>
                  <p className="text-neutral-300 text-[11px] leading-relaxed whitespace-pre-wrap">{profilePlotContext}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* DANGER ZONE - Game Reset Button with huge safe touch target */}
        <div id="danger-zone-card" className="bg-red-950/20 border border-red-900/50 rounded-2xl p-5 space-y-4 text-left shadow-xl shadow-red-950/10">
          <div className="flex items-center gap-2 text-red-400 border-b border-red-900/30 pb-2">
            <AlertTriangle className="w-5 h-5 animate-pulse text-red-500" />
            <span className="font-extrabold uppercase tracking-wider text-xs text-red-400">Опасная зона</span>
          </div>

          <p className="text-[11px] text-neutral-300 leading-relaxed">
            Вы можете полностью стереть текущую игру и начать заново. Это безвозвратно сотрет все ваши переписки, созданных персонажей, шкалы отношений и сюжетные сводки Рассказчика.
          </p>

          <button
            id="reset-game-button"
            onClick={handleResetData}
            className="w-full py-4 bg-red-600 hover:bg-red-500 text-white rounded-xl font-bold text-xs sm:text-sm tracking-wide transition-all duration-150 cursor-pointer shadow-lg shadow-red-950/35 flex items-center justify-center gap-2.5 active:scale-[0.98] min-h-[50px]"
          >
            <RefreshCw className="w-4 h-4" />
            <span>НАЧАТЬ ВСЁ СНАЧАЛА</span>
          </button>
        </div>

      </div>
    </div>
  );
};
