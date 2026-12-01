import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { useTranslation } from '@/core/i18n/useTranslation';
import { Container } from './Primitives';
import { SkybookLogo } from './SkybookLogo';

const FooterRoot = styled.footer`
  background: ${({ theme }) => theme.colors.navyDeep};
  color: ${({ theme }) => theme.colors.inkOnDark};
  border-top: 1px solid ${({ theme }) => theme.colors.navyBorder};
  padding: clamp(3rem, 6vw, 5rem) 0 calc(2.25rem + env(safe-area-inset-bottom));
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 1.5fr repeat(3, minmax(0, 1fr));
  gap: clamp(1.75rem, 3vw, 2.5rem);
  padding-bottom: 2.75rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.navyBorder};

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

const FooterBrand = styled.div`
  display: inline-flex;
  align-items: center;
  margin-bottom: 1rem;
`;

const Tagline = styled.p`
  color: ${({ theme }) => theme.colors.inkOnDarkMuted};
  font-size: 0.9rem;
  max-width: 340px;
  line-height: 1.65;
`;

const ColHeading = styled.h2`
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.champagne};
  margin-bottom: 1rem;
`;

const LinkList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
`;

const FooterLink = styled(Link)`
  font-size: 0.88rem;
  color: ${({ theme }) => theme.colors.inkOnDarkMuted};
  transition: color 0.18s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.inkOnDark};
  }
`;

const BottomRow = styled.div`
  padding-top: 1.5rem;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.78rem;
  color: ${({ theme }) => theme.colors.inkOnDarkMuted};
`;

export function Footer() {
  const { t } = useTranslation();

  return (
    <FooterRoot>
      <Container>
        <FooterGrid>
          <div>
            <FooterBrand>
              <SkybookLogo onDark size="lg" showTagline />
            </FooterBrand>
            <Tagline>{t.footer.tagline}</Tagline>
          </div>

          <div>
            <ColHeading>{t.footer.discoverCol}</ColHeading>
            <LinkList>
              <li><FooterLink to="/destinations">{t.footer.allDestinations}</FooterLink></li>
              <li><FooterLink to="/destinations/HND">Tokyo (HND)</FooterLink></li>
              <li><FooterLink to="/destinations/CDG">Paris (CDG)</FooterLink></li>
              <li><FooterLink to="/destinations/FCO">Rome (FCO)</FooterLink></li>
              <li><FooterLink to="/destinations/SYD">Sydney (SYD)</FooterLink></li>
              <li><FooterLink to="/destinations/SIN">Singapore (SIN)</FooterLink></li>
            </LinkList>
          </div>

          <div>
            <ColHeading>{t.footer.experienceCol}</ColHeading>
            <LinkList>
              <li><FooterLink to="/flights">{t.footer.smartSearch}</FooterLink></li>
              <li><FooterLink to="/aircraft">{t.footer.aircraftExplorer}</FooterLink></li>
              <li><FooterLink to="/aircraft#cabins">{t.footer.cabinComparison}</FooterLink></li>
              <li><FooterLink to="/destinations?collection=architectural-capitals">{t.footer.curatedCollections}</FooterLink></li>
            </LinkList>
          </div>

          <div>
            <ColHeading>{t.footer.companionCol}</ColHeading>
            <LinkList>
              <li><FooterLink to="/profile">{t.footer.myJourneyTimeline}</FooterLink></li>
              <li><FooterLink to="/boarding-passes">{t.footer.digitalPasses}</FooterLink></li>
              <li><FooterLink to="/auth/login">{t.footer.memberSignIn}</FooterLink></li>
              <li><FooterLink to="/auth/register">{t.footer.joinSkybook}</FooterLink></li>
            </LinkList>
          </div>
        </FooterGrid>

        <BottomRow>
          <span>{t.footer.legalLeft}</span>
          <span>{t.footer.legalRight}</span>
        </BottomRow>
      </Container>
    </FooterRoot>
  );
}
