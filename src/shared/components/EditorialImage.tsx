import styled, { css } from 'styled-components';
import { getResponsiveWebpSrcSet } from '@/core/catalog/media';

export type ImageAspectRatio = '16/9' | '4/3' | '3/4' | '21/9' | '1/1' | 'auto';

const Frame = styled.div<{ $ratio: ImageAspectRatio; $radius?: string; $interactive?: boolean }>`
  position: relative;
  width: 100%;
  overflow: hidden;
  background-color: ${({ theme }) => theme.colors.sandDeep};
  border-radius: ${({ $radius, theme }) => $radius ?? theme.radii.md};
  ${({ $ratio }) =>
    $ratio !== 'auto' &&
    css`
      aspect-ratio: ${$ratio};
    `}

  picture {
    display: block;
    width: 100%;
    height: 100%;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform ${({ theme }) => theme.motion.editorial} ${({ theme }) => theme.motion.easeOut};
  }

  ${({ $interactive }) =>
    $interactive &&
    css`
      &:hover img {
        transform: scale(1.035);
      }
    `}
`;

interface EditorialImageProps {
  src: string;
  alt: string;
  ratio?: ImageAspectRatio;
  radius?: string;
  priority?: boolean;
  interactive?: boolean;
  objectPosition?: string;
  sizes?: string;
  className?: string;
}

export function EditorialImage({
  src,
  alt,
  ratio = '16/9',
  radius,
  priority = false,
  interactive = false,
  objectPosition = 'center',
  sizes = '(max-width: 768px) 100vw, 50vw',
  className,
}: EditorialImageProps) {
  const webpSrcSet = getResponsiveWebpSrcSet(src);

  return (
    <Frame $ratio={ratio} $radius={radius} $interactive={interactive} className={className}>
      <picture>
        {webpSrcSet && <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />}
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          style={{ objectPosition }}
        />
      </picture>
    </Frame>
  );
}
