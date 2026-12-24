'use client';

import { useEffect, useRef, useState } from 'react';

import type { PropsWithClassName } from '@/shared/types/props-with-classname';

import css from './index.module.css';

export type PictureFormatDataType = {
    src: string;
    mobile?: string;
};

export type PictureFormatType = {
    [x: string]: any;
    alt?: string;
    width?: number;
    height?: number;
    mobileWidth?: number;
    mobileHeight?: number;
    original?: PictureFormatDataType;
    webp?: PictureFormatDataType;
    avif?: PictureFormatDataType;
};

export type PosterImageType = {
    poster: PictureFormatType;
};

export type PictureProps = {
    loading?: 'eager' | 'lazy';
    alt?: string;
    fetchPriority?: 'high' | 'low' | 'auto';
    decoding?: 'async' | 'sync' | 'auto';
    /** Собственные размеры файла — резервируют место и убирают сдвиг макета */
    width?: number;
    height?: number;
    /** Отключает серый скелетон с переливом, пока картинка не загрузилась */
    withoutSkeleton?: boolean;
    /**
     * Срабатывает, когда картинка готова к показу: load, error или уже
     * закэширована. Нужен тем, кто ждёт контент, — например плееру сторисов,
     * который не начинает отсчёт, пока кадр не загрузился.
     */
    onReady?: () => void;
} & PropsWithClassName &
    PosterImageType;

export default function Picture({
    className,
    loading,
    poster,
    alt,
    fetchPriority,
    decoding,
    width,
    height,
    withoutSkeleton,
    onReady,
}: PictureProps) {
    const imgRef = useRef<HTMLImageElement>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    // Колбэк держим в ref: иначе новая стрелка на каждый рендер родителя
    // гоняла бы mount-эффект заново. Синхронизация объявлена выше проверки на
    // complete, а эффекты срабатывают по порядку объявления — к ней ref уже
    // актуален.
    const onReadyRef = useRef(onReady);

    useEffect(() => {
        onReadyRef.current = onReady;
    });

    const handleLoaded = () => {
        setIsLoaded(true);
        onReadyRef.current?.();
    };

    // Закэшированная (или eager) картинка успевает отрисоваться до гидратации,
    // её load уже не придёт — без этой проверки скелетон остался бы висеть.
    useEffect(() => {
        const img = imgRef.current;

        if (img?.complete && img.naturalWidth > 0) {
            setIsLoaded(true);
            onReadyRef.current?.();
        }
    }, []);

    const revealImmediately =
        withoutSkeleton || (loading === 'eager' && fetchPriority === 'high');
    const isSkeletonVisible = !revealImmediately && !isLoaded;
    const formats = [
        { type: 'image/avif', image: poster.avif },
        { type: 'image/webp', image: poster.webp },
        { type: undefined, image: poster.original },
    ];

    return (
        <picture
            className={[css.root, isSkeletonVisible && css.loading, className]
                .filter(Boolean)
                .join(' ')}
        >
            {formats.map(
                ({ type, image }) =>
                    image?.mobile && (
                        <source
                            key={type ?? 'original'}
                            type={type}
                            srcSet={image.mobile}
                            media="(max-width: 767px)"
                            width={poster.mobileWidth}
                            height={poster.mobileHeight}
                        />
                    )
            )}
            {formats.map(
                ({ type, image }) =>
                    image?.src && (
                        <source
                            key={type ?? 'original'}
                            type={type}
                            srcSet={image.src}
                        />
                    )
            )}
            <img
                ref={imgRef}
                className={
                    revealImmediately ? css.img : `${css.img} ${css.imgReveal}`
                }
                src={
                    poster?.avif?.src ||
                    poster?.webp?.src ||
                    poster?.original?.src ||
                    poster?.avif?.mobile ||
                    poster?.webp?.mobile ||
                    poster?.original?.mobile ||
                    undefined
                }
                alt={alt ?? poster.alt ?? ''}
                fetchPriority={fetchPriority}
                loading={loading ?? 'lazy'}
                decoding={decoding ?? 'async'}
                width={width ?? poster.width}
                height={height ?? poster.height}
                // Ошибка тоже снимает скелетон: иначе битая картинка
                // анимировалась бы бесконечно.
                onLoad={handleLoaded}
                onError={handleLoaded}
            />
        </picture>
    );
}
