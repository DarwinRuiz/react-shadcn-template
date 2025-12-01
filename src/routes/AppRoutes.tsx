import { Home } from '@/pages/Home';
import { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

export const AppRoutes = () => {
    return (
        <Suspense
            fallback={
                <div className="p-4">
                    <div className="animate-pulse">
                        <div className="h-6 w-48 rounded bg-muted/60" />
                    </div>
                </div>
            }
        >
            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="*" element={<Home />} />
            </Routes>
        </Suspense>
    );
};
