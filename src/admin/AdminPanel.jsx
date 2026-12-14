import React from 'react';
import { Edit3, LayoutDashboard, Lock, LogOut, Trash2, Upload } from 'lucide-react';
import AdminInbox from '../chat/AdminInbox';
import { TextEditorPanel } from './TextEditing';
import {
  ACCEPTED_CONTENT_TYPES,
  DEFAULT_GRADES,
  DEFAULT_LEVELS,
  DEFAULT_MEDIA_TYPES,
  LANGUAGE_OPTIONS
} from '../App';

// Panela Rêveber (/reveber). Ziyaretvan vê nabînin, ji ber vê yekê ew cuda tê barkirin.
// Hemû rewş û fonksiyon ji App wek props tên.
export default function AdminPanel(props) {
  const {
    adminDictQuery,
    adminDictRows,
    adminEmail,
    adminPassword,
    allDictionaryWords,
    authLoading,
    categories,
    category,
    confirmAdminPassword,
    contentUrl,
    customTranslations,
    description,
    dictMsg,
    dictTotalWords,
    editingDictEn,
    editingDictExample,
    editingDictKey,
    editingDictKu,
    editingDictPos,
    editingDictTr,
    editingDictWord,
    editingMaterialId,
    exCorrectAnswer,
    exExplanation,
    exImageUrl,
    exMsg,
    exOptionsRaw,
    exQuestion,
    exSaving,
    exType,
    exUnitTitle,
    exercises,
    formMessage,
    grade,
    handleAddDictionaryEntry,
    handleAdminLogin,
    handleAdminLogout,
    handleAdminPasswordUpdate,
    handleContentFileUpload,
    handleCreateExercise,
    handleDeleteExercise,
    handleDeleteMaterial,
    handleEditMaterial,
    handleForgotPassword,
    handleGuidePdfUpload,
    handleResetAllGamesInAdmin,
    handleResetSiteText,
    handleSaveEditedDictEntry,
    handleSaveMaterial,
    handleSaveSiteText,
    handleStartEditDictEntry,
    handleThumbFileUpload,
    isAdmin,
    isPasswordRecovery,
    level,
    loadMigrationInfo,
    materials,
    mediaType,
    migrationBusy,
    migrationInfo,
    migrationMsg,
    newAdminPassword,
    newDictExample,
    newDictMeaningEn,
    newDictMeaningKu,
    newDictMeaningTr,
    newDictPos,
    newDictWord,
    passcodeError,
    recoveryEmailSent,
    refreshChatUnread,
    resetMaterialForm,
    runMigration,
    saving,
    selectedLang,
    setAdminDictQuery,
    setAdminEmail,
    setAdminPassword,
    setCategory,
    setConfirmAdminPassword,
    setContentUrl,
    setDescription,
    setEditingDictEn,
    setEditingDictExample,
    setEditingDictId,
    setEditingDictKey,
    setEditingDictKu,
    setEditingDictPos,
    setEditingDictTr,
    setEditingDictWord,
    setEditingGameExercise,
    setExCorrectAnswer,
    setExExplanation,
    setExImageUrl,
    setExOptionsRaw,
    setExQuestion,
    setExType,
    setExUnitTitle,
    setGrade,
    setLevel,
    setMediaType,
    setNewAdminPassword,
    setNewDictExample,
    setNewDictMeaningEn,
    setNewDictMeaningKu,
    setNewDictMeaningTr,
    setNewDictPos,
    setNewDictWord,
    setTeacherGuide,
    setThumbnailUrl,
    setTitle,
    siteText,
    teacherGuide,
    textCatalog,
    textCatalogIndex,
    thumbnailUrl,
    title,
    ui,
    uploadConfig,
    uploadLimitText,
    uploadPercent,
    uploadSizeMsg,
    uploadingContent,
    uploadingGuidePdf,
    uploadingThumb
  } = props;

  return (
    <section className="space-y-6">
      {!isAdmin ? (
        <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 text-lg font-black text-slate-900">
            <Lock className="w-5 h-5 text-brand-700" />
            <span>{isPasswordRecovery ? 'Yeni yönetici şifresi belirle' : ui.admin_login_title}</span>
          </div>
          <p className="text-xs text-slate-500">
            {isPasswordRecovery
              ? 'E-postanıza gelen güvenli bağlantıyı doğruladınız. Yeni şifrenizi belirleyin.'
              : 'Yönetici hesabınızın e-posta adresi ve şifresiyle giriş yapın.'}
          </p>

          {passcodeError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
              {passcodeError}
            </div>
          )}
          {recoveryEmailSent && !isPasswordRecovery && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
              Şifre yenileme bağlantısı e-posta adresinize gönderildi. Gelen kutunuzu ve spam klasörünü kontrol edin.
            </div>
          )}

          {isPasswordRecovery ? (
            <form onSubmit={handleAdminPasswordUpdate} className="space-y-3">
              <input aria-label="Yeni şifre (en az 8 karakter)"
                type="password"
                autoComplete="new-password"
                value={newAdminPassword}
                onChange={(e) => setNewAdminPassword(e.target.value)}
                placeholder="Yeni şifre (en az 8 karakter)"
                minLength={8}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <input aria-label="Yeni şifreyi tekrar yazın"
                type="password"
                autoComplete="new-password"
                value={confirmAdminPassword}
                onChange={(e) => setConfirmAdminPassword(e.target.value)}
                placeholder="Yeni şifreyi tekrar yazın"
                minLength={8}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 disabled:opacity-60 text-white text-sm font-extrabold"
              >
                {authLoading ? 'Şifre güncelleniyor…' : 'Yeni şifreyi kaydet'}
              </button>
            </form>
          ) : (
            <>
              <form onSubmit={handleAdminLogin} className="space-y-3">
                <input aria-label="E-posta adresi"
                  type="email"
                  autoComplete="username"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="E-posta adresi"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
                <input aria-label="Şifre"
                  type="password"
                  autoComplete="current-password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="Şifre"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 disabled:opacity-60 text-white text-sm font-extrabold"
                >
                  {authLoading ? 'Giriş yapılıyor…' : ui.admin_login_btn}
                </button>
              </form>
              <button
                type="button"
                onClick={handleForgotPassword}
                disabled={authLoading}
                className="w-full text-center text-sm font-bold text-brand-700 hover:underline disabled:opacity-60"
              >
                {authLoading ? 'E-posta gönderiliyor…' : 'Şifremi unuttum'}
              </button>
            </>
          )}
        </div>
      ) : (
        <>
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <LayoutDashboard className="w-5 h-5 text-brand-700" />
              <h1 className="text-lg sm:text-xl font-black text-slate-900">
                Panela Rêveberiyê (KurdiKlass)
              </h1>
            </div>

            <button
              type="button"
              onClick={handleAdminLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-slate-800"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{ui.admin_logout_btn}</span>
            </button>
          </div>

          {formMessage && (
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
              {formMessage}
            </div>
          )}

          <AdminInbox t={siteText} lang={selectedLang} onUnreadChange={refreshChatUnread} />

          <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
            <h2 className="text-sm font-black text-slate-900">Depoya dosyayan</h2>
            <p className="text-xs text-slate-700">
              {uploadConfig.r2
                ? `Dosyayên nû diçin Cloudflare R2. Herî zêde ${uploadLimitText}.`
                : `Dosyayên nû hîn diçin Supabase. Herî zêde ${uploadLimitText}.`}
            </p>
            {migrationInfo && !migrationInfo.error && (
              <p className="text-xs text-slate-700">
                {`Li Supabase: ${Object.values(migrationInfo.buckets || {}).reduce((n, b) => n + (b.count || 0), 0)} dosya (${Math.round(Object.values(migrationInfo.buckets || {}).reduce((n, b) => n + (b.bytes || 0), 0) / 1048576)} MB). Malper ${migrationInfo.filesToMove} ji wan bi kar tîne.`}
              </p>
            )}
            {migrationMsg && (
              <p className="text-xs font-bold text-slate-800">{migrationMsg}</p>
            )}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={migrationBusy}
                onClick={loadMigrationInfo}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-slate-800 disabled:opacity-50"
              >
                {migrationBusy ? '...' : 'Dosyayên kevn bijmêre'}
              </button>
              {uploadConfig.r2 && migrationInfo?.filesToMove > 0 && (
                <button
                  type="button"
                  disabled={migrationBusy}
                  onClick={runMigration}
                  className="px-3 py-1.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-xs font-extrabold text-white disabled:opacity-50"
                >
                  {`${migrationInfo.filesToMove} dosyayan veguhezîne R2`}
                </button>
              )}
            </div>
          </div>

          {uploadPercent > 0 && (
            <div className="bg-white border border-slate-200 rounded-2xl p-3 space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Dosya tê barkirin...</span>
                <span>{uploadPercent}%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-brand-700 transition-all"
                  style={{ width: `${uploadPercent}%` }}
                />
              </div>
            </div>
          )}

          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-slate-900">
                {editingMaterialId
                  ? ui.admin_edit_material_title
                  : ui.admin_add_material_title}
              </h2>
              {editingMaterialId && (
                <button
                  type="button"
                  onClick={resetMaterialForm}
                  className="px-3 py-1 rounded-lg bg-slate-100 text-xs font-bold text-slate-700"
                >
                  Betal Bike
                </button>
              )}
            </div>

            <form
              onSubmit={handleSaveMaterial}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              <div className="sm:col-span-2">
                <label htmlFor="kk-adminpanel-1" className="block text-xs font-bold text-slate-700 mb-1">
                  {ui.admin_field_title}
                </label>
                <input id="kk-adminpanel-1"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label htmlFor="kk-adminpanel-2" className="block text-xs font-bold text-slate-700 mb-1">
                  {ui.admin_field_category}
                </label>
                <select id="kk-adminpanel-2"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.slug || c.name} value={c.slug || c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="kk-adminpanel-3" className="block text-xs font-bold text-slate-700 mb-1">
                  {ui.admin_field_media_type}
                </label>
                <select id="kk-adminpanel-3"
                  value={mediaType}
                  onChange={(e) => setMediaType(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                >
                  {DEFAULT_MEDIA_TYPES.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="kk-adminpanel-4" className="block text-xs font-bold text-slate-700 mb-1">
                  {ui.admin_field_level}
                </label>
                <select id="kk-adminpanel-4"
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                >
                  {DEFAULT_LEVELS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="kk-adminpanel-5" className="block text-xs font-bold text-slate-700 mb-1">
                  {ui.admin_field_grade}
                </label>
                <select id="kk-adminpanel-5"
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                >
                  {DEFAULT_GRADES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <label htmlFor="kk-adminpanel-6" className="block text-xs font-bold text-slate-700 mb-1">
                  {ui.admin_field_description}
                </label>
                <textarea id="kk-adminpanel-6"
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="sm:col-span-2 flex gap-2">
                <input aria-label="URL-ya naverokê (Vîdyo, PDF, Slayt...)"
                  type="text"
                  value={contentUrl}
                  onChange={(e) => setContentUrl(e.target.value)}
                  placeholder="URL-ya naverokê (Vîdyo, PDF, Slayt...)"
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
                <label className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold cursor-pointer flex items-center gap-1.5 shrink-0">
                  <Upload className="w-3.5 h-3.5" />
                  <span>
                    {uploadingContent
                      ? '...'
                      : ui.admin_upload_content_btn}
                  </span>
                  <input
                    type="file"
                    accept={ACCEPTED_CONTENT_TYPES}
                    onChange={handleContentFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="sm:col-span-2 lg:col-span-3 -mt-2 space-y-2">
                <p className="text-xs text-slate-500">
                  {String(ui.upload_limit_hint || '').replace('{limit}', uploadLimitText)}
                </p>
                {uploadSizeMsg && (
                  <div
                    role="alert"
                    className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold"
                  >
                    {uploadSizeMsg}
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <input aria-label="URL-ya wêneyê bergê"
                  type="text"
                  value={thumbnailUrl}
                  onChange={(e) => setThumbnailUrl(e.target.value)}
                  placeholder="URL-ya wêneyê bergê"
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
                <label className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold cursor-pointer flex items-center gap-1 shrink-0">
                  <Upload className="w-3.5 h-3.5" />
                  <span>
                    {uploadingThumb ? '...' : ui.admin_upload_thumb_btn}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleThumbFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="kk-adminpanel-7" className="block text-xs font-bold text-slate-700 mb-1">
                  {ui.guide_heading}
                </label>
                <textarea id="kk-adminpanel-7"
                  rows={2}
                  value={teacherGuide}
                  onChange={(e) => setTeacherGuide(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="flex flex-col justify-end gap-2">
                <label className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold cursor-pointer flex items-center justify-center gap-1.5">
                  <Upload className="w-3.5 h-3.5" />
                  <span>
                    {uploadingGuidePdf
                      ? '...'
                      : ui.admin_upload_guide_pdf_btn}
                  </span>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={handleGuidePdfUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="sm:col-span-2 lg:col-span-3 flex justify-end">
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-extrabold"
                >
                  {saving
                    ? 'Tê tomarkirin...'
                    : editingMaterialId
                    ? ui.admin_update_material_btn
                    : ui.admin_save_material_btn}
                </button>
              </div>
            </form>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3">
            <h2 className="text-base font-black text-slate-900">
              Materyalên Tomarkirî ({materials.length})
            </h2>
            <div className="divide-y divide-slate-100">
              {materials.map((m) => (
                <div
                  key={m.id}
                  className="py-3 flex flex-wrap items-center justify-between gap-2"
                >
                  <div>
                    <div className="text-sm font-extrabold text-slate-900">
                      {m.title}
                    </div>
                    <div className="text-xs text-slate-500">
                      {m.category} • {m.media_type} • {m.level}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleEditMaterial(m)}
                      className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteMaterial(m.id)}
                      className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-black text-slate-900">
                Rêveberiya Lîstik û Rahênanan
              </h2>
              <button
                type="button"
                onClick={handleResetAllGamesInAdmin}
                className="px-3.5 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-extrabold"
              >
                Hemû Lîstikan Paqij Bike
              </button>
            </div>

            {exMsg && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                {exMsg}
              </div>
            )}

            <form
              onSubmit={handleCreateExercise}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              <div>
                <label htmlFor="kk-adminpanel-8" className="block text-xs font-bold text-slate-700 mb-1">
                  Navê Yekîneyê / Lîstikê
                </label>
                <input id="kk-adminpanel-8"
                  type="text"
                  value={exUnitTitle}
                  onChange={(e) => setExUnitTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label htmlFor="kk-adminpanel-9" className="block text-xs font-bold text-slate-700 mb-1">
                  Cureyê Rahênan / Lîstikê
                </label>
                <select id="kk-adminpanel-9"
                  value={exType}
                  onChange={(e) => setExType(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                >
                  <option value="choice">Hilbijartin (Choice)</option>
                  <option value="sentence">Hevok (Sentence)</option>
                  <option value="match">Hevberkirin (Match: Peyv=Wêne)</option>
                  <option value="first_letter">Tîpa Pêşîn (First Letter)</option>
                  <option value="memory">Lîstika Bîrê (Memory: Tîp=Peyv)</option>
                  <option value="missing_letter">Tîpa Kêm (Missing Letter)</option>
                  <option value="fill">Valahî Dagirtin (Fill)</option>
                </select>
              </div>

              <div>
                <label htmlFor="kk-adminpanel-10" className="block text-xs font-bold text-slate-700 mb-1">
                  Bersiva Rast
                </label>
                <input id="kk-adminpanel-10"
                  type="text"
                  required
                  value={exCorrectAnswer}
                  onChange={(e) => setExCorrectAnswer(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <label htmlFor="kk-adminpanel-11" className="block text-xs font-bold text-slate-700 mb-1">
                  Pirs / Sernav
                </label>
                <input id="kk-adminpanel-11"
                  type="text"
                  required
                  value={exQuestion}
                  onChange={(e) => setExQuestion(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="kk-adminpanel-12" className="block text-xs font-bold text-slate-700 mb-1">
                  Vebijêrk (Her rêzek yek)
                </label>
                <textarea id="kk-adminpanel-12"
                  rows={3}
                  value={exOptionsRaw}
                  onChange={(e) => setExOptionsRaw(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="space-y-3">
                <div>
                  <label htmlFor="kk-adminpanel-13" className="block text-xs font-bold text-slate-700 mb-1">
                    Peyva Armanc / Ravekirin
                  </label>
                  <input id="kk-adminpanel-13"
                    type="text"
                    value={exExplanation}
                    onChange={(e) => setExExplanation(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="kk-adminpanel-14" className="block text-xs font-bold text-slate-700 mb-1">
                    URL-ya Wêneyî
                  </label>
                  <input id="kk-adminpanel-14"
                    type="text"
                    value={exImageUrl}
                    onChange={(e) => setExImageUrl(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div className="sm:col-span-2 lg:col-span-3 flex justify-end">
                <button
                  type="submit"
                  disabled={exSaving}
                  className="px-5 py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-extrabold"
                >
                  {exSaving ? '...' : '+ Lîstik / Rahênan Zêde Bike'}
                </button>
              </div>
            </form>

            <div className="divide-y divide-slate-100 pt-2">
              {exercises.map((ex) => (
                <div
                  key={ex.id}
                  className="py-2.5 flex flex-wrap items-center justify-between gap-2"
                >
                  <div>
                    <span className="text-xs font-extrabold text-brand-700 mr-2">
                      [{ex.exercise_type}]
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      {ex.question_text}
                    </span>
                    <span className="text-xs text-slate-500 ml-2">
                      ({ex.unit_title})
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingGameExercise(ex)}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700"
                    >
                      Biguherîne
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteExercise(ex.id)}
                      className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-black text-slate-900">
              Rêveberiya Ferhengê (Peyva Nû Zêde Bike)
            </h2>

            {dictMsg && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                {dictMsg}
              </div>
            )}

            <form
              onSubmit={handleAddDictionaryEntry}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
            >
              <input aria-label="Peyv (Kurmancî)"
                type="text"
                required
                value={newDictWord}
                onChange={(e) => setNewDictWord(e.target.value)}
                placeholder="Peyv (Kurmancî)"
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <input aria-label="Cure (navdêr, lêker...)"
                type="text"
                value={newDictPos}
                onChange={(e) => setNewDictPos(e.target.value)}
                placeholder="Cure (navdêr, lêker...)"
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <input aria-label="Wate (Kurmancî)"
                type="text"
                value={newDictMeaningKu}
                onChange={(e) => setNewDictMeaningKu(e.target.value)}
                placeholder="Wate (Kurmancî)"
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <input aria-label="Karşılığı (Türkçe)"
                type="text"
                value={newDictMeaningTr}
                onChange={(e) => setNewDictMeaningTr(e.target.value)}
                placeholder="Karşılığı (Türkçe)"
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <input aria-label="Meaning (English)"
                type="text"
                value={newDictMeaningEn}
                onChange={(e) => setNewDictMeaningEn(e.target.value)}
                placeholder="Meaning (English)"
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <input aria-label="Hevoka mînak"
                type="text"
                value={newDictExample}
                onChange={(e) => setNewDictExample(e.target.value)}
                placeholder="Hevoka mînak"
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <div className="sm:col-span-2 lg:col-span-3 flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-extrabold"
                >
                  + Li Ferhengê Tomar Bike
                </button>
              </div>
            </form>

            <div className="border-t border-slate-100 pt-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-black text-slate-800">
                  Hemû Peyvên Ferhengê ({dictTotalWords || allDictionaryWords.length}) — Biguherîne
                </h3>
              </div>

              {editingDictKey && (
                <form
                  onSubmit={handleSaveEditedDictEntry}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
                >
                  <input aria-label="Peyv"
                    type="text"
                    required
                    value={editingDictWord}
                    onChange={(e) => setEditingDictWord(e.target.value)}
                    placeholder="Peyv"
                    className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm"
                  />
                  <input aria-label="Cure"
                    type="text"
                    value={editingDictPos}
                    onChange={(e) => setEditingDictPos(e.target.value)}
                    placeholder="Cure"
                    className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm"
                  />
                  <input aria-label="Wate (KU)"
                    type="text"
                    value={editingDictKu}
                    onChange={(e) => setEditingDictKu(e.target.value)}
                    placeholder="Wate (KU)"
                    className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm"
                  />
                  <input aria-label="Wate (TR)"
                    type="text"
                    value={editingDictTr}
                    onChange={(e) => setEditingDictTr(e.target.value)}
                    placeholder="Wate (TR)"
                    className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm"
                  />
                  <input aria-label="Wate (EN)"
                    type="text"
                    value={editingDictEn}
                    onChange={(e) => setEditingDictEn(e.target.value)}
                    placeholder="Wate (EN)"
                    className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm"
                  />
                  <input aria-label="Hevoka mînak"
                    type="text"
                    value={editingDictExample}
                    onChange={(e) =>
                      setEditingDictExample(e.target.value)
                    }
                    placeholder="Hevoka mînak"
                    className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm"
                  />
                  <div className="sm:col-span-2 lg:col-span-3 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingDictKey('');
                        setEditingDictId(null);
                      }}
                      className="px-4 py-2 rounded-xl bg-slate-200 text-xs font-extrabold text-slate-800"
                    >
                      Betal
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-extrabold"
                    >
                      Peyvê Tomar Bike
                    </button>
                  </div>
                </form>
              )}

              <input aria-label="Peyvê bigere (şapkasız jî dibe)..."
                type="text"
                value={adminDictQuery}
                onChange={(e) => setAdminDictQuery(e.target.value)}
                placeholder="Peyvê bigere (şapkasız jî dibe)..."
                className="w-full max-w-md px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <p className="text-xs font-semibold text-slate-500">
                {adminDictRows.length >= 200
                  ? 'Yekem 200 encam tên nîşandan. Ji bo peyvên din lêgerînê bikar bîne.'
                  : `${adminDictRows.length} encam`}
              </p>

              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 border border-slate-100 rounded-xl px-3">
                {adminDictRows.map((dItem, idx) => (
                  <div
                    key={`${dItem.word}-${idx}`}
                    className="py-2 flex items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <span className="font-extrabold text-slate-900 mr-2">
                        {dItem.word}
                      </span>
                      <span className="text-slate-500">
                        {dItem.meaning_tr || dItem.meaning_ku}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleStartEditDictEntry(dItem)}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold text-slate-700"
                    >
                      Biguherîne
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <TextEditorPanel
            catalog={textCatalog}
            catalogIndex={textCatalogIndex}
            overrides={customTranslations}
            langOptions={LANGUAGE_OPTIONS}
            onSave={handleSaveSiteText}
            onReset={handleResetSiteText}
          />
        </>
      )}
    </section>
  );
}
