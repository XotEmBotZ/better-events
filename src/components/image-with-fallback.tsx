'use client'
import Image, { type ImageProps } from 'next/image';
import type { ReactNode } from 'react';
import { useState } from 'react';
type ImageWithFallbackProps = Omit<ImageProps, 'onError'> & {
    fallback: ReactNode;
};

const ImageWithFallback = (props: ImageWithFallbackProps) => {
    const { src, fallback, ...rest } = props;
    const [hasError, setHasError] = useState(false);
    if (hasError || !src) {
        return <>{fallback}</>;
    }
    return (
        <Image
            src={src}
            {...rest}
            onError={() => {
                setHasError(true);
            }}
        />
    );
};

export default ImageWithFallback;