/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: официальный сниппет Яндекс.Метрики */
/** biome-ignore-all lint/performance/noImgElement: пиксель-счётчик из официального сниппета, next/image его сломает */

import Script from 'next/script';

import { YA_METRIKA_ID } from './seo.constants';

const buildInitScript = (counterId: string) => `
    (function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
    })(window, document,'script','https://mc.yandex.ru/metrika/tag.js', 'ym');

    ym(${counterId}, 'init', {webvisor:true, clickmap:true, referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
`;

export default function YaMetrika() {
    if (!YA_METRIKA_ID) return null;

    return (
        <>
            <Script
                id="ya-metrika"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: buildInitScript(YA_METRIKA_ID),
                }}
            />
            <noscript>
                <div>
                    <img
                        src={`https://mc.yandex.ru/watch/${YA_METRIKA_ID}`}
                        style={{ position: 'absolute', left: '-9999px' }}
                        alt=""
                    />
                </div>
            </noscript>
        </>
    );
}
