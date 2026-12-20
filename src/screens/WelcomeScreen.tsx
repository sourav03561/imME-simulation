import React, { useState } from 'react';
import { Eye, EyeOff, Globe, Lock, Mail } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { ImmeLogo } from '../components/ImmeLogo';
import { InputField } from '../components/InputField';
import { BottomSheet } from '../components/BottomSheet';
import { LanguageOption } from '../types/imme';
import { useI18n } from '../i18n/I18nContext';

interface WelcomeScreenProps {
  hasExistingProfile: boolean;
  existingEmail?: string;
  selectedLanguage?: LanguageOption | null;
  onChangeLanguage?: () => void;
  onCreateAccount: (email: string) => void;
  onSignIn: (email: string) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  hasExistingProfile,
  existingEmail,
  selectedLanguage,
  onChangeLanguage,
  onCreateAccount,
  onSignIn,
}) => {
  const { t } = useI18n();
  const [email, setEmail] = useState(existingEmail || '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});
  const [loadingMode, setLoadingMode] = useState<'create' | 'signin' | null>(null);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const validate = (): boolean => {
    const next: { email?: string; password?: string } = {};
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = t.welcome.emailInvalid;
    }
    if (password.length < 6) {
      next.password = t.welcome.passwordInvalid;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleCreate = () => {
    if (!validate()) return;
    setLoadingMode('create');
    setTimeout(() => {
      setLoadingMode(null);
      onCreateAccount(email.trim());
    }, 400);
  };

  const handleSignIn = () => {
    if (!validate()) return;
    if (!hasExistingProfile) {
      setErrors({
        form: t.welcome.noSavedProfile,
      });
      return;
    }
    setLoadingMode('signin');
    setTimeout(() => {
      setLoadingMode(null);
      onSignIn(email.trim());
    }, 400);
  };

  return (
    <MobileScreenContainer>
      <div className="min-h-full flex flex-col justify-between pt-4 pb-4">
        {onChangeLanguage && (
          <div className="flex justify-end mb-2">
            <button
              type="button"
              onClick={onChangeLanguage}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-imme-card border border-imme-border text-[12px] font-medium text-imme-text2 hover:text-imme-text hover:border-imme-accent/50 transition"
            >
              <Globe className="w-3.5 h-3.5 text-imme-accent" />
              <span>
                {selectedLanguage
                  ? t.common.languageNames[selectedLanguage]
                  : t.welcome.languageLabel}
              </span>
            </button>
          </div>
        )}

        {/* Top Hero */}
        <div className="relative flex flex-col items-center text-center pt-2">
          {/* Subtle ambient radial glow */}
          <div
            className="absolute -top-6 w-56 h-56 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgb(var(--imme-accent) / 0.12) 0%, rgb(var(--imme-bg) / 0) 70%)',
            }}
          />

          <ImmeLogo size="xl" glow showTagline withCycleRing />

          <h1 className="text-[28px] font-bold text-imme-text mt-7 leading-tight tracking-tight">
            {t.welcome.title}
          </h1>
          <p className="text-[14px] text-imme-text2 mt-1.5">
            {t.brand.philosophy}
          </p>
        </div>

        {/* Auth Form Card */}
        <div className="my-6 bg-imme-secondary/90 border border-imme-border rounded-[22px] p-5 shadow-[0_16px_48px_rgb(var(--imme-shadow-tint)/0.45)]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSignIn();
            }}
            className="space-y-4"
          >
            <InputField
              label={t.welcome.emailLabel}
              type="email"
              autoComplete="email"
              placeholder={t.welcome.emailPlaceholder}
              value={email}
              className="bg-imme-bg/80"
              leftSlot={<Mail className="w-[18px] h-[18px]" />}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((prev) => ({ ...prev, email: undefined, form: undefined }));
              }}
              error={errors.email}
            />

            <InputField
              label={t.welcome.passwordLabel}
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder={t.welcome.passwordPlaceholder}
              value={password}
              className="bg-imme-bg/80"
              leftSlot={<Lock className="w-[18px] h-[18px]" />}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrors((prev) => ({ ...prev, password: undefined, form: undefined }));
              }}
              error={errors.password}
              rightSlot={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? t.welcome.hidePassword : t.welcome.showPassword}
                  className="w-10 h-10 rounded-[10px] flex items-center justify-center text-imme-text2 hover:text-imme-text"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              }
            />

            <div className="flex justify-end -mt-1">
              <button
                type="button"
                onClick={() => {
                  setForgotEmail(email);
                  setForgotSent(false);
                  setForgotOpen(true);
                }}
                className="text-[13px] font-medium text-imme-accent2 hover:text-imme-accent py-1"
              >
                {t.welcome.forgotPassword}
              </button>
            </div>

            {errors.form && (
              <div className="p-3 rounded-[12px] bg-imme-danger/10 border border-imme-danger/40 text-[12px] text-imme-danger">
                {errors.form}
              </div>
            )}

            <div className="space-y-3 pt-1">
              <button
                type="button"
                disabled={loadingMode !== null}
                onClick={handleCreate}
                className="w-full min-h-[52px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[15px] shadow-[0_0_24px_rgb(var(--imme-accent)/0.28)] active:scale-[0.98] transition disabled:opacity-60"
              >
                {loadingMode === 'create'
                  ? t.welcome.initializingProfile
                  : t.welcome.createAccount}
              </button>

              <button
                type="submit"
                disabled={loadingMode !== null}
                className="w-full min-h-[52px] rounded-[12px] bg-imme-card border border-imme-border text-imme-text font-semibold text-[15px] hover:bg-imme-elevated active:scale-[0.98] transition disabled:opacity-60"
              >
                {loadingMode === 'signin' ? t.welcome.signingIn : t.welcome.signIn}
              </button>
            </div>
          </form>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center gap-1.5 pt-2">
          <div className="w-10 h-[1px] bg-imme-border" />
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-imme-muted">
            {t.brand.category}
          </p>
        </div>
      </div>

      {/* Simulated Forgot Password Sheet */}
      <BottomSheet
        isOpen={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title={t.welcome.resetPasswordTitle}
      >
        {forgotSent ? (
          <div className="space-y-4 text-center py-2">
            <p className="text-[14px] text-imme-text">
              {t.welcome.resetInstructionsSent}{' '}
              <span className="text-imme-accent font-medium">
                {forgotEmail || t.welcome.resetEmailFallback}
              </span>
              .
            </p>
            <p className="text-[12px] text-imme-text2">
              {t.welcome.resetSimNote}
            </p>
            <button
              type="button"
              onClick={() => setForgotOpen(false)}
              className="w-full min-h-[48px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[14px]"
            >
              {t.welcome.returnToSignIn}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-[13px] text-imme-text2">
              {t.welcome.resetPrompt}
            </p>
            <InputField
              label={t.welcome.accountEmailLabel}
              type="email"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
              placeholder={t.welcome.emailPlaceholder}
            />
            <button
              type="button"
              onClick={() => setForgotSent(true)}
              className="w-full min-h-[48px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[14px]"
            >
              {t.welcome.sendResetLink}
            </button>
          </div>
        )}
      </BottomSheet>
    </MobileScreenContainer>
  );
};
