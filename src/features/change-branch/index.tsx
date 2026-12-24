/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: <explanation> */
'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';

import ArrowSVG from '@/public/icons/arrow-without-stick.svg';
import { useLayoutContext } from '@/shared/config/layout-context';
import { SITE_NAVIGATION } from '@/shared/config/site-navigation';
import { BRANCH_COOKIES_VALUES } from '@/shared/hooks/set-branch-in-cookies';
import { useOnClickOutside } from '@/shared/hooks/use-on-click-outside';

import css from './index.module.css';
import type { ChangeBranchProps } from './types/change-branch.types';

type BranchType = {
    name: string;
    title: string;
    destination: string;
};

const BRANCHES: BranchType[] = [
    {
        name: BRANCH_COOKIES_VALUES.landyshevaya,
        title: 'Ландышевая&nbsp;104',
        destination: SITE_NAVIGATION.landyshevayaBase,
    },
    {
        name: BRANCH_COOKIES_VALUES.volkova,
        title: 'Волкова&nbsp;22',
        destination: SITE_NAVIGATION.volkovaBase,
    },
];

export default function ChangeBranch({ className }: ChangeBranchProps) {
    const { currentBranch } = useLayoutContext();
    const rootRef = useRef<HTMLDivElement | null>(null);

    const findedBranch = useMemo(
        () => BRANCHES.find((branch) => branch.name === currentBranch),
        [currentBranch]
    );

    const [selectedBranch, selectBranch] = useState<BranchType>(
        findedBranch ?? BRANCHES[0]
    );
    const [isListOpen, toggleListOpen] = useState<boolean>(false);

    useEffect(() => {
        if (findedBranch) selectBranch(findedBranch);
    }, [findedBranch]);

    useOnClickOutside(rootRef, () => toggleListOpen(false));

    const handleBranchNavigation = (branch: BranchType) => {
        selectBranch(branch);
        toggleListOpen(false);
    };

    return (
        <div
            className={`${css.root} ${isListOpen && css.open} ${className}`}
            ref={rootRef}
        >
            <button
                className={css.button}
                type="button"
                aria-expanded={isListOpen}
                onClick={() => toggleListOpen(!isListOpen)}
            >
                <span
                    dangerouslySetInnerHTML={{ __html: selectedBranch.title }}
                />
                <ArrowSVG
                    className={`${css.arrow} ${isListOpen && css.open}`}
                />
            </button>
            <ul
                className={`${css.list} ${isListOpen && css.open}`}
                inert={!isListOpen}
            >
                {BRANCHES.map((branch) => (
                    <li key={branch.name}>
                        <Link
                            className={`${css.branch} ${selectedBranch === branch && css.selected}`}
                            href={branch.destination}
                            prefetch={false}
                            onNavigate={() => handleBranchNavigation(branch)}
                            dangerouslySetInnerHTML={{ __html: branch.title }}
                        />
                    </li>
                ))}
            </ul>
        </div>
    );
}
