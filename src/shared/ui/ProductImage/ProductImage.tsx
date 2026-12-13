import placeholderImage from '@/shared/assets/img/placeholder/placeholder-image.jpg';
import { getImageUrl } from '@/shared/lib/getImageUrl';
import type { CloudinaryImage } from '@/shared/types/types';
import Image from 'next/image';

type ProductImageProps = Omit<React.ComponentProps<typeof Image>, 'src'> & {
  image?: CloudinaryImage;
};

export const ProductImage = ({
  image,
  width,
  alt,
  className,
  ...props
}: ProductImageProps) => {
  if (!image) {
    return (
      <Image
        className={className}
        src={placeholderImage}
        alt="Image not available"
        width={width}
        height={props.height}
        {...props}
        quality={props.quality ?? 60}
      />
    );
  }

  return (
    <Image
      className={className}
      src={getImageUrl(image)}
      alt={alt ?? image.alt ?? ''}
      width={width}
      {...props}
      quality={props.quality ?? 60}
    />
  );
};
