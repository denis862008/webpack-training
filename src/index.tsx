import {createRoot} from 'react-dom/client';
import {
    createBrowserRouter,
    RouterProvider,
} from "react-router-dom";

import {App} from '@/App';
import {About, Shop} from '@/pages';

const domNode = document.getElementById('root');

const root = createRoot(domNode);

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: '/about',
                element: <About />
            },
            {
                path: '/shop',
                element: <Shop />
            }
        ]
    },
]);

root.render(<RouterProvider router={router} />);


