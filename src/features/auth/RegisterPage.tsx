import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { ArrowRight, Eye, EyeOff, Lock, Mail, Phone, ShieldCheck, Sparkles, User } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '@/core/api/authApi';
import { ApiClientError } from '@/core/api/httpClient';
import { useLocalizedCatalog } from '@/core/i18n/useLocalizedCatalog';
import { useTranslation } from '@/core/i18n/useTranslation';
import { useAuthStore } from '@/core/store/authStore';
import { toast } from '@/core/store/toastStore';
import type { CabinClass } from '@/core/types/api';
import {
  ErrorBanner,
  FieldError,
  FieldGroup,
  Label,
  SelectInput,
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
  CabinChip,
  CabinChipGroup,
  DemoAccessButton,
  FormRowSplit,
  IconTextInput,
  InputIconWrap,
  LeadingIcon,
  OrDivider,
  PasswordToggleBtn,
  SecurityFooterNote,
  ShimmerPrimaryButton,
} from './Auth.styles';
import { AuthShowcasePane } from './AuthShowcasePane';
import { PasswordStrengthMeter } from './PasswordStrengthMeter';
import { registerSchema, type RegisterFormValues } from './auth.schema';

const CABIN_OPTIONS: Array<{ value: CabinClass; en: string; pt: string }> = [
  { value: 'ECONOMY', en: 'Economy', pt: 'Econômica' },
  { value: 'PREMIUM_ECONOMY', en: 'Premium', pt: 'Premium' },
  { value: 'BUSINESS', en: 'Business', pt: 'Executiva' },
  { value: 'FIRST', en: 'First', pt: 'Primeira' },
];

export function RegisterPage() {
  const { locale, t } = useTranslation();
  const { destinations } = useLocalizedCatalog();
  useDocumentTitle(t.auth.joinHeading);
  const navigate = useNavigate();
  const setSession = useAuthStore((s) => s.setSession);

  const [showPassword, setShowPassword] = useState(false);
  const [homeHub, setHomeHub] = useState('GRU');
  const [preferredCabin, setPreferredCabin] = useState<CabinClass>('BUSINESS');

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      password: '',
    },
  });

  const watchedName = watch('fullName') ?? '';
  const watchedPassword = watch('password') ?? '';

  const registerMutation = useMutation({
    mutationFn: authApi.register,
    onSuccess: (data) => {
      setSession(data.accessToken, data.user);
      navigate('/', { replace: true });
    },
  });

  const handleInstantDemo = () => {
    const cleanName = watchedName.trim() || 'Elena Vance';
    setSession('demo-horizon-token', {
      id: 'demo-member-01',
      email: 'elena.vance@skybook.io',
      fullName: cleanName,
      phone: '+55 11 98888-0194',
      role: 'CUSTOMER',
      createdAt: new Date().toISOString(),
    });
    toast.success(t.auth.demoWelcomeTitle, t.auth.demoWelcomeDesc);
    navigate('/', { replace: true });
  };

  const errorMessage =
    registerMutation.error instanceof ApiClientError
      ? registerMutation.error.message
      : registerMutation.error
        ? locale === 'pt'
          ? 'Não foi possível criar sua conta agora'
          : 'Unable to register account right now'
        : null;

  return (
    <AuthSplitLayout>
      <AuthShowcasePane
        mode="register"
        memberName={watchedName}
        homeHub={homeHub}
        preferredCabin={preferredCabin}
      />

      <AuthFormPane>
        <AuthCardBox>
          <AuthGlassCard>
            <AuthModeTabs aria-label={t.auth.membershipEyebrow}>
              <AuthModeTab to="/auth/login" $active={false}>
                {t.auth.tabSignIn}
              </AuthModeTab>
              <AuthModeTab to="/auth/register" $active>
                {t.auth.tabRegister}
              </AuthModeTab>
            </AuthModeTabs>

            <AuthHeading>{t.auth.joinHeading}</AuthHeading>
            <AuthSubtitle>{t.auth.joinSub}</AuthSubtitle>

            <AuthForm onSubmit={handleSubmit((values) => registerMutation.mutate(values))} noValidate>
              {errorMessage && <ErrorBanner>{errorMessage}</ErrorBanner>}

              <FieldGroup>
                <Label htmlFor="reg-name">{t.auth.fullName}</Label>
                <InputIconWrap>
                  <LeadingIcon aria-hidden="true">
                    <User size={16} />
                  </LeadingIcon>
                  <IconTextInput
                    id="reg-name"
                    autoComplete="name"
                    placeholder="Elena Vance"
                    aria-invalid={Boolean(errors.fullName)}
                    {...register('fullName')}
                  />
                </InputIconWrap>
                {errors.fullName && <FieldError role="alert">{errors.fullName.message}</FieldError>}
              </FieldGroup>

              <FormRowSplit>
                <FieldGroup>
                  <Label htmlFor="reg-email">{t.auth.email}</Label>
                  <InputIconWrap>
                    <LeadingIcon aria-hidden="true">
                      <Mail size={16} />
                    </LeadingIcon>
                    <IconTextInput
                      id="reg-email"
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
                  <Label htmlFor="reg-phone">{t.auth.phoneOptional}</Label>
                  <InputIconWrap>
                    <LeadingIcon aria-hidden="true">
                      <Phone size={15} />
                    </LeadingIcon>
                    <IconTextInput
                      id="reg-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+55 11 99999-0194"
                      {...register('phone')}
                    />
                  </InputIconWrap>
                </FieldGroup>
              </FormRowSplit>

              <FieldGroup>
                <Label htmlFor="reg-password">{t.auth.password}</Label>
                <InputIconWrap>
                  <LeadingIcon aria-hidden="true">
                    <Lock size={16} />
                  </LeadingIcon>
                  <IconTextInput
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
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
                <PasswordStrengthMeter password={watchedPassword} />
              </FieldGroup>

              <FieldGroup>
                <Label htmlFor="reg-hub">{t.auth.homeHubLabel}</Label>
                <SelectInput
                  id="reg-hub"
                  value={homeHub}
                  onChange={(e) => setHomeHub(e.target.value)}
                >
                  {destinations.map((d) => (
                    <option key={d.code} value={d.code}>
                      {d.code} — {d.city}, {d.country}
                    </option>
                  ))}
                </SelectInput>
              </FieldGroup>

              <FieldGroup>
                <Label as="span">{t.auth.preferredCabinLabel}</Label>
                <CabinChipGroup role="group" aria-label={t.auth.preferredCabinLabel}>
                  {CABIN_OPTIONS.map((opt) => (
                    <CabinChip
                      key={opt.value}
                      type="button"
                      $active={preferredCabin === opt.value}
                      aria-pressed={preferredCabin === opt.value}
                      onClick={() => setPreferredCabin(opt.value)}
                    >
                      {locale === 'pt' ? opt.pt : opt.en}
                    </CabinChip>
                  ))}
                </CabinChipGroup>
              </FieldGroup>

              <ShimmerPrimaryButton type="submit" disabled={registerMutation.isPending}>
                {registerMutation.isPending ? t.auth.creatingAccount : t.auth.createAccountBtn}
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
              {t.auth.alreadyMember} <Link to="/auth/login">{t.auth.signInLink}</Link>
            </AuthFooter>
          </AuthGlassCard>
        </AuthCardBox>
      </AuthFormPane>
    </AuthSplitLayout>
  );
}
