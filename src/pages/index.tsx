import {lazy, Suspense} from 'react';

const LazyAbout = lazy(() => import('@/pages/About'));
const LazyShop = lazy(() => import('@/pages/Shop'));

export const About = () =>
    <Suspense fallback="Loading...">
        <LazyAbout />
    </Suspense>

export const Shop = () =>
    <Suspense fallback="Loading...">
        <LazyShop />
    </Suspense>

