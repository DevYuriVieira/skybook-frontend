import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { ArrowRight, Eye, EyeOff, Lock, Mail, ShieldCheck, Sparkles } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { authApi } from '@/core/api/authApi';
import { ApiClientError } from '@/core/api/httpClient';
import { useTranslation } from '@/core/i18n/useTranslation';
import { useAuthStore } from '@/core/store/authStore';
import { toast } from '@/core/store/toastStore';
import {
  ErrorBanner,
  FieldError,
  FieldGroup,
  Label,
} from '@/shared/components/Primitives';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import {
  AuthCardBox,
  AuthFooter,
  AuthForm,
  AuthFormPane,
  AuthGlassCard,
  AuthHeading,
  AuthModeTab,
  AuthModeTabs,
  AuthSplitLayout,
  AuthSubtitle,
  DemoAccessButton,
  IconTextInput,
  InlineMetaRow,
  InputIconWrap,
  LeadingIcon,
  OrDivider,
  PasswordToggleBtn,
  RememberLabel,
  SecurityFooterNote,
  ShimmerPrimaryButton,
  TextActionBtn,
} from './Auth.styles';
import { AuthShowcasePane } from './AuthShowcasePane';
import { loginSchema, type LoginFormValues } from './auth.schema';

interface LocationState {
  from?: string;
}

export function LoginPage() {
  const { locale, t } = useTranslation();
  useDocumentTitle(t.common.signIn);
  const navigate = useNavigate();
  const location = useLocation();
  const setSession = useAuthStore((s) => s.setSession);
  const redirectTo = (location.state as LocationState | null)?.from ?? '/';

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const loginMutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      setSession(data.accessToken, data.user);
      navigate(redirectTo, { replace: true });
    },
  });

  const handleInstantDemo = () => {
    setSession('demo-horizon-token', {
      id: 'demo-member-01',
      email: 'elena.vance@skybook.io',
      fullName: 'Elena Vance',
      phone: '+55 11 98888-0194',
      role: 'CUSTOMER',
      createdAt: new Date().toISOString(),
    });
    toast.success(t.auth.demoWelcomeTitle, t.auth.demoWelcomeDesc);
    navigate(redirectTo, { replace: true });
  };

  const errorMessage =
    loginMutation.error instanceof ApiClientError
      ? loginMutation.error.message
      : loginMutation.error
        ? locale === 'pt'
          ? 'Não foi possível entrar no momento'
          : 'Unable to sign in right now'
        : null;

  return (
    <AuthSplitLayout>
      <AuthShowcasePane mode="login" homeHub="GRU" preferredCabin="BUSINESS" />

      <AuthFormPane>
        <AuthCardBox>
          <AuthGlassCard>
            <AuthModeTabs aria-label={t.auth.membershipEyebrow}>
              <AuthModeTab to="/auth/login" $active>
                {t.auth.tabSignIn}
              </AuthModeTab>
              <AuthModeTab to="/auth/register" $active={false}>
                {t.auth.tabRegister}
              </AuthModeTab>
            </AuthModeTabs>

            <AuthHeading>{t.auth.welcomeBack}</AuthHeading>
            <AuthSubtitle>{t.auth.signInSub}</AuthSubtitle>

            <AuthForm onSubmit={handleSubmit((values) => loginMutation.mutate(values))} noValidate>
              {errorMessage && <ErrorBanner>{errorMessage}</ErrorBanner>}

              <FieldGroup>
                <Label htmlFor="login-email">{t.auth.email}</Label>
                <InputIconWrap>
                  <LeadingIcon aria-hidden="true">
                    <Mail size={16} />
                  </LeadingIcon>
                  <IconTextInput
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@domain.com"
                    aria-invalid={Boolean(errors.email)}
                    {...register('email')}
                  />
                </InputIconWrap>
                {errors.email && <FieldError role="alert">{errors.email.message}</FieldError>}
              </FieldGroup>

              <FieldGroup>
                <Label htmlFor="login-password">{t.auth.password}</Label>
                <InputIconWrap>
                  <LeadingIcon aria-hidden="true">
                    <Lock size={16} />
                  </LeadingIcon>
                  <IconTextInput
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    $hasToggle
                    aria-invalid={Boolean(errors.password)}
                    {...register('password')}
                  />
                  <PasswordToggleBtn
                    type="button"
                    aria-label={showPassword ? t.auth.hidePassword : t.auth.showPassword}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
                  </PasswordToggleBtn>
                </InputIconWrap>
                {errors.password && <FieldError role="alert">{errors.password.message}</FieldError>}
              </FieldGroup>

              <InlineMetaRow>
                <RememberLabel>
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  {t.auth.rememberMe}
                </RememberLabel>
                <TextActionBtn
                  type="button"
                  onClick={() => toast.info(t.auth.forgotPasswordTitle, t.auth.forgotPasswordDesc)}
                >
                  {t.auth.forgotPassword}
                </TextActionBtn>
              </InlineMetaRow>

              <ShimmerPrimaryButton type="submit" disabled={loginMutation.isPending}>
                {loginMutation.isPending ? t.auth.authenticating : t.common.signIn}
              </ShimmerPrimaryButton>
            </AuthForm>

            <OrDivider>{t.auth.orDivider}</OrDivider>

            <DemoAccessButton type="button" onClick={handleInstantDemo}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Sparkles size={17} color="var(--sb-copper)" aria-hidden="true" />
                <div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 700 }}>{t.auth.demoAccessBtn}</div>
                  <div style={{ fontSize: '0.73rem', color: 'var(--sb-ink-muted)' }}>{t.auth.demoAccessSub}</div>
                </div>
              </div>
              <ArrowRight size={15} color="var(--sb-copper-text)" aria-hidden="true" />
            </DemoAccessButton>

            <SecurityFooterNote>
              <ShieldCheck size={14} aria-hidden="true" />
              {t.auth.securityNote}
            </SecurityFooterNote>

            <AuthFooter>
              {t.auth.newToSkybook} <Link to="/auth/register">{t.auth.createAccountLink}</Link>
            </AuthFooter>
          </AuthGlassCard>
        </AuthCardBox>
      </AuthFormPane>
    </AuthSplitLayout>
  );
}
